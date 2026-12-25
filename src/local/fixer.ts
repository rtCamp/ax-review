/**
 * Local accessibility fix generator and safe working-tree applier.
 *
 * @module local/fixer
 */

import * as fs from 'fs';
import * as path from 'path';
import type { A11yIssue, Severity } from '../types';
import type { AnalysisResult, LLMClient } from '../llm/types';
import { isPathInside, type LocalAuditConfig } from './config';
import { sanitizeCodeLine } from './prompt';

export interface AppliedFix {
  file: string;
  line: number | null;
  title: string;
  wcag_criterion: string;
  severity: Severity;
}

export interface SkippedFix {
  file: string;
  title: string;
  reason: string;
}

export interface FixResult {
  modifiedFiles: string[];
  appliedFixes: AppliedFix[];
  skippedFixes: SkippedFix[];
  failedFiles: Array<{ file: string; error: string }>;
}

/**
 * System prompt instructing the LLM to return exact search-and-replace hunks
 * within the standard `AnalysisResult` JSON schema.
 */
export function getFixSystemPrompt(): string {
  return `You are a WCAG 2.2 accessibility engineer generating EXACT, minimal code edits to fix previously reported accessibility issues.

You will receive the FULL current content of a single file (with [N] line numbers for reference only) and the list of accessibility findings in that file.

Your job is to return ONE JSON edit entry per fixable finding inside the standard "issues" array, where:
- "file": exact relative file path
- "line": 1-based starting line number of the original snippet
- "wcag_criterion", "wcag_level", "severity", "confidence": copied from the finding
- "title": brief summary of the applied fix
- "description": the EXACT verbatim existing code substring from the file to be replaced (NO "[N] " line prefixes, NO "..." placeholders, exact whitespace/indentation)
- "impact": short rationale of the fix
- "suggestion": the EXACT replacement code (NO markdown code fences, preserving original indentation)

Rules:
1. Keep every "description" snippet minimal yet unique in the file (include surrounding tag/attribute context if a single line appears multiple times).
2. If multiple findings affect the same element or overlapping lines, emit ONE merged edit covering them cleanly instead of separate overlapping edits.
3. Never use ellipses (...) or omit unchanged lines inside "description" or "suggestion".
4. Do NOT rewrite unrelated code or formatting.
5. Preserve WordPress/Gutenberg core block attributes (e.g. isLink, linkDestination, rel); use ARIA or wrapper adjustments instead of deleting functional attributes.
6. If a finding cannot be fixed safely without runtime context, omit it from "issues" and note it in "summary".

Return valid JSON matching:
{
  "issues": [{
    "file": "path/to/file.tsx",
    "line": 12,
    "wcag_criterion": "1.1.1",
    "wcag_level": "A",
    "severity": "SERIOUS",
    "confidence": "high",
    "title": "Add descriptive alt attribute to logo image",
    "description": "<img src=\\"logo.png\\" />",
    "impact": "Provides text alternative for screen readers.",
    "suggestion": "<img src=\\"logo.png\\" alt=\\"Company logo\\" />"
  }],
  "summary": "Generated 1 fix for path/to/file.tsx"
}`;
}

/**
 * Build the per-file user prompt containing sanitized file lines and findings.
 *
 * @param relFile - Relative file path
 * @param normalizedContent - File content with normalized line endings
 * @param findings - Accessibility issues to fix
 * @returns User prompt string for the LLM
 */
