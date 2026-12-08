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
const LOCAL_DEFAULT_SKIP_EXTENSIONS = new Set(['md', 'mdx', 'yml', 'yaml']);

function includeExplicitlyTargetsExtension(includePaths: string[], ext: string): boolean {
  const extPattern = new RegExp(`\\.${ext}(?:[,}]|$)`, 'i');
  return includePaths.some(pat => extPattern.test(pat.trim()));
}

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

  const braceMatch = rawPat.match(/\{([^}]+)\}/);
  if (braceMatch) {
    const prefix = rawPat.slice(0, braceMatch.index);
    const suffix = rawPat.slice(braceMatch.index! + braceMatch[0].length);
    const alternatives = braceMatch[1]!.split(',');
    return alternatives.some(alt => matchGlob(prefix + alt + suffix, p));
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
function matchesAny(patterns: string[], relPath: string): boolean {
  return patterns.some(pat => matchGlob(pat, relPath));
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
}

export interface CollectionResult {
  files: FilePatch[];
  totalDiscovered: number;
  skippedByPattern: number;
  skippedByType: number;
  skippedByExclude: number;
}

/**
 * Walks the directory tree starting at `repoPath`, applies include/exclude filters,
 * and returns an array of FilePatch objects containing the full file content.
 *
 * @param opts - Options for file collection
 * @returns CollectionResult containing the filtered files and statistics
 */
export function collectFiles(opts: CollectFilesOptions): CollectionResult {
  const { repoPath, includePaths, excludePaths, maxFiles, verbose } = opts;

  // Walk the directory tree
  const allPaths: string[] = [];
  walkDir(repoPath, repoPath, allPaths);
  const totalDiscovered = allPaths.length;

  if (verbose) {
    console.log(`[collector] Discovered ${totalDiscovered} files under ${repoPath}`);
  }

  const withRelative = allPaths.map(abs => ({
    abs,
    rel: path.relative(repoPath, abs).replace(/\\/g, '/'),
  }));

  // Apply inclusion/exlusion filters
  const afterInclude = includePaths.length > 0
    ? withRelative.filter(f => matchesAny(includePaths, f.rel))
    : withRelative;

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

  // Read file content and build FilePatch objects
  const rawPatches: FilePatch[] = [];
  for (const { abs, rel } of afterSkip) {
    try {
      const stat = fs.statSync(abs);
      // NOTE: For now we are skipping >2MB files to avoid LLM context limit issues. 
      // Might need to check this again and update after the actual real world testing.
      if (stat.size > 2 * 1024 * 1024) {
        if (verbose) console.log(`[collector] Skipping large file: ${rel}`);
        continue;
      }
      const content = fs.readFileSync(abs, 'utf-8');
      const patchContent = content
        .split('\n')
        .map(line => `+${line}`)
        .join('\n');
      rawPatches.push({
        filename: rel,
        patch: patchContent,
        status: 'added',
        additions: content.split('\n').length,
        deletions: 0,
      });
    } catch {
      // Ignore files that cannot be read
    }
  }

  // Apply additional web file and markup content filtering and max file limit
  const webFiles = filterFilesForAnalysis(rawPatches);
  const skippedByType = skippedByDefaultExt + (rawPatches.length - webFiles.length);

  if (verbose) {
    console.log(
      `[collector] ${webFiles.length} web files after filtering ` +
      `(excluded: ${skippedByExclude}, skip-pattern: ${skippedByPattern}, non-web: ${skippedByType})`
    );
  }

  const files = maxFiles > 0 ? webFiles.slice(0, maxFiles) : webFiles;

  if (maxFiles > 0 && webFiles.length > maxFiles) {
    console.warn(
      `[collector] Found ${webFiles.length} files but --max-files=${maxFiles}. ` +
      `Analyzing first ${maxFiles}. Increase --max-files to analyze more.`
    );
  }

  return { files, totalDiscovered, skippedByPattern, skippedByType, skippedByExclude };
}
