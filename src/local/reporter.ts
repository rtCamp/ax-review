/**
 * Markdown report writer for local accessibility audits.
 *
 * @module local/reporter
 */

import * as fs from 'fs';
import * as path from 'path';
import type { A11yIssue, IssueStats } from '../types';
import {
  escapeHtml,
  filterByWcagLevels,
  formatWcagBreakdownTable,
  groupByFile,
  groupBySeverity,
  groupByWcagLevel,
  SEVERITY_ICONS,
  SEVERITY_TITLES,
} from '../utils/formatting';
import { calculateStats } from '../utils/stats';
import { getLLMUsage } from '../utils/llm-usage';
import type { LocalAnalysisResult } from './orchestrator';
import type { LocalAuditConfig, ReportFormat } from './config';
import type { CollectionResult } from './file-collector';
import type { FixResult } from './fixer';
import type { DraftPrResult } from './pr';

export interface ReportOptions {
  result: LocalAnalysisResult;
  collection: CollectionResult;
  config: LocalAuditConfig;
  startedAt: Date;
  finishedAt: Date;
  fixResult?: FixResult;
  prResult?: DraftPrResult;
}

/**
 * Write the audit report(s) according to `config.reportFormats` (`md`, `json`, `html`).
 * Creates parent directories if needed.
 *
 * @param opts Report options
 * @returns List of written report file paths
 */
export function writeReport(opts: ReportOptions): string[] {
  const { result, config } = opts;
  const filteredIssues = filterByWcagLevels(result.issues, config.wcagLevels);
  const stats = calculateStats(filteredIssues);
  const prepared: PreparedReportData = { ...opts, filteredIssues, stats };
  const writtenPaths: string[] = [];

  const builders: Record<ReportFormat, (data: PreparedReportData) => string> = {
    md: buildMarkdownReport,
    json: buildJsonReport,
    html: buildHtmlReport,
  };

  if (config.reportFormats.length === 1) {
    const fmt = config.reportFormats[0]!;
    writeFileEnsuringDir(config.outputFile, builders[fmt](prepared));
    writtenPaths.push(config.outputFile);
    return writtenPaths;
  }

  const basePath = config.outputFile.replace(/\.(md|json|html)$/i, '');
  for (const fmt of config.reportFormats) {
    const targetPath = `${basePath}.${fmt}`;
    writeFileEnsuringDir(targetPath, builders[fmt](prepared));
    writtenPaths.push(targetPath);
  }

  return writtenPaths;
}

interface PreparedReportData extends ReportOptions {
  filteredIssues: A11yIssue[];
  stats: IssueStats;
}

/**
 * Write a file, creating parent directories if needed.
 *
 * @param filePath Path to the file to write
 * @param content Content to write to the file
 */
function writeFileEnsuringDir(filePath: string, content: string): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf-8');
}

/**
 * Build a JSON report from the prepared report data.
 *
 * @param opts Prepared report data
 * @returns JSON string of the report
 */
function buildJsonReport(opts: PreparedReportData): string {
  const { result, collection, config, startedAt, finishedAt, filteredIssues, stats, fixResult, prResult } = opts;
  const byLevel = groupByWcagLevel(filteredIssues);
  const usage = getLLMUsage();

  const payload = {
    generatedAt: startedAt.toISOString(),
    finishedAt: finishedAt.toISOString(),
    durationMs: finishedAt.getTime() - startedAt.getTime(),
    repository: config.repoPath,
    base: collection.diffBase ?? null,
    provider: config.llmProvider,
    model: config.model ?? null,
    wcagLevels: config.wcagLevels,
    filters: {
      include: config.includePaths,
      exclude: config.excludePaths,
    },
    files: {
      discovered: collection.totalDiscovered,
      analyzed: collection.files.length,
      skipped: {
        unmatchedInclude: collection.skippedByInclude,
        pattern: collection.skippedByPattern,
        nonWeb: collection.skippedByType,
        excluded: collection.skippedByExclude,
        other: collection.skippedOther,
      },
    },
    batches: {
      total: result.totalBatches,
      succeeded: result.successfulBatches,
      failed: result.failedBatches.length,
    },
    usage,
    summary: {
      total: stats.total,
      violations: stats.violations,
      suggestions: stats.goodPractices,
      bySeverity: {
        CRITICAL: stats.critical,
        SERIOUS: stats.serious,
        MODERATE: stats.moderate,
        MINOR: stats.minor,
      },
      byWcagLevel: {
        A: byLevel.A.length,
        AA: byLevel.AA.length,
        AAA: byLevel.AAA.length,
      },
    },
    issues: filteredIssues,
    failedBatches: result.failedBatches,
    ...(fixResult ? { fixes: fixResult } : {}),
    ...(prResult ? { draftPr: prResult } : {}),
  };

  return JSON.stringify(payload, null, 2) + '\n';
}