export function buildFixUserPrompt(
  relFile: string,
  normalizedContent: string,
  findings: A11yIssue[]
): string {
  const safeFile = relFile.replace(/[\r\n\x00-\x1f\x7f]/g, '');
  const numberedLines = normalizedContent
    .split('\n')
    .map((line, idx) => `[${idx + 1}] ${sanitizeCodeLine(line)}`)
    .join('\n');

  const findingsList = findings
    .map((issue, idx) => {
      const lineLabel = issue.line !== null && issue.line !== undefined ? `line ${issue.line}` : 'file-level';
      const safeTitle = sanitizeCodeLine(String(issue.title ?? ''));
      const safeDesc = sanitizeCodeLine(String(issue.description ?? '')).replace(/\r?\n/g, ' ');
      const safeSuggestion = sanitizeCodeLine(String(issue.suggestion ?? '')).replace(/\r?\n/g, ' ');
      return [
        `${idx + 1}. [${issue.severity} | WCAG ${issue.wcag_criterion} (${issue.wcag_level})] (${lineLabel}) ${safeTitle}`,
        `   Description: ${safeDesc}`,
        `   Suggested approach: ${safeSuggestion}`,
      ].join('\n');
    })
    .join('\n\n');

  return `## Target File: ${safeFile}

[FILE] ${safeFile}
[CONTENT]
${numberedLines}
[END CONTENT]

## Reported Findings to Fix

${findingsList}

Generate exact search-and-replace edits for the findings above. Keep "description" verbatim to the file content.`;
}

/**
 * Find a substring in `haystack`, detecting missing, unique, or ambiguous
 * (including overlapping) matches.
 *
 * @param haystack - The string to search within
 * @param needle - The substring to find
 * @returns An object indicating whether the match is unique, missing,
 *          or ambiguous, and the index if unique
 */
function findUniqueMatch(
  haystack: string,
  needle: string
): { status: 'unique'; index: number } | { status: 'missing' | 'ambiguous' } {
  if (needle.length === 0) return { status: 'missing' };
  const first = haystack.indexOf(needle);
  if (first === -1) return { status: 'missing' };
  if (haystack.indexOf(needle, first + 1) !== -1) return { status: 'ambiguous' };
  return { status: 'unique', index: first };
}

/**
 * Detect suspicious script/URI injection newly introduced by a replacement hunk
 * or excessively large replacements.
 *
 * @param findText - Original snippet to be replaced
 * @param replaceText - Replacement snippet
 * @returns A string describing the suspicious edit, or undefined if safe
 */
function hasSuspiciousEdit(findText: string, replaceText: string): string | undefined {
  const maxAllowedLength = Math.max(findText.length * 4 + 500, 4000);
  if (replaceText.length > maxAllowedLength) {
    return `replacement exceeds safe size limit (${replaceText.length} chars)`;
  }

  const lowerFind = findText.toLowerCase();
  const lowerReplace = replaceText.toLowerCase();
  if (/<script\b/.test(lowerReplace) && !/<script\b/.test(lowerFind)) {
    return 'edit unexpectedly introduces a <script> tag';
  }
  if (/javascript\s*:/.test(lowerReplace) && !/javascript\s*:/.test(lowerFind)) {
    return 'edit unexpectedly introduces a javascript: URI';
  }
  return undefined;
}

/**
 * Generate and safely apply accessibility fixes to local repository files.
 *
 * @param issues - List of accessibility issues to fix
 * @param llm - LLM client for generating fixes
 * @param config - Local audit configuration
 * @param allowedFiles - Optional set of audited relative file paths allowed to be modified
 * @returns Summary of applied, skipped, and failed fixes
 */
