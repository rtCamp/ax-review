/**
 * File collection for local repository audits.
 *
 * Walks the file system starting at repoPath and produces FilePatch objects
 * whose `patch` field contains the FULL file content
 *
 * @module local/file-collector
 */

import * as fs from 'fs';
import * as path from 'path';
import type { FilePatch } from '../types';
import {
  filterFilesForAnalysis,
  getFileExtension,
  matchesSkipPattern,
} from '../utils/file-utils';

/**
 * Extensions skipped by default in local repo audits unless explicitly
 * targeted by an `--include` pattern
 */
const LOCAL_DEFAULT_SKIP_EXTENSIONS = new Set(['md', 'yml', 'yaml']);

/**
 * Expands brace patterns in a glob pattern string.
 * For example, "src/{foo,bar}.js" expands to ["src/foo.js", "src/bar.js"].
 *
 * @param pattern - Glob pattern with optional brace expansion
 * @returns Array of expanded glob patterns
 */
function expandBraces(pattern: string): string[] {
  const braceMatch = pattern.match(/\{([^}]+)\}/);
  if (!braceMatch) return [pattern];
  const prefix = pattern.slice(0, braceMatch.index);
  const suffix = pattern.slice(braceMatch.index! + braceMatch[0].length);
  return braceMatch[1]!.split(',').flatMap(alt => expandBraces(prefix + alt + suffix));
}

/**
 * Checks if any of the include paths explicitly target a file extension.
 *
 * @param includePaths - Array of include glob patterns
 * @param ext - File extension to check (without leading dot)
 * @returns True if any include pattern explicitly targets the extension
 */
function includeExplicitlyTargetsExtension(includePaths: string[], ext: string): boolean {
  const extPattern = new RegExp(`\\.${ext}$`, 'i');
  return includePaths
    .flatMap(pat => expandBraces(pat.trim()))
    .some(expanded => extPattern.test(expanded));
}

/** Files larger than this are skipped to stay within LLM context limits. */
export const MAX_FILE_BYTES = 2 * 1024 * 1024;

/** Hard-skip directory names regardless of include patterns. */
const ALWAYS_SKIP_DIRS = new Set([
  'node_modules',
  '.git',
  '.svn',
  '.hg',
  'dist',
  'build',
  '.next',
  '.nuxt',
  'coverage',
  '__pycache__',
  '.cache',
  '.parcel-cache',
  'vendor',
]);

/**
 * Returns true if `filePath` matches the given glob pattern.
 * Supports `*`, `**`, `?`, and `{a,b}` alternation.
 *
 * @param pattern - Glob pattern to match against (forward-slash separated)
 * @param filePath - File path to test (forward-slash separated)
 * @returns True if the file path matches the pattern
 */
function matchGlob(pattern: string, filePath: string): boolean {
  const p = filePath.replace(/\\/g, '/');
  const rawPat = pattern.trim().replace(/\\/g, '/').replace(/^(\.\/)+/, '').replace(/^\/+/, '');
  if (!rawPat) return false;

  const expanded = expandBraces(rawPat);
  if (expanded.length > 1 || expanded[0] !== rawPat) {
    return expanded.some(alt => matchGlob(alt, p));
  }

  const hasGlobChars = /[*?]/.test(rawPat);

  if (!hasGlobChars && rawPat.endsWith('/')) {
    const dir = rawPat.slice(0, -1);
    return dir.length > 0 && p.startsWith(`${dir}/`);
  }

  if (!hasGlobChars) {
    if (p === rawPat || p.startsWith(`${rawPat}/`)) {
      return true;
    }
    if (!rawPat.includes('/')) {
      return path.basename(p) === rawPat || p.includes(`/${rawPat}/`);
    }
    return false;
  }

  // Convert glob to regex
  let regexStr = '';
  let i = 0;
  while (i < rawPat.length) {
    const ch = rawPat[i]!;
    if (ch === '*' && rawPat[i + 1] === '*') {
      regexStr += '.*';
      i += 2;
      if (rawPat[i] === '/') i++;
    } else if (ch === '*') {
      regexStr += '[^/]*';
      i++;
    } else if (ch === '?') {
      regexStr += '[^/]';
      i++;
    } else {
      regexStr += ch.replace(/[.+^${}()|[\]\\]/g, '\\$&');
      i++;
    }
  }

  const regex = new RegExp(`^${regexStr}$`);

  if (!rawPat.includes('/') && !rawPat.includes('**')) {
    return regex.test(path.basename(p));
  }

  return regex.test(p);
}

/**
 * Returns true if the given relative path matches any of the provided glob patterns.
 *
 * @param patterns - Array of glob patterns to match against
 * @param relPath - Relative file path to test (forward-slash separated)
 * @returns True if the relative path matches any pattern
 */
export function matchesAny(patterns: string[], relPath: string): boolean {
  return patterns.some(pat => matchGlob(pat, relPath));
}

/**
 * Normalizes absolute or repo-relative paths into a set of repo-relative paths.
 *
 * @param files - Paths to ignore
 * @param repoPath - Repository root
 * @returns Forward-slash relative paths inside the repository
 */
export function toIgnoredSet(files: string[], repoPath: string): Set<string> {
  return new Set(
    files
      .map(p => (path.isAbsolute(p) ? path.relative(repoPath, p) : p).replace(/\\/g, '/').replace(/^\.\//, ''))
      .filter(p => p && !p.startsWith('..'))
  );
}

/**
 * Recursively walks the directory tree starting at `dir`, collecting all file paths.
 * Skips directories listed in `ALWAYS_SKIP_DIRS`.
 *
 * @param dir - Directory to start walking from
 * @param repoRoot - Root of the repository (used for relative path calculations)
 * @param results - Array to collect discovered file paths
 */
function walkDir(dir: string, repoRoot: string, results: string[]): void {
  let entries: fs.Dirent[];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (ALWAYS_SKIP_DIRS.has(entry.name)) continue;
      walkDir(path.join(dir, entry.name), repoRoot, results);
    } else if (entry.isFile()) {
      results.push(path.join(dir, entry.name));
    }
  }
}