/**
 * Build an HTML report from the prepared report data.
 *
 * @param opts Prepared report data
 * @returns HTML string of the report
 */
function buildHtmlReport(opts: PreparedReportData): string {
  const { result, collection, config, startedAt, finishedAt, filteredIssues, stats } = opts;
  const byLevel = groupByWcagLevel(filteredIssues);
  const usage = getLLMUsage();
  const durationSec = ((finishedAt.getTime() - startedAt.getTime()) / 1000).toFixed(1);
  const hasViolations = stats.violations > 0;
  const statusLabel = hasViolations ? 'Issues Found' : 'No Violations';
  const statusClass = hasViolations ? 'status-fail' : 'status-pass';

  const levelMeta: Record<'A' | 'AA' | 'AAA', string> = {
    A: 'Critical blockers',
    AA: 'Standard legal baseline',
    AAA: 'Enhanced / specialized',
  };

  const wcagRows = (['A', 'AA', 'AAA'] as const).map(level => {
    const active = config.wcagLevels.includes(level);
    const label = active
      ? `<strong>${level}</strong>`
      : `<s>${level}</s><span class="sr-only"> (not checked)</span>`;
    const count = active ? String(byLevel[level].length) : '— (not checked)';
    return `<tr><th scope="row">${label}</th><td>${levelMeta[level]}</td><td>${count}</td></tr>`;
  }).join('\n');

  const grouped = groupBySeverity(filteredIssues);
  const severityOrder: Array<keyof typeof grouped> = ['CRITICAL', 'SERIOUS', 'MODERATE', 'MINOR'];
  const issuesHtml = filteredIssues.length === 0
    ? '<p class="empty-state">No WCAG 2.2 issues found in the analyzed files.</p>'
    : severityOrder.map(severity => {
      const severityIssues = grouped[severity];
      if (!severityIssues || severityIssues.length === 0) return '';
      const title = severity === 'MINOR' ? 'Minor (Suggestions)' : SEVERITY_TITLES[severity];
      const byFile = groupByFile(severityIssues);
      const filesHtml = Array.from(byFile.entries()).map(([file, fileIssues]) => {
        const itemsHtml = fileIssues.map(issue => {
          const lineRef = issue.line !== null && issue.line !== undefined ? ` — line ${issue.line}` : '';
          const sevClass = `sev-${issue.severity.toLowerCase()}`;
          return `<details class="issue-card">
  <summary>
    <span class="badge ${sevClass}">${escapeHtml(issue.severity)}</span>
    <strong>${formatSummaryHtml(issue.title)}</strong>${lineRef}
    <span class="meta-inline">WCAG ${escapeHtml(issue.wcag_criterion)} · Level ${escapeHtml(issue.wcag_level)}</span>
  </summary>
  <div class="issue-body">
    <div class="issue-attrs">
      <span><strong>WCAG:</strong> ${escapeHtml(issue.wcag_criterion)} (Level ${escapeHtml(issue.wcag_level)})</span>
      <span><strong>Severity:</strong> ${escapeHtml(issue.severity)}</span>
      <span><strong>Confidence:</strong> ${escapeHtml(issue.confidence)}</span>
    </div>
    <p>${formatSummaryHtml(issue.description)}</p>
    <p><strong>Impact:</strong> ${formatSummaryHtml(issue.impact)}</p>
    <p class="fix-label"><strong>Suggested fix:</strong></p>
    <pre tabindex="0"><code>${escapeHtml(issue.suggestion)}</code></pre>
  </div>
</details>`;
        }).join('\n');
        return `<div class="file-group"><h4><code>${escapeHtml(file)}</code></h4>\n${itemsHtml}</div>`;
      }).join('\n');

      return `<section class="severity-section">
  <h3>${SEVERITY_ICONS[severity]} ${escapeHtml(title)} (${severityIssues.length})</h3>
  ${filesHtml}
</section>`;
    }).join('\n');

  const warningsHtml = result.failedBatches.length === 0
    ? ''
    : `<section class="card warnings">
  <h2>Processing Warnings</h2>
  <p>${result.failedBatches.length} batch(es) failed to process. Some files may not have been analyzed.</p>
  ${result.failedBatches.map(b => `<div class="warning-item">
    <h3>Batch ${b.batchIndex + 1}</h3>
    <p><strong>Error:</strong> ${escapeHtml(b.error)}</p>
    <ul>${b.files.map(f => `<li><code>${escapeHtml(f)}</code></li>`).join('')}</ul>
  </div>`).join('\n')}
</section>`;

  const filterHtml = [
    config.includePaths.length > 0
      ? `<p><strong>Include patterns:</strong> ${config.includePaths.map(p => `<code>${escapeHtml(p)}</code>`).join(', ')}</p>`
      : '',
    config.excludePaths.length > 0
      ? `<p><strong>Exclude patterns:</strong> ${config.excludePaths.map(p => `<code>${escapeHtml(p)}</code>`).join(', ')}</p>`
      : '',
  ].filter(Boolean).join('\n');

  const skippedIncludeRow = collection.skippedByInclude > 0
    ? `\n          <tr><td>Skipped (outside <code>--include</code>)</td><td>${collection.skippedByInclude}</td></tr>`
    : '';
  const skippedOtherRow = collection.skippedOther > 0
    ? `\n          <tr><td>Skipped (size / unreadable / max-files)</td><td>${collection.skippedOther}</td></tr>`
    : '';

  const diffBaseRow = collection.diffBase
    ? `<tr><td>Changes Since</td><td><code>${escapeHtml(collection.diffBase.ref)}</code> (merge base <code>${collection.diffBase.mergeBase.slice(0, 7)}</code>)</td></tr>\n          `
    : '';

  const modelLabel = config.model ? ` (${escapeHtml(config.model)})` : '';
  const startedUtc = startedAt.toISOString().replace('T', ' ').slice(0, 19);
  const finishedUtc = finishedAt.toISOString().replace('T', ' ').slice(0, 19);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Accessibility Audit Report — ax-review</title>
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --border: #e2e8f0;
      --text: #0f172a;
      --muted: #475569;
      --code-bg: #f1f5f9;
      --pre-bg: #0f172a;
      --pre-text: #f8fafc;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 2rem 1rem;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.55;
    }
    main { max-width: 980px; margin: 0 auto; }
    header { margin-bottom: 1.5rem; }
    h1 { margin: 0 0 0.25rem; font-size: 1.75rem; }
    .subtitle { margin: 0; color: var(--muted); font-size: 0.9rem; }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 1.25rem;
      margin-bottom: 1.25rem;
    }
    h2 { margin-top: 0; font-size: 1.2rem; }
    h3 { margin: 1.25rem 0 0.5rem; font-size: 1.05rem; }
    h4 { margin: 0.9rem 0 0.5rem; font-size: 0.95rem; }
    table { width: 100%; border-collapse: collapse; margin: 0.75rem 0; font-size: 0.92rem; }
    th, td { text-align: left; padding: 0.5rem 0.65rem; border-bottom: 1px solid var(--border); }
    th { background: var(--bg); font-weight: 600; }
    tbody th { background: transparent; font-weight: 500; }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }
    pre:focus { outline: 2px solid #2563eb; outline-offset: 2px; }
    code {
      background: var(--code-bg);
      padding: 0.1rem 0.35rem;
      border-radius: 4px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 0.88em;
    }
    pre {
      background: var(--pre-bg);
      color: var(--pre-text);
      padding: 0.85rem 1rem;
      border-radius: 6px;
      overflow-x: auto;
      margin: 0.35rem 0 0;
    }
    pre code { background: none; padding: 0; color: inherit; font-size: 0.85rem; }
    .status-pill {
      display: inline-block;
      padding: 0.2rem 0.65rem;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 600;
      margin-left: 0.5rem;
    }
    .status-pass { background: #dcfce7; color: #166534; }
    .status-fail { background: #fee2e2; color: #991b1b; }
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 0.75rem;
      margin: 0.75rem 0 1rem;
    }
    .metric {
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 0.75rem;
      background: var(--bg);
    }
    .metric-label { font-size: 0.78rem; color: var(--muted); }
    .metric-value { font-size: 1.4rem; font-weight: 700; margin-top: 0.15rem; }
    details.issue-card {
      border: 1px solid var(--border);
      border-radius: 6px;
      margin-bottom: 0.6rem;
      background: var(--surface);
    }
    details.issue-card summary {
      cursor: pointer;
      padding: 0.65rem 0.85rem;
      list-style-position: inside;
    }
    details.issue-card[open] summary { border-bottom: 1px solid var(--border); background: var(--bg); }
    .issue-body { padding: 0.85rem 1rem; }
    .issue-attrs { display: flex; flex-wrap: wrap; gap: 1rem; font-size: 0.88rem; color: var(--muted); margin-bottom: 0.6rem; }
    .meta-inline { color: var(--muted); font-size: 0.85rem; margin-left: 0.35rem; }
    .badge {
      display: inline-block;
      padding: 0.1rem 0.45rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 700;
      margin-right: 0.35rem;
    }
    .sev-critical { background: #fee2e2; color: #991b1b; }
    .sev-serious { background: #ffedd5; color: #9a3412; }
    .sev-moderate { background: #fef9c3; color: #854d0e; }
    .sev-minor { background: #dbeafe; color: #1e40af; }
    .warnings { border-color: #fcd34d; background: #fffbeb; }
    .empty-state { color: #166534; font-weight: 600; }
    footer { color: var(--muted); font-size: 0.85rem; text-align: center; margin-top: 1.5rem; }
  </style>
</head>
<body>
  <main>
    <header>
      <h1>Accessibility Audit Report</h1>
      <p class="subtitle">Generated by <strong>ax-review</strong> · ${startedUtc} UTC</p>
    </header>

    <section class="card">
      <h2>Run Summary</h2>
      <table>
        <thead><tr><th scope="col">Property</th><th scope="col">Value</th></tr></thead>
        <tbody>
          <tr><td>Repository</td><td><code>${escapeHtml(config.repoPath)}</code></td></tr>
          <tr><td>LLM Provider</td><td>${escapeHtml(config.llmProvider)}${modelLabel}</td></tr>
          ${diffBaseRow}<tr><td>WCAG Levels</td><td>${escapeHtml(config.wcagLevels.join(', '))}</td></tr>
          <tr><td>Files Discovered</td><td>${collection.totalDiscovered}</td></tr>
          <tr><td>Files Analyzed</td><td>${collection.files.length}</td></tr>${skippedIncludeRow}
          <tr><td>Skipped (pattern / non-web / excluded)</td><td>${collection.skippedByPattern} / ${collection.skippedByType} / ${collection.skippedByExclude}</td></tr>${skippedOtherRow}
          <tr><td>Batches</td><td>${result.successfulBatches}/${result.totalBatches} succeeded</td></tr>
          <tr><td>Token Usage</td><td>${usage.totalTokens} total (${usage.promptTokens} prompt, ${usage.completionTokens} completion)</td></tr>
          <tr><td>Duration</td><td>${durationSec} s</td></tr>
        </tbody>
      </table>
      ${filterHtml}
    </section>

    <section class="card">
      <h2>Results <span class="status-pill ${statusClass}">${statusLabel}</span></h2>
      <div class="metrics-grid">
        <div class="metric"><div class="metric-label">Violations</div><div class="metric-value">${stats.violations}</div></div>
        <div class="metric"><div class="metric-label">Suggestions (Minor)</div><div class="metric-value">${stats.goodPractices}</div></div>
        <div class="metric"><div class="metric-label">Critical</div><div class="metric-value">${stats.critical}</div></div>
        <div class="metric"><div class="metric-label">Serious</div><div class="metric-value">${stats.serious}</div></div>
        <div class="metric"><div class="metric-label">Moderate</div><div class="metric-value">${stats.moderate}</div></div>
        <div class="metric"><div class="metric-label">Total Issues</div><div class="metric-value">${stats.total}</div></div>
      </div>
      <h3>WCAG Level Breakdown</h3>
      <table>
        <thead><tr><th scope="col">Level</th><th scope="col">Description</th><th scope="col">Issues</th></tr></thead>
        <tbody>${wcagRows}</tbody>
      </table>
    </section>

    <section class="card">
      <h2>Issues (${filteredIssues.length})</h2>
      ${issuesHtml}
    </section>

    ${opts.fixResult ? `<section class="card">
      <h2>Automated Fixes</h2>
      <p><strong>Files modified:</strong> ${opts.fixResult.modifiedFiles.length} · <strong>Applied:</strong> ${opts.fixResult.appliedFixes.length} · <strong>Skipped:</strong> ${opts.fixResult.skippedFixes.length}</p>
      ${formatDraftPrHtml(opts.prResult)}
    </section>` : ''}

    ${warningsHtml}

    <footer>
      Report generated by <a href="https://github.com/rtCamp/ax-review">ax-review</a> · Finished at ${finishedUtc} UTC
    </footer>
  </main>
</body>
</html>
`;
}

function buildMarkdownReport(opts: PreparedReportData): string {
  const { result, collection, config, startedAt, finishedAt, filteredIssues, stats } = opts;

  const lines: string[] = [];

  // Header section
  lines.push('# Accessibility Audit Report');
  lines.push('');
  lines.push(`> Generated by **ax-review** · ${startedAt.toISOString().replace('T', ' ').slice(0, 19)} UTC`);
  lines.push('');

  // Run summary section
  lines.push('## Run Summary');
  lines.push('');
  lines.push('| Property | Value |');
  lines.push('|----------|-------|');
  lines.push(`| Repository | \`${config.repoPath}\` |`);
  lines.push(`| LLM Provider | ${config.llmProvider}${config.model ? ` (${config.model})` : ''} |`);
  if (collection.diffBase) {
    lines.push(`| Changes Since | \`${collection.diffBase.ref}\` (merge base \`${collection.diffBase.mergeBase.slice(0, 7)}\`) |`);
  }
  lines.push(`| WCAG Levels | ${config.wcagLevels.join(', ')} |`);
  lines.push(`| Files Discovered | ${collection.totalDiscovered} |`);
  lines.push(`| Files Analyzed | ${collection.files.length} |`);
  if (collection.skippedByInclude > 0) {
    lines.push(`| Skipped (outside \`--include\`) | ${collection.skippedByInclude} |`);
  }
  lines.push(`| Skipped (pattern) | ${collection.skippedByPattern} |`);
  lines.push(`| Skipped (non-web) | ${collection.skippedByType} |`);
  lines.push(`| Skipped (excluded) | ${collection.skippedByExclude} |`);
  if (collection.skippedOther > 0) {
    lines.push(`| Skipped (size / unreadable / max-files) | ${collection.skippedOther} |`);
  }
  lines.push(`| Batches | ${result.successfulBatches}/${result.totalBatches} succeeded |`);
  const durationMs = finishedAt.getTime() - startedAt.getTime();
  lines.push(`| Duration | ${(durationMs / 1000).toFixed(1)} s |`);
  lines.push('');

  if (config.includePaths.length > 0) {
    lines.push(`**Include patterns:** ${config.includePaths.map(p => `\`${p}\``).join(', ')}`);
    lines.push('');
  }
  if (config.excludePaths.length > 0) {
    lines.push(`**Exclude patterns:** ${config.excludePaths.map(p => `\`${p}\``).join(', ')}`);
    lines.push('');
  }

  // Results summary section
  const status = stats.violations > 0 ? '🔴 Issues Found' : '🟢 No Violations';
  lines.push(`## Results — ${status}`);
  lines.push('');
  lines.push('| Metric | Count |');
  lines.push('|--------|-------|');
  lines.push(`| Violations (CRITICAL + SERIOUS + MODERATE) | **${stats.violations}** |`);
  lines.push(`| Suggestions (MINOR) | **${stats.goodPractices}** |`);
  lines.push(`| Total Issues | **${stats.total}** |`);
  lines.push('');

  lines.push('| Severity | Count |');
  lines.push('|----------|-------|');
  lines.push(`| 🔴 Critical | ${stats.critical} |`);
  lines.push(`| 🟠 Serious  | ${stats.serious} |`);
  lines.push(`| 🟡 Moderate | ${stats.moderate} |`);
  lines.push(`| 🔵 Minor    | ${stats.minor} |`);
  lines.push('');

  lines.push(...formatWcagBreakdownTable(filteredIssues, config.wcagLevels));

  // Issue details section
  if (filteredIssues.length > 0) {
    lines.push('## Issues');
    lines.push('');
    lines.push(...buildIssuesBySeverity(filteredIssues));
  } else {
    lines.push('## Issues');
    lines.push('');
    lines.push('**No WCAG 2.2 issues found in the analyzed files.** 🎉');
    lines.push('');
  }

  // Warnings section (batch failures)
  if (opts.fixResult) {
    lines.push('## Automated Fixes');
    lines.push('');
    lines.push(`- **Files modified:** ${opts.fixResult.modifiedFiles.length}`);
    lines.push(`- **Fixes applied:** ${opts.fixResult.appliedFixes.length}`);
    lines.push(`- **Fixes skipped:** ${opts.fixResult.skippedFixes.length}`);
    if (opts.prResult?.created && opts.prResult.prUrl) {
      lines.push(`- **Draft PR:** ${opts.prResult.prUrl} (\`${opts.prResult.branch ?? ''}\`)`);
    }
    lines.push('');
  }

  if (result.failedBatches.length > 0) {
    lines.push('## ⚠️ Processing Warnings');
    lines.push('');
    lines.push(
      `${result.failedBatches.length} batch(es) failed to process. ` +
      'Some files may not have been analyzed.'
    );
    lines.push('');
    for (const batch of result.failedBatches) {
      lines.push(`### Batch ${batch.batchIndex + 1}`);
      lines.push('');
      lines.push(`**Error:** ${batch.error}`);
      lines.push('');
      lines.push('**Files:**');
      for (const f of batch.files) {
        lines.push(`- \`${f}\``);
      }
      lines.push('');
    }
  }

  // Footer section
  lines.push('---');
  lines.push('');
  lines.push(
    `*Report generated by [ax-review](https://github.com/rtCamp/ax-review) · ` +
    `Finished at ${finishedAt.toISOString().replace('T', ' ').slice(0, 19)} UTC*`
  );

  return lines.join('\n');
}

// Helper functions for building report sections

/**
 * Build the detailed issue sections, grouped by severity and then by file.
 *
 * @param issues List of issues to include in the report
 * @returns Array of Markdown lines for the issue details section
 */
function buildIssuesBySeverity(issues: A11yIssue[]): string[] {
  const grouped = groupBySeverity(issues);
  const lines: string[] = [];

  const severityOrder: Array<keyof typeof grouped> = ['CRITICAL', 'SERIOUS', 'MODERATE', 'MINOR'];

  for (const severity of severityOrder) {
    const severityIssues = grouped[severity];
    if (!severityIssues || severityIssues.length === 0) continue;

    const title = severity === 'MINOR' ? 'Minor (Suggestions)' : SEVERITY_TITLES[severity];
    lines.push(`### ${SEVERITY_ICONS[severity]} ${title} (${severityIssues.length})`);
    lines.push('');

    const byFile = groupByFile(severityIssues);

    for (const [file, fileIssues] of byFile) {
      lines.push(`#### \`${file}\``);
      lines.push('');

      for (const issue of fileIssues) {
        lines.push(...formatIssueBlock(issue));
      }
    }
  }

  return lines;
}

/**
 * Return a backtick fence longer than any backtick sequence in `content`
 * so untrusted suggestion snippets cannot break out of the Markdown code block.
 *
 * @param content The content to analyze for backtick sequences
 * @returns A string of backticks to use as a code fence
 */
function getSafeCodeFence(content: string): string {
  let maxRun = 2;
  for (const match of content.matchAll(/`+/g)) {
    if (match[0].length > maxRun) {
      maxRun = match[0].length;
    }
  }
  return '`'.repeat(maxRun + 1);
}

/**
 * Format a single issue into a Markdown `<details>` block with a `<summary>`.
 *
 * @param issue The issue to format
 * @returns Array of Markdown lines for the issue block
 */
function formatIssueBlock(issue: A11yIssue): string[] {
  const icon = SEVERITY_ICONS[issue.severity];
  const lineRef = issue.line !== null && issue.line !== undefined ? ` — line ${issue.line}` : '';
  const summaryTitle = formatSummaryHtml(issue.title);
  const summaryMeta = `WCAG ${escapeHtml(issue.wcag_criterion)} · Level ${issue.wcag_level}`;
  const fence = getSafeCodeFence(issue.suggestion);

  return [
    '<details>',
    `<summary>${icon} <strong>${summaryTitle}</strong>${lineRef} (${summaryMeta})</summary>`,
    '',
    '<p style="padding-top:1px"></p>',
    '',
    `- **WCAG:** ${issue.wcag_criterion} (Level ${issue.wcag_level})`,
    `- **Severity:** ${issue.severity}`,
    `- **Confidence:** ${issue.confidence}`,
    '',
    formatMarkdownProse(issue.description),
    '',
    `**Impact:** ${formatMarkdownProse(issue.impact)}`,
    '',
    '**Suggested fix:**',
    fence,
    issue.suggestion,
    fence,
    '',
    '</details>',
    '',
  ];
}

const HTML_TAG_SOURCE = '<\\/?[a-zA-Z][a-zA-Z0-9-]*(?:\\s+[^<>`]*)?\\/?>';

/**
 * Format text for Markdown prose:
 * - Inline `` `code` `` spans are preserved.
 * - Bare `<tag>` occurrences are wrapped in backticks to avoid HTML rendering.
 *
 * @param text The text to format
 * @returns Formatted Markdown text
 */
function formatMarkdownProse(text: string): string {
  const input = String(text || '');
  const codeSpanRegex = /(```[\s\S]*?```|`[^`]+`)/g;
  const htmlTagRegex = new RegExp(`${HTML_TAG_SOURCE}(?:<\\/[a-zA-Z][a-zA-Z0-9-]*>)?`, 'g');

  let result = '';
  let lastIndex = 0;

  for (const match of input.matchAll(codeSpanRegex)) {
    const idx = match.index ?? 0;
    const prose = input.slice(lastIndex, idx);
    result += prose.replace(htmlTagRegex, tag => `\`${tag}\``);
    result += match[0];
    lastIndex = idx + match[0].length;
  }

  const tail = input.slice(lastIndex);
  result += tail.replace(htmlTagRegex, tag => `\`${tag}\``);
  return result;
}

/**
 * Format a summary string for the `<summary>` element:
 * - Inline `` `code` `` spans are preserved.
 * - Bare `<tag>` occurrences are wrapped in `<code>` to avoid HTML rendering.
 *
 * @param text The summary text to format
 * @returns Formatted HTML string for the summary
 */
function formatSummaryHtml(text: string): string {
  const input = String(text || '');
  const tokenRegex = new RegExp(`(\`[^\`]+\`|${HTML_TAG_SOURCE})`, 'g');

  let result = '';
  let lastIndex = 0;

  for (const match of input.matchAll(tokenRegex)) {
    const idx = match.index ?? 0;
    result += escapeHtml(input.slice(lastIndex, idx));
    const token = match[0];
    const inner = token.startsWith('`') ? token.slice(1, -1) : token;
    result += `<code>${escapeHtml(inner)}</code>`;
    lastIndex = idx + token.length;
  }

  result += escapeHtml(input.slice(lastIndex));
  return result;
}

/**
 * Escape text for safe use inside quoted HTML attributes (`&`, `<`, `>`, `"`, `'`).
 *
 * @param text The text to escape
 * @returns Escaped text safe for HTML attributes
 */
function escapeHtmlAttr(text: string): string {
  return escapeHtml(text)
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Check if a string is a valid HTTP or HTTPS URL.
 *
 * @param raw The string to check
 * @returns True if the string is a valid HTTP/HTTPS URL, false otherwise
 */
function isHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Format the draft PR information into an HTML snippet.
 *
 * @param prResult The draft PR result object
 * @returns HTML string for the draft PR section
 */
function formatDraftPrHtml(prResult: DraftPrResult | undefined): string {
  if (!prResult?.created || !prResult.prUrl) return '';
  const url = prResult.prUrl;
  const branch = escapeHtml(prResult.branch ?? '');
  const linkOrCode = isHttpUrl(url)
    ? `<a href="${escapeHtmlAttr(url)}">${escapeHtml(url)}</a>`
    : `<code>${escapeHtml(url)}</code>`;
  return `<p><strong>Draft PR:</strong> ${linkOrCode} (<code>${branch}</code>)</p>`;
}