export async function applyAccessibilityFixes(
  issues: A11yIssue[],
  llm: LLMClient,
  config: LocalAuditConfig,
  allowedFiles?: ReadonlySet<string>
): Promise<FixResult> {
  const modifiedFiles: string[] = [];
  const appliedFixes: AppliedFix[] = [];
  const skippedFixes: SkippedFix[] = [];
  const failedFiles: Array<{ file: string; error: string }> = [];

  const skip = (file: string, title: string, reason: string): void => {
    skippedFixes.push({ file, title, reason });
  };

  if (issues.length === 0) {
    return { modifiedFiles, appliedFixes, skippedFixes, failedFiles };
  }

  const repoRealRoot = fs.realpathSync(config.repoPath);

  const byFile = new Map<string, A11yIssue[]>();
  for (const issue of issues) {
    const existing = byFile.get(issue.file) ?? [];
    existing.push(issue);
    byFile.set(issue.file, existing);
  }

  for (const [relFile, fileIssues] of byFile) {
    const normalizedRel = relFile.replace(/\\/g, '/').replace(/^\.\//, '');
    if (allowedFiles && !allowedFiles.has(relFile) && !allowedFiles.has(normalizedRel)) {
      skip(relFile, `${fileIssues.length} finding(s)`, 'file was not part of audited collection');
      continue;
    }

    const candidatePath = path.resolve(config.repoPath, relFile);
    if (!fs.existsSync(candidatePath)) {
      skip(relFile, `${fileIssues.length} finding(s)`, 'file not found on disk');
      continue;
    }

    try {
      if (fs.lstatSync(candidatePath).isSymbolicLink()) {
        skip(relFile, `${fileIssues.length} finding(s)`, 'refusing to modify symlink');
        continue;
      }
    } catch {
      skip(relFile, `${fileIssues.length} finding(s)`, 'unable to stat file');
      continue;
    }

    let realTarget: string;
    try {
      realTarget = fs.realpathSync(candidatePath);
    } catch {
      skip(relFile, `${fileIssues.length} finding(s)`, 'unable to resolve file path');
      continue;
    }

    if (!isPathInside(realTarget, repoRealRoot)) {
      skip(relFile, `${fileIssues.length} finding(s)`, 'path escapes repository root');
      continue;
    }

    const rawContent = fs.readFileSync(realTarget, 'utf-8');
    const usesCrlf = rawContent.includes('\r\n');
    let workingContent = rawContent.replace(/\r\n/g, '\n');

    let fixResponse: AnalysisResult;
    try {
      if (config.verbose) {
        console.log(`[fixer] Generating fixes for ${relFile} (${fileIssues.length} finding(s))...`);
      }
      fixResponse = await llm.analyze(
        getFixSystemPrompt(),
        buildFixUserPrompt(relFile, workingContent, fileIssues)
      );
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      console.warn(`[fixer] ⚠️  Failed to generate fixes for ${relFile}: ${msg}`);
      failedFiles.push({ file: relFile, error: msg });
      continue;
    }

    let fileChanged = false;
    for (const edit of fixResponse.issues) {
      if (typeof edit.description !== 'string' || typeof edit.suggestion !== 'string') {
        skip(relFile, edit.title || 'Unnamed edit', 'malformed edit fields');
        continue;
      }

      const findText = edit.description.replace(/\r\n/g, '\n');
      const replaceText = edit.suggestion.replace(/\r\n/g, '\n');

      if (!findText || findText === replaceText) {
        skip(relFile, edit.title || 'Unnamed edit', 'empty or no-op edit');
        continue;
      }

      const suspicious = hasSuspiciousEdit(findText, replaceText);
      if (suspicious) {
        skip(relFile, edit.title || 'Unnamed edit', suspicious);
        continue;
      }

      const match = findUniqueMatch(workingContent, findText);
      if (match.status !== 'unique') {
        skip(
          relFile,
          edit.title || 'Unnamed edit',
          match.status === 'missing'
            ? 'target snippet not found verbatim in file'
            : 'ambiguous target snippet (multiple matches in file)'
        );
        continue;
      }

      workingContent =
        workingContent.slice(0, match.index) +
        replaceText +
        workingContent.slice(match.index + findText.length);
      fileChanged = true;
      appliedFixes.push({
        file: relFile,
        line: edit.line,
        title: edit.title,
        wcag_criterion: edit.wcag_criterion,
        severity: edit.severity,
      });
    }

    if (fileChanged) {
      const outputContent = usesCrlf ? workingContent.replace(/\n/g, '\r\n') : workingContent;
      fs.writeFileSync(realTarget, outputContent, 'utf-8');
      modifiedFiles.push(relFile);
    }
  }

  return { modifiedFiles, appliedFixes, skippedFixes, failedFiles };
}