// Public APIs

export interface CollectFilesOptions {
  repoPath: string;
  includePaths: string[];
  excludePaths: string[];
  maxFiles: number;
  verbose?: boolean;
  /** Paths (absolute or repo-relative) to exclude, e.g. generated audit reports */
  ignoreFiles?: string[];
}

export interface CollectionResult {
  files: FilePatch[];
  totalDiscovered: number;
  skippedByInclude: number;
  skippedByPattern: number;
  skippedByType: number;
  skippedByExclude: number;
  skippedOther: number;
  /** Set when only changes since a base ref were collected (`--base`) */
  diffBase?: { ref: string; mergeBase: string };
}

/**
 * Walks the directory tree starting at `repoPath`, applies include/exclude filters,
 * and returns an array of FilePatch objects containing the full file content.
 *
 * @param opts - Options for file collection
 * @returns CollectionResult containing the filtered files and statistics
 */
export function collectFiles(opts: CollectFilesOptions): CollectionResult {
  const { repoPath, includePaths, excludePaths, maxFiles, verbose, ignoreFiles = [] } = opts;

  const ignoredRelSet = toIgnoredSet(ignoreFiles, repoPath);

  // Walk the directory tree
  const allPaths: string[] = [];
  walkDir(repoPath, repoPath, allPaths);
  const discoveredEntries = allPaths
    .map(abs => ({
      abs,
      rel: path.relative(repoPath, abs).replace(/\\/g, '/'),
    }))
    .filter(f => !ignoredRelSet.has(f.rel));
  const totalDiscovered = discoveredEntries.length;

  if (verbose) {
    console.log(`[collector] Discovered ${totalDiscovered} files under ${repoPath}`);
  }

  const withRelative = discoveredEntries;

  // Apply inclusion/exclusion filters
  const afterInclude = includePaths.length > 0
    ? withRelative.filter(f => matchesAny(includePaths, f.rel))
    : withRelative;
  const skippedByInclude = withRelative.length - afterInclude.length;

  let skippedByExclude = 0;
  const afterExclude = afterInclude.filter(f => {
    const excluded = excludePaths.length > 0 && matchesAny(excludePaths, f.rel);
    if (excluded) skippedByExclude++;
    return !excluded;
  });

  let skippedByPattern = 0;
  let skippedByDefaultExt = 0;
  const afterSkip = afterExclude.filter(f => {
    if (matchesSkipPattern(f.rel)) {
      skippedByPattern++;
      return false;
    }
    const ext = getFileExtension(f.rel);
    if (
      ext &&
      LOCAL_DEFAULT_SKIP_EXTENSIONS.has(ext) &&
      !includeExplicitlyTargetsExtension(includePaths, ext)
    ) {
      skippedByDefaultExt++;
      return false;
    }
    return true;
  });

  if (skippedByDefaultExt > 0) {
    console.log(
      `Skipped ${skippedByDefaultExt} default doc/config file(s) (.md, .yml, .yaml) — pass --include "*.md" to include`
    );
  }

  // Read file content and build FilePatch objects
  let skippedOther = 0;
  const rawPatches: FilePatch[] = [];
  for (const { abs, rel } of afterSkip) {
    try {
      const stat = fs.statSync(abs);
      // NOTE: For now we are skipping >2MB files to avoid LLM context limit issues. 
      // Might need to check this again and update after the actual real world testing.
      if (stat.size > MAX_FILE_BYTES) {
        if (verbose) console.log(`[collector] Skipping large file: ${rel}`);
        skippedOther++;
        continue;
      }
      const content = fs.readFileSync(abs, 'utf-8');
      const lines = content === '' ? [] : content.replace(/\r?\n$/, '').split(/\r?\n/);
      const patchContent = lines
        .map(line => `+${line}`)
        .join('\n');
      rawPatches.push({
        filename: rel,
        patch: patchContent,
        status: 'added',
        additions: lines.length,
        deletions: 0,
      });
    } catch {
      // Ignore files that cannot be read
      skippedOther++;
    }
  }

  // Apply additional web file and markup content filtering and max file limit
  const webFiles = filterFilesForAnalysis(rawPatches);
  const skippedByType = skippedByDefaultExt + (rawPatches.length - webFiles.length);

  if (verbose) {
    console.log(
      `[collector] ${webFiles.length} web files after filtering ` +
      `(unmatched-include: ${skippedByInclude}, excluded: ${skippedByExclude}, skip-pattern: ${skippedByPattern}, non-web: ${skippedByType}, other: ${skippedOther})`
    );
  }

  const files = maxFiles > 0 ? webFiles.slice(0, maxFiles) : webFiles;

  if (maxFiles > 0 && webFiles.length > maxFiles) {
    skippedOther += webFiles.length - files.length;
    console.warn(
      `[collector] Found ${webFiles.length} files but --max-files=${maxFiles}. ` +
      `Analyzing first ${maxFiles}. Increase --max-files to analyze more.`
    );
  }

  return {
    files,
    totalDiscovered,
    skippedByInclude,
    skippedByPattern,
    skippedByType,
    skippedByExclude,
    skippedOther,
  };
}
