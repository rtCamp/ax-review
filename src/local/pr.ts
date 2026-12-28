/**
 * Git and GitHub CLI (`gh`) integration for pushing accessibility fixes
 * to a dedicated branch and opening a draft Pull Request.
 *
 * @module local/pr
 */

import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import type { LLMProvider } from '../types';
import type { FixResult } from './fixer';

export interface CreatePrOptions {
  branchName?: string | undefined;
  baseBranch?: string | undefined;
  provider: LLMProvider;
  model?: string | undefined;
}

export interface DraftPrResult {
  created: boolean;
  branch?: string | undefined;
  commitSha?: string | undefined;
  prUrl?: string | undefined;
  filesChanged: string[];
  skippedReason?: string | undefined;
}

/**
 * Format an error object from `execFileSync` into a human-readable string.
 *
 * @param error - Error object from `execFileSync`
 * @returns Formatted error message string
 */
function formatExecError(error: unknown): string {
  if (error && typeof error === 'object') {
    const errObj = error as { stderr?: Buffer | string; stdout?: Buffer | string; message?: string };
    const stderr = errObj.stderr ? String(errObj.stderr).trim() : '';
    if (stderr) return stderr;
    const stdout = errObj.stdout ? String(errObj.stdout).trim() : '';
    if (stdout) return stdout;
    if (errObj.message) return errObj.message;
  }
  return String(error);
}

/**
 * Run a command synchronously and return its stdout output as a string.
 *
 * @param bin - Command binary to execute
 * @param args - Array of command-line arguments
 * @param cwd - Current working directory for the command
 * @returns Trimmed stdout output from the command
 */
