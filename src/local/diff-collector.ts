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

const STATUS_NAMES: Record<string, FileStatus> = { A: 'added', M: 'modified', R: 'renamed' };

type RunGit = (args: string[], indexFile?: string) => string;

/** Runs `git diff` against the merge base with extra output flags. */
type RunDiff = (...flags: string[]) => string;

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
    if (fs.existsSync(realIndex)) fs.copyFileSync(realIndex, indexFile);
    git(['add', '--intent-to-add', '--', '.'], indexFile);

    const attributesFile = path.join(tempDir, 'attributes');
    fs.writeFileSync(attributesFile, GITHUB_ATTRIBUTES);
    const config = [
      '-c', `core.attributesFile=${attributesFile}`,
      '-c', 'core.quotePath=false',
      '-c', 'diff.suppressBlankEmpty=false',
    ];
    return callback((...flags) => git([...config, ...DIFF_ARGS, ...flags, mergeBase], indexFile));
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

/** Parse `git diff --name-status -z` output. Renames carry the old path, then the new one. */
function parseNameStatus(output: string): Array<{ filename: string; status: FileStatus }> {
  const tokens = output.split('\0');
  const entries: Array<{ filename: string; status: FileStatus }> = [];
  for (let i = 0; i + 1 < tokens.length;) {
    const code = tokens[i++]!.charAt(0);
    if (code === 'R') i++;
    entries.push({ filename: tokens[i++]!, status: STATUS_NAMES[code] ?? 'modified' });
  }
  return entries;
}

/** Drop the file header: GitHub patches start at the first hunk and have no trailing newline. */
function extractHunks(section: string): string {
  const start = section.indexOf('\n@@ ');
  return start === -1 ? '' : section.slice(start + 1).replace(/\n$/, '');
}

function readChangedFiles(diff: RunDiff): FilePatch[] {
  const entries = parseNameStatus(diff('--name-status', '-z'));
  // Every content line has a prefix character, so "diff --git" at line start is always a file header.
  const sections = diff('--patch')
    .split(/^(?=diff --git )/m)
    .filter(section => section.startsWith('diff --git '));

  if (sections.length !== entries.length) {
    throw new Error(
      `Could not read the diff: Git listed ${entries.length} changed file(s) but returned ${sections.length} patch(es). ` +
      'Make sure no merge is in progress and files are not being edited, then run again.'
    );
  }

  return entries.map((entry, i) => {
    const patch = extractHunks(sections[i]!);
    const lines = patch.split('\n');
    return {
      ...entry,
      patch,
      additions: lines.filter(line => line.startsWith('+')).length,
      deletions: lines.filter(line => line.startsWith('-')).length,
    };
  });
}

/**
 * Collect the files changed since the current branch left `baseRef`, including
 * uncommitted and untracked work.
 *
 * Filters run in the Action's order: drop files without a patch, apply
 * `maxFiles`, then skip patterns, exclusions and the web-file check.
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
  const changed = withDiff(git, repoPath, mergeBase, readChangedFiles)
    .filter(file => !ignored.has(file.filename));

  // Binary files, pure renames and oversized patches have nothing to review.
  const reviewable = changed.filter(file => file.patch !== '' && file.patch.length <= MAX_FILE_BYTES);
  const limited = maxFiles > 0 ? reviewable.slice(0, maxFiles) : reviewable;
  if (limited.length < reviewable.length) {
    console.warn(
      `[collector] ${reviewable.length} files changed but --max-files=${maxFiles}. ` +
      `Analyzing first ${maxFiles}. Increase --max-files to analyze more.`
    );
  }

  const afterInclude = includePaths.length > 0
    ? limited.filter(file => matchesAny(includePaths, file.filename))
    : limited;
  const afterExclude = afterInclude.filter(file => !matchesAny(excludePaths, file.filename));
  const afterSkip = afterExclude.filter(file => !matchesSkipPattern(file.filename));
  const files = filterFilesForAnalysis(afterSkip);

  if (verbose) {
    console.log(`[collector] ${files.length} of ${changed.length} changed files to review since ${mergeBase.slice(0, 7)}`);
  }

  return {
    files,
    totalDiscovered: changed.length,
    skippedByInclude: limited.length - afterInclude.length,
    skippedByExclude: afterInclude.length - afterExclude.length,
    skippedByPattern: afterExclude.length - afterSkip.length,
    skippedByType: afterSkip.length - files.length,
    skippedOther: changed.length - limited.length,
    diffBase: { ref: baseRef, mergeBase },
  };
}
