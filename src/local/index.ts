/**
 * Entry point for the local repository accessibility audit.
 *
 * Usage:
 *   npx tsx src/local/index.ts --repo /path/to/project --provider gemini --api-key YOUR_KEY
 *
 * @module local/index
 */

// At first to ensure @actions/core is patched before any other module
import { setVerbose } from './core-shim';

import { parseLocalConfig, printUsage } from './config';
import { collectFiles, type CollectionResult } from './file-collector';
import { collectChangedFiles } from './diff-collector';
import { runLocalAudit } from './orchestrator';
import { applyAccessibilityFixes, type FixResult } from './fixer';
import { verifyPrPrerequisites, createDraftPr, type DraftPrResult } from './pr';
import { writeReport } from './reporter';
import { createLLMClient, buildLLMConfig } from '../llm/index';
import { filterByWcagLevels } from '../utils/formatting';
import { calculateStats } from '../utils/stats';
import { getLLMUsage } from '../utils/llm-usage';

async function main(): Promise<void> {
  if (process.argv.includes('--help') || process.argv.includes('-h')) {
    printUsage();
    process.exit(0);
  }

  let config;
  try {
    config = parseLocalConfig();
  } catch (err) {
    console.error(`\n[ax-review] Configuration error: ${err instanceof Error ? err.message : String(err)}\n`);
    console.error('Run with --help for usage information.');
    process.exit(1);
  }

  setVerbose(config.verbose);

  const startedAt = new Date();

  console.log(`\nax-review local audit`);
  if (config.configFile) {
    console.log(` Config     : ${config.configFile}`);
  }
  console.log(` Repository : ${config.repoPath}`);
  if (config.baseRef) {
    console.log(` Changes vs : ${config.baseRef}`);
  }
  console.log(` Provider   : ${config.llmProvider}${config.model ? ` / ${config.model}` : ''}`);
  console.log(` WCAG levels: ${config.wcagLevels.join(', ')}`);
  console.log(` Format(s)  : ${config.reportFormats.join(', ')}`);
  console.log(` Output     : ${config.outputFile}`);
  if (config.createPr) {
    console.log(` Fix mode   : apply-fixes + create draft PR via gh`);
  } else if (config.applyFixes) {
    console.log(` Fix mode   : apply-fixes (local review only)`);
  }
  console.log('');

  // Step 1: Collect files (ignoring the target report outputs so generated HTML/MD reports aren't audited on re-runs)
  console.log('> Collecting files...');
  const outputBase = config.outputFile.replace(/\.(md|json|html)$/i, '');
  const ignoredReportFiles = [
    config.outputFile,
    `${outputBase}.md`,
    `${outputBase}.json`,
    `${outputBase}.html`,
  ];

  const collectOptions = {
    repoPath: config.repoPath,
    includePaths: config.includePaths,
    excludePaths: config.excludePaths,
    maxFiles: config.maxFiles,
    verbose: config.verbose,
    ignoreFiles: ignoredReportFiles,
  };
  let collection: CollectionResult;
  if (config.baseRef) {
    try {
      collection = collectChangedFiles({ ...collectOptions, baseRef: config.baseRef });
    } catch (err) {
      console.error(`\n[ax-review] ${err instanceof Error ? err.message : String(err)}\n`);
      process.exit(1);
    }
  } else {
    collection = collectFiles(collectOptions);
  }

  const totalSkipped =
    collection.skippedByInclude +
    collection.skippedByExclude +
    collection.skippedByPattern +
    collection.skippedByType +
    collection.skippedOther;
  console.log(
    `  Found ${collection.files.length} files to analyze ` +
    `(${collection.totalDiscovered} discovered, ${totalSkipped} skipped)`
  );

  if (collection.files.length === 0 && collection.diffBase) {
    const now = new Date();
    const paths = writeReport({
      result: { issues: [], failedBatches: [], totalBatches: 0, successfulBatches: 0 },
      collection,
      config,
      startedAt,
      finishedAt: now,
    });
    console.log(`\n No web files changed since ${config.baseRef}. Nothing to review.`);
    console.log(` Report written to: ${paths.join(', ')}\n`);
    return;
  }

  if (collection.files.length === 0) {
    console.error('\n  No web files found matching the given criteria. Nothing to analyze.');
    console.error(' Tip: Use --include to specify file patterns, or check your --repo path.\n');
    process.exit(1);
  }

  if (config.createPr) {
    try {
      verifyPrPrerequisites(config.repoPath, {
        prBase: config.prBase,
        prBranch: config.prBranch,
      });
    } catch (err) {
      console.error(`\n[ax-review] PR preflight failed: ${err instanceof Error ? err.message : String(err)}\n`);
      process.exit(1);
    }
  }

  // Step 2: Initialize LLM
  console.log('> Initializing LLM client...');
  let llm;
  try {
    const llmConfig = buildLLMConfig(
      config.llmProvider,
      config.apiKey,
      config.model,
      config.ollamaUrl
    );
    llm = createLLMClient(config.llmProvider, llmConfig);
    console.log(`  ${config.llmProvider} client ready.`);
  } catch (err) {
    console.error(`\n[ax-review] LLM initialization failed: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }

  // Step 3: Run audit
  console.log(`> Running audit across ${collection.files.length} files...`);
  let result;
  try {
    result = await runLocalAudit(collection, llm, config);
  } catch (err) {
    console.error(`\n[ax-review] Audit failed unexpectedly: ${err instanceof Error ? err.message : String(err)}`);
    if (err instanceof Error && err.stack && config.verbose) {
      console.error(err.stack);
    }
    process.exit(1);
  }

  const filteredIssues = filterByWcagLevels(result.issues, config.wcagLevels);
  const stats = calculateStats(filteredIssues);
  const allowedFixFiles = new Set(collection.files.map(f => f.filename));

  // Step 4: Optional fix generation & draft PR creation
  let fixResult: FixResult | undefined;
  let prResult: DraftPrResult | undefined;
  let prError: unknown;

  if (config.applyFixes && filteredIssues.length > 0 && result.successfulBatches > 0) {
    console.log(`> Applying accessibility fixes across ${filteredIssues.length} issue(s)...`);
    fixResult = await applyAccessibilityFixes(filteredIssues, llm, config, allowedFixFiles);

    if (config.createPr) {
      if (fixResult.modifiedFiles.length > 0) {
        console.log('> Creating branch, committing fixes, and opening draft PR via gh...');
        try {
          prResult = createDraftPr(config.repoPath, fixResult, {
            branchName: config.prBranch,
            baseBranch: config.prBase,
            provider: config.llmProvider,
            model: config.model,
          });
        } catch (err) {
          prError = err;
        }
      } else {
        console.warn('[pr] ⚠️  No files were modified by automatic fixes; skipping draft PR creation.');
      }
    }
  } else if (config.applyFixes && filteredIssues.length === 0 && result.successfulBatches > 0) {
    console.log('> No accessibility issues to fix.');
  }

  const finishedAt = new Date();

  // Step 5: Write report
  console.log('> Writing report...');
  const outputPaths = writeReport({
    result,
    collection,
    config,
    startedAt,
    finishedAt,
    ...(fixResult ? { fixResult } : {}),
    ...(prResult ? { prResult } : {}),
  });

  if (prError) {
    console.error(`\n[ax-review] ${prError instanceof Error ? prError.message : String(prError)}\n`);
    process.exit(1);
  }

  // Step 6: Print summary to stdout
  const durationMs = finishedAt.getTime() - startedAt.getTime();
  const llmUsage = getLLMUsage();

  console.log('');
  console.log('──────── LLM Usage Summary ─────────');
  console.log(`Provider: ${llmUsage.provider}`);
  console.log(`Model: ${llmUsage.model}`);
  console.log(`Prompt Tokens: ${llmUsage.promptTokens}`);
  console.log(`Completion Tokens: ${llmUsage.completionTokens}`);
  console.log(`Total Tokens: ${llmUsage.totalTokens}`);
  console.log('────────────────────────────────────');

  console.log('');
  console.log('─────── A11y Audit Summary ─────────');
  console.log(` Total issues : ${stats.total}`);
  console.log(` Violations   : ${stats.violations}`);
  console.log(` Suggestions  : ${stats.goodPractices}`);
  console.log(` Batches      : ${result.successfulBatches}/${result.totalBatches} succeeded`);
  console.log(` Duration     : ${(durationMs / 1000).toFixed(1)} s`);
  console.log('────────────────────────────────────');
  if (outputPaths.length === 1) {
    console.log(`\n Report written to: ${outputPaths[0]}\n`);
  } else {
    console.log('\n Reports written to:');
    for (const p of outputPaths) {
      console.log(` - ${p}`);
    }
    console.log('');
  }

  if (fixResult) {
    console.log('──────── Fix Summary ───────────────');
    console.log(` Files modified : ${fixResult.modifiedFiles.length}`);
    console.log(` Fixes applied  : ${fixResult.appliedFixes.length}`);
    console.log(` Fixes skipped  : ${fixResult.skippedFixes.length}`);
    if (fixResult.failedFiles.length > 0) {
      console.log(` Files failed   : ${fixResult.failedFiles.length}`);
    }
    if (fixResult.modifiedFiles.length > 0 && !prResult?.created) {
      console.log(' Review local edits with: git diff');
    }
    console.log('────────────────────────────────────\n');
  }

  if (prResult?.created) {
    console.log('──────── Draft PR Summary ──────────');
    console.log(` Branch  : ${prResult.branch}`);
    console.log(` Commit  : ${prResult.commitSha}`);
    console.log(` Draft PR: ${prResult.prUrl}`);
    console.log('────────────────────────────────────\n');
  }

  if (result.failedBatches.length > 0) {
    console.warn(` ⚠️  ${result.failedBatches.length} batch(es) failed. Some files may not have been analyzed.`);
  }

  if (result.totalBatches === 0 || (result.failedBatches.length > 0 && result.successfulBatches === 0)) {
    console.error('\n[ax-review] Analysis did not complete: no batches were processed.\n');
    process.exit(1);
  }

  const hasRemainingUnfixed =
    fixResult !== undefined &&
    (fixResult.appliedFixes.length < filteredIssues.length ||
      fixResult.skippedFixes.length > 0 ||
      fixResult.failedFiles.length > 0);

  if (stats.violations > 0 && (!fixResult || hasRemainingUnfixed)) {
    process.exit(2);
  }
}

main().catch(err => {
  console.error(`\n[ax-review] Unexpected error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
