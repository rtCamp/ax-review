/**
 * Changed-file collection for local diff reviews (`--base <ref>`).
 *
 * Produces the same FilePatch objects the GitHub Action receives from the
 * GitHub API, so a branch can be reviewed locally before a PR exists.
 *
 * @module local/diff-collector
 */

import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import type { FilePatch, FileStatus } from '../types';
import { filterFilesForAnalysis, matchesSkipPattern } from '../utils/file-utils';
import {
  MAX_FILE_BYTES,
  matchesAny,
  toIgnoredSet,
  type CollectFilesOptions,
  type CollectionResult,
} from './file-collector';

export interface CollectChangedFilesOptions extends CollectFilesOptions {
  /** Git ref the branch will be merged into, e.g. `origin/main` */
  baseRef: string;
}

/**
 * Reproduces the patches GitHub's API returns, whatever the user's Git settings are.
 * GitHub joins hunks that are one unchanged line apart, and names the enclosing
 * PHP function in hunk headers (see GITHUB_ATTRIBUTES).
 */
const DIFF_ARGS = [
  'diff',
  '--inter-hunk-context=1',
  '--relative',
  '--find-renames',
  '--diff-filter=AMR',
  '--diff-algorithm=myers',
  '--unified=3',
  '--no-color',
  '--no-ext-diff',
  '--no-textconv',
  '-O/dev/null',
];

const GITHUB_ATTRIBUTES = '*.php diff=php\n';

/** Files per `git diff --patch` call, so the command line stays short on every platform. */
const PATCH_CHUNK_SIZE = 50;

const STATUS_NAMES: Record<string, FileStatus> = { A: 'added', M: 'modified', R: 'renamed' };

interface ChangedFile {
  filename: string;
  status: FileStatus;
  /** Name before a rename */
  oldName?: string;
}

type RunGit = (args: string[], indexFile?: string) => string;

/** Runs `git diff` against the merge base with extra output flags, for all files or only `paths`. */
type RunDiff = (flags: string[], paths?: string[]) => string;