function runCommand(bin: string, args: string[], cwd: string): string {
  return execFileSync(bin, args, {
    cwd,
    encoding: 'utf-8',
    timeout: 60_000,
    env: {
      ...process.env,
      GIT_TERMINAL_PROMPT: '0',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

/**
 * Parse a Git remote URL and extract the GitHub repository slug (owner/repo).
 *
 * @param remoteUrl - Git remote URL (HTTPS, SSH, or SCP-like)
 * @returns Repository slug in the format "owner/repo" or "host/owner/repo",
 *          or undefined if parsing fails
 */
export function parseGitHubRepoSlug(remoteUrl: string): string | undefined {
  const trimmed = remoteUrl.trim();
  if (
    !trimmed ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('.') ||
    trimmed.startsWith('file://') ||
    /^[a-zA-Z]:[\\/]/.test(trimmed)
  ) {
    return undefined;
  }

  let host: string | undefined;
  let repoPath: string | undefined;

  const scpMatch = trimmed.match(/^(?:[^@/\s]+@)?([a-zA-Z0-9.-]+):([^/\\].*)$/);
  if (scpMatch && !trimmed.includes('://')) {
    host = scpMatch[1];
    repoPath = scpMatch[2];
  } else {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'ssh:') {
        host = parsed.hostname;
        repoPath = parsed.pathname.replace(/^\/+/, '');
      }
    } catch {
      return undefined;
    }
  }

  if (!host || !repoPath) return undefined;

  const cleanPath = repoPath.replace(/\.git$/i, '').replace(/\/+$/, '');
  const parts = cleanPath.split('/').filter(Boolean);
  if (parts.length !== 2) return undefined;

  const slug = `${parts[0]}/${parts[1]}`;
  if (!host.includes('.')) {
    return slug;
  }
  return host.toLowerCase() === 'github.com' ? slug : `${host}/${slug}`;
}

/**
 * Build a default branch name for the draft PR based on the current UTC timestamp.
 *
 * @param now - Optional Date object for generating the timestamp
*               (defaults to current UTC time)
 * @returns Default branch name string
 */
function buildDefaultBranchName(now = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const stamp = [
    now.getUTCFullYear(),
    pad(now.getUTCMonth() + 1),
    pad(now.getUTCDate()),
    '-',
    pad(now.getUTCHours()),
    pad(now.getUTCMinutes()),
    pad(now.getUTCSeconds()),
  ].join('');
  return `ax-review/a11y-fixes-${stamp}`;
}


/**
 * Neutralize `@mentions` and auto-closing issue keywords (e.g. `Fixes #123`)
 * in LLM-supplied text before embedding it in a GitHub PR description.
 *
 * @param text - Input text to sanitize
 * @returns Sanitized text with zero-width spaces to prevent
 *          unintended mentions or auto-closing
 */
function sanitizePrText(text: string): string {
  return String(text || '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/@([a-zA-Z0-9_-]+)/g, '@\u200b$1')
    .replace(/\b(fix(?:es|ed)?|close[sd]?|resolve[sd]?)\s+#(\d+)/gi, '$1 #\u200b$2');
}

/**
 * Build the body content for the draft Pull Request, summarizing applied
 * and skipped fixes.
 *
 * @param fixResult - Result of applied accessibility fixes
 * @param options - Options for PR creation, including LLM provider and model
 * @returns Draft PR body string
 */
function buildPrBody(fixResult: FixResult, options: CreatePrOptions): string {
  const modelText = options.model ? `${options.provider} (${options.model})` : options.provider;
  const lines: string[] = [
    '## Automated Accessibility Fixes (Draft)',
    '',
    `Generated locally by **ax-review** using \`${modelText}\`.`,
    '',
    '### Summary',
    `- **Files modified:** ${fixResult.modifiedFiles.length}`,
    `- **Fixes applied:** ${fixResult.appliedFixes.length}`,
    `- **Fixes skipped (needs manual review):** ${fixResult.skippedFixes.length}`,
    '',
    '### Applied Fixes',
    '',
  ];

  for (const fix of fixResult.appliedFixes) {
    const lineRef = fix.line !== null && fix.line !== undefined ? `:${fix.line}` : '';
    lines.push(`- \`${fix.file}${lineRef}\` — **${sanitizePrText(fix.title)}** (\`${fix.severity}\` · WCAG ${fix.wcag_criterion})`);
  }

  if (fixResult.skippedFixes.length > 0) {
    lines.push('');
    lines.push('### Skipped / Needs Manual Review');
    lines.push('');
    for (const skipped of fixResult.skippedFixes) {
      lines.push(`- \`${skipped.file}\` — ${sanitizePrText(skipped.title)} _(${sanitizePrText(skipped.reason)})_`);
    }
  }

  lines.push('');
  lines.push('---');
  lines.push('_Review the diff carefully (and verify with assistive technology) before marking this PR ready for review._');

  const full = lines.join('\n');
  const maxBodyChars = 60_000;
  return full.length > maxBodyChars
    ? `${full.slice(0, maxBodyChars)}\n\n... (truncated; see local report for complete findings)`
    : full;
}

export interface PrPreflightOptions {
  prBase?: string | undefined;
  prBranch?: string | undefined;
}

/**
 * Verify Git repository state and `gh` CLI availability/authentication before
 * applying fixes for `--create-pr`.
 *
 * @param repoPath - Path to the local Git repository
 * @param optionsOrBase - Optional preflight options (`prBase`, `prBranch`), or base branch string
 * @throws Error if prerequisites are not met
 */
export function verifyPrPrerequisites(
  repoPath: string,
  optionsOrBase?: string | PrPreflightOptions
): void {
  const opts: PrPreflightOptions =
    typeof optionsOrBase === 'string' ? { prBase: optionsOrBase } : (optionsOrBase ?? {});
  const { prBase, prBranch } = opts;

  try {
    runCommand('git', ['--version'], repoPath);
  } catch (err) {
    throw new Error(`git CLI is required for --create-pr: ${formatExecError(err)}`);
  }

  try {
    const inside = runCommand('git', ['rev-parse', '--is-inside-work-tree'], repoPath);
    if (inside !== 'true') {
      throw new Error('Not inside a Git working tree.');
    }
  } catch {
    throw new Error(`--create-pr requires "${repoPath}" to be a Git repository.`);
  }

  const dirtyStatus = runCommand('git', ['status', '--porcelain'], repoPath);
  if (dirtyStatus.length > 0) {
    throw new Error(
      'Working tree has uncommitted changes (including any untracked report files). Commit, stash, or remove them before running --create-pr, ' +
      'or use --apply-fixes to apply changes locally without creating a PR.'
    );
  }

  try {
    runCommand('git', ['remote', 'get-url', 'origin'], repoPath);
  } catch {
    throw new Error(
      'No "origin" git remote configured. Add an origin remote before using --create-pr.'
    );
  }

  if (prBase) {
    try {
      runCommand('git', ['check-ref-format', `refs/heads/${prBase}`], repoPath);
    } catch {
      throw new Error(`Invalid --pr-base branch name: "${prBase}"`);
    }

    try {
      runCommand('git', ['rev-parse', '--verify', `refs/remotes/origin/${prBase}`], repoPath);
      const aheadCount = runCommand('git', ['rev-list', '--count', `origin/${prBase}..HEAD`], repoPath);
      if (Number(aheadCount) > 0) {
        throw new Error(
          `Current HEAD has ${aheadCount} commit(s) ahead of "origin/${prBase}". ` +
          `Checkout "${prBase}" before running --create-pr so unrelated commits are not included.`
        );
      }
    } catch (err) {
      if (err instanceof Error && err.message.includes('commit(s) ahead of')) {
        throw err;
      }
    }
  } else {
    try {
      const originHeadRef = runCommand('git', ['symbolic-ref', '--quiet', 'refs/remotes/origin/HEAD'], repoPath);
      const defaultBranch = originHeadRef.replace(/^refs\/remotes\/origin\//, '');
      const aheadCount = runCommand('git', ['rev-list', '--count', `${originHeadRef}..HEAD`], repoPath);
      if (Number(aheadCount) > 0) {
        throw new Error(
          `Current HEAD has ${aheadCount} commit(s) ahead of default branch "origin/${defaultBranch}". ` +
          `Checkout "${defaultBranch}" or pass --pr-base explicitly before running --create-pr so unrelated commits are not included.`
        );
      }
    } catch (err) {
      if (err instanceof Error && err.message.includes('commit(s) ahead of')) {
        throw err;
      }
    }
  }

  if (prBranch) {
    try {
      runCommand('git', ['show-ref', '--verify', '--quiet', `refs/heads/${prBranch}`], repoPath);
      throw new Error(
        `Local branch "${prBranch}" already exists. Choose a different --pr-branch or delete it first.`
      );
    } catch (err) {
      if (err instanceof Error && err.message.includes('already exists')) {
        throw err;
      }
    }
  }

  try {
    runCommand('gh', ['--version'], repoPath);
  } catch {
    throw new Error(
      'GitHub CLI ("gh") is required for --create-pr. Install it from https://cli.github.com/'
    );
  }

  try {
    runCommand('gh', ['auth', 'status'], repoPath);
  } catch (err) {
    throw new Error(
      `GitHub CLI ("gh") is not authenticated. Run "gh auth login" first.\n${formatExecError(err)}`
    );
  }
}

/**
 * Check if a Git reference (branch or tag) exists in the repository.
 *
 * @param repoPath - Path to the local Git repository
 * @param fullRef - Full Git reference (e.g., "refs/heads/branch-name")
 * @returns True if the reference exists, false otherwise
 */
function refExists(repoPath: string, fullRef: string): boolean {
  try {
    runCommand('git', ['show-ref', '--verify', '--quiet', fullRef], repoPath);
    return true;
  } catch {
    return false;
  }
}

/**
 * Resolve an available branch name for the draft PR,
 * avoiding conflicts with existing branches.
 *
 * @param repoPath - Path to the local Git repository
 * @param requested - Optional requested branch name
 * @returns Available branch name (requested or generated)
 */
function resolveAvailableBranchName(repoPath: string, requested?: string): string {
  if (requested) return requested;
  const base = buildDefaultBranchName();
  if (!refExists(repoPath, `refs/heads/${base}`) && !refExists(repoPath, `refs/remotes/origin/${base}`)) {
    return base;
  }
  for (let suffix = 2; suffix < 1000; suffix++) {
    const candidate = `${base}-${suffix}`;
    if (!refExists(repoPath, `refs/heads/${candidate}`) && !refExists(repoPath, `refs/remotes/origin/${candidate}`)) {
      return candidate;
    }
  }
  return `${base}-${Date.now()}`;
}

/**
 * Create a new branch, commit only the modified files, push to `origin`,
 * and open a draft Pull Request using `gh pr create --draft`.
 *
 * @param repoPath - Path to the local Git repository
 * @param fixResult - Result of applied accessibility fixes
 * @param options - Options for PR creation, including branch name, base branch, and LLM provider/model
 * @returns Draft PR result with details of the created PR or reason for skipping
 * @throws Error if any step fails (branch creation, commit, push, or PR creation)
 */
export function createDraftPr(
  repoPath: string,
  fixResult: FixResult,
  options: CreatePrOptions
): DraftPrResult {
  if (fixResult.modifiedFiles.length === 0) {
    return {
      created: false,
      filesChanged: [],
      skippedReason: 'No files were modified by automatic fix generation.',
    };
  }

  const branchName = resolveAvailableBranchName(repoPath, options.branchName);
  const abbrevHead = runCommand('git', ['rev-parse', '--abbrev-ref', 'HEAD'], repoPath);
  const originalRef = abbrevHead === 'HEAD'
    ? runCommand('git', ['rev-parse', 'HEAD'], repoPath)
    : abbrevHead;

  let branchCreated = false;
  let staged = false;
  let committed = false;
  let pushed = false;

  try {
    runCommand('git', ['checkout', '-b', branchName], repoPath);
    branchCreated = true;

    runCommand('git', ['--literal-pathspecs', 'add', '--', ...fixResult.modifiedFiles], repoPath);
    staged = true;

    const commitTitle = `chore(a11y): apply ${fixResult.appliedFixes.length} automated WCAG fix(es)`;
    const commitBody = `Modified files:\n${fixResult.modifiedFiles.map(f => `- ${f}`).join('\n')}`;
    runCommand('git', ['commit', '-m', commitTitle, '-m', commitBody], repoPath);
    committed = true;

    const commitSha = runCommand('git', ['rev-parse', 'HEAD'], repoPath);

    runCommand('git', ['push', '-u', 'origin', branchName], repoPath);
    pushed = true;

    const prTitle = `chore(a11y): automated accessibility fixes (${fixResult.appliedFixes.length} fix${fixResult.appliedFixes.length === 1 ? '' : 'es'})`;
    const prBody = buildPrBody(fixResult, options);

    let originRepo: string | undefined;
    try {
      const originUrl = runCommand('git', ['remote', 'get-url', 'origin'], repoPath);
      originRepo = parseGitHubRepoSlug(originUrl);
    } catch {
      // Fallback to gh's default repository resolution if origin URL lookup fails
    }

    const bodyDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ax-pr-body-'));
    const bodyFile = path.join(bodyDir, 'pr-body.md');
    let ghOutput = '';
    try {
      fs.writeFileSync(bodyFile, prBody, 'utf-8');
      const ghArgs = [
        'pr',
        'create',
        '--draft',
        ...(originRepo ? ['--repo', originRepo] : []),
        '--title',
        prTitle,
        '--body-file',
        bodyFile,
        '--head',
        branchName,
        ...(options.baseBranch ? ['--base', options.baseBranch] : []),
      ];
      ghOutput = runCommand('gh', ghArgs, repoPath);
    } finally {
      fs.rmSync(bodyDir, { recursive: true, force: true });
    }

    const prUrlMatch = ghOutput.match(/https?:\/\/\S+\/pull\/\d+/i);
    if (!prUrlMatch) {
      throw new Error(`gh pr create did not return a valid pull request URL. Output: ${ghOutput || '(empty)'}`);
    }
    const prUrl = prUrlMatch[0];

    try {
      runCommand('git', ['checkout', originalRef], repoPath);
    } catch {
      // Non-fatal if switching back fails
    }

    return {
      created: true,
      branch: branchName,
      commitSha,
      prUrl,
      filesChanged: fixResult.modifiedFiles,
    };
  } catch (err) {
    const reason = formatExecError(err);

    const restoreOriginalRef = () => {
      try {
        runCommand('git', ['checkout', originalRef], repoPath);
      } catch {
        // Best-effort restore
      }
    };

    if (pushed) {
      restoreOriginalRef();
      throw new Error(
        `Branch "${branchName}" was pushed to origin, but creating the draft PR with gh failed: ${reason}`
      );
    }

    if (committed) {
      restoreOriginalRef();
      throw new Error(
        `Fixes were committed on local branch "${branchName}", but pushing to origin failed: ${reason}\n` +
        `Retry manually with: git push -u origin ${branchName}`
      );
    }

    try {
      if (staged) {
        runCommand('git', ['--literal-pathspecs', 'reset', '-q', 'HEAD', '--', ...fixResult.modifiedFiles], repoPath);
      }
      runCommand('git', ['--literal-pathspecs', 'checkout', '--', ...fixResult.modifiedFiles], repoPath);
      if (branchCreated) {
        restoreOriginalRef();
        runCommand('git', ['branch', '-D', branchName], repoPath);
      }
    } catch {
      // Best-effort rollback
    }

    throw new Error(`Failed to create draft PR: ${reason}`);
  }
}