function createGitRunner(cwd: string): RunGit {
  return (args, indexFile) =>
    execFileSync('git', args, {
      cwd,
      encoding: 'utf-8',
      maxBuffer: 512 * 1024 * 1024,
      env: { ...process.env, ...(indexFile ? { GIT_INDEX_FILE: indexFile } : {}) },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
}

/**
 * Find the commit where the current branch left the base ref.
 *
 * @throws Error with a fix hint if the repo, ref or common history is missing
 */
function resolveMergeBase(git: RunGit, repoPath: string, baseRef: string): string {
  try {
    git(['rev-parse', '--git-dir']);
  } catch {
    throw new Error(`--base needs a Git repository, but ${repoPath} is not inside one.`);
  }

  let baseSha: string;
  try {
    baseSha = git(['rev-parse', '--verify', '--quiet', '--end-of-options', `${baseRef}^{commit}`]).trim();
  } catch {
    throw new Error(`Cannot resolve --base "${baseRef}" to a commit. Fetch it first, or check the name.`);
  }

  try {
    return git(['merge-base', baseSha, 'HEAD']).trim();
  } catch {
    throw new Error(
      `No common commit between "${baseRef}" and HEAD. In a shallow clone, run "git fetch --unshallow" first.`
    );
  }
}

/**
 * Run `callback` with a diff command that also covers untracked files.
 *
 * Untracked files are marked as added in a temporary copy of the Git index, so
 * they show up in `git diff`. The real index is not changed.
 */
function withDiff<T>(git: RunGit, repoPath: string, mergeBase: string, callback: (diff: RunDiff) => T): T {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ax-review-diff-'));
  try {
    const realIndex = path.resolve(repoPath, git(['rev-parse', '--git-path', 'index']).trim());
    const indexFile = path.join(tempDir, 'index');
    if (fs.existsSync(realIndex)) {
      fs.copyFileSync(realIndex, indexFile);
      // Git rechecks the content of files changed in the second the index was written, so the copy
      // keeps that time. Rounding down can only make Git check more files.
      const writtenAt = Math.floor(fs.statSync(realIndex).mtimeMs / 1000);
      fs.utimesSync(indexFile, writtenAt, writtenAt);
    }
    git(['add', '--intent-to-add', '--', '.'], indexFile);

    const attributesFile = path.join(tempDir, 'attributes');
    fs.writeFileSync(attributesFile, GITHUB_ATTRIBUTES);
    const config = [
      '-c', `core.attributesFile=${attributesFile}`,
      '-c', 'core.quotePath=false',
      '-c', 'diff.suppressBlankEmpty=false',
    ];
    return callback((flags, paths = []) =>
      git(['--literal-pathspecs', ...config, ...DIFF_ARGS, ...flags, mergeBase, '--', ...paths], indexFile)
    );
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

/** Parse `git diff --name-status -z` output. Renames carry the old path, then the new one. */
function parseNameStatus(output: string): ChangedFile[] {
  const tokens = output.split('\0');
  const entries: ChangedFile[] = [];
  for (let i = 0; i + 1 < tokens.length;) {
    const code = tokens[i++]!.charAt(0);
    const oldName = code === 'R' ? tokens[i++]! : undefined;
    const filename = tokens[i++]!;
    entries.push({ filename, status: STATUS_NAMES[code] ?? 'modified', ...(oldName !== undefined ? { oldName } : {}) });
  }
  return entries;
}

function listChangedFiles(diff: RunDiff, paths?: string[]): ChangedFile[] {
  return parseNameStatus(diff(['--name-status', '-z'], paths));
}

/** Drop the file header: GitHub patches start at the first hunk and have no trailing newline. */
function extractHunks(section: string): string {
  const start = section.indexOf('\n@@ ');
  return start === -1 ? '' : section.slice(start + 1).replace(/\n$/, '');
}

function readPatchChunk(diff: RunDiff, files: ChangedFile[]): FilePatch[] {
  // Git needs both names of a renamed file to show it as a rename.
  const paths = files.flatMap(file => (file.oldName !== undefined ? [file.oldName, file.filename] : [file.filename]));
  // A path that used to be a file can be a folder now, so Git may return more files than asked for.
  const entries = listChangedFiles(diff, paths);
  // Every content line has a prefix character, so "diff --git" at line start is always a file header.
  const sections = diff(['--patch'], paths)
    .split(/^(?=diff --git )/m)
    .filter(section => section.startsWith('diff --git '));

  const patches = new Map(entries.map((entry, i) => [entry.filename, extractHunks(sections[i] ?? '')]));
  if (sections.length !== entries.length || files.some(file => !patches.has(file.filename))) {
    throw new Error(
      `Could not read the diff: Git listed ${entries.length} changed file(s) but returned ${sections.length} patch(es). ` +
      'Make sure no merge is in progress and files are not being edited, then run again.'
    );
  }

  return files.map(({ filename, status }) => {
    const patch = patches.get(filename)!;
    const lines = patch.split('\n');
    return {
      filename,
      status,
      patch,
      additions: lines.filter(line => line.startsWith('+')).length,
      deletions: lines.filter(line => line.startsWith('-')).length,
    };
  });
}

function readPatches(diff: RunDiff, files: ChangedFile[]): FilePatch[] {
  const patches: FilePatch[] = [];
  for (let i = 0; i < files.length; i += PATCH_CHUNK_SIZE) {
    patches.push(...readPatchChunk(diff, files.slice(i, i + PATCH_CHUNK_SIZE)));
  }
  return patches;
}

/** The patch of an added file holds the whole file, so its size is known before reading the patch. */
function isOversizedAddition(file: ChangedFile, repoPath: string): boolean {
  if (file.status !== 'added') return false;
  const stat = fs.lstatSync(path.join(repoPath, file.filename), { throwIfNoEntry: false });
  return stat !== undefined && stat.size > MAX_FILE_BYTES;
}

/**
 * Collect the files changed since the current branch left `baseRef`, including
 * uncommitted and untracked work.
 *
 * Files are filtered by name and size first, so patches are read only for files
 * that can be reviewed. `maxFiles` applies last and counts only those files.
 *
 * @param opts - Collection options
 * @returns Changed files and skip statistics
 * @throws Error if the diff cannot be determined
 */
export function collectChangedFiles(opts: CollectChangedFilesOptions): CollectionResult {
  const { repoPath, baseRef, includePaths, excludePaths, maxFiles, verbose, ignoreFiles = [] } = opts;
  const git = createGitRunner(repoPath);

  const mergeBase = resolveMergeBase(git, repoPath, baseRef);
  const ignored = toIgnoredSet(ignoreFiles, repoPath);

  return withDiff(git, repoPath, mergeBase, diff => {
    const changed = listChangedFiles(diff).filter(file => !ignored.has(file.filename));
    const afterInclude = includePaths.length > 0
      ? changed.filter(file => matchesAny(includePaths, file.filename))
      : changed;
    const afterExclude = afterInclude.filter(file => !matchesAny(excludePaths, file.filename));
    const afterSkip = afterExclude.filter(file => !matchesSkipPattern(file.filename));

    // Binary files, pure renames and oversized patches have nothing to review.
    const reviewable = readPatches(diff, afterSkip.filter(file => !isOversizedAddition(file, repoPath)))
      .filter(file => file.patch !== '' && file.patch.length <= MAX_FILE_BYTES);
    const webFiles = filterFilesForAnalysis(reviewable);

    const files = maxFiles > 0 ? webFiles.slice(0, maxFiles) : webFiles;
    if (files.length < webFiles.length) {
      console.warn(
        `[collector] Found ${webFiles.length} files but --max-files=${maxFiles}. ` +
        `Analyzing first ${maxFiles}. Increase --max-files to analyze more.`
      );
    }
    if (verbose) {
      console.log(`[collector] ${files.length} of ${changed.length} changed files to review since ${mergeBase.slice(0, 7)}`);
    }

    return {
      files,
      totalDiscovered: changed.length,
      skippedByInclude: changed.length - afterInclude.length,
      skippedByExclude: afterInclude.length - afterExclude.length,
      skippedByPattern: afterExclude.length - afterSkip.length,
      skippedByType: reviewable.length - webFiles.length,
      skippedOther: afterSkip.length - reviewable.length + webFiles.length - files.length,
      diffBase: { ref: baseRef, mergeBase },
    };
  });
}
