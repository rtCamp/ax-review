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
import { collectFiles } from './file-collector';
import { runLocalAudit } from './orchestrator';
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
  console.log(` Provider   : ${config.llmProvider}${config.model ? ` / ${config.model}` : ''}`);
  console.log(` WCAG levels: ${config.wcagLevels.join(', ')}`);
  console.log(` Format     : ${config.reportFormat}`);
  console.log(` Output     : ${config.outputFile}`);
  console.log('');

  // Step 1: Collect files
  console.log('> Collecting files...');
  const collection = collectFiles({
    repoPath: config.repoPath,
    includePaths: config.includePaths,
    excludePaths: config.excludePaths,
    maxFiles: config.maxFiles,
    verbose: config.verbose,
  });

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

  if (collection.files.length === 0) {
    console.error('\n  No web files found matching the given criteria. Nothing to analyze.');
    console.error(' Tip: Use --include to specify file patterns, or check your --repo path.\n');
    process.exit(1);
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

  const finishedAt = new Date();

  // Step 4: Write report
  console.log('> Writing report...');
  const outputPaths = writeReport({ result, collection, config, startedAt, finishedAt });

  // Step 5: Print summary to stdout
  const filteredIssues = filterByWcagLevels(result.issues, config.wcagLevels);
  const stats = calculateStats(filteredIssues);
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

  if (result.failedBatches.length > 0) {
    console.warn(` ⚠️  ${result.failedBatches.length} batch(es) failed. Some files may not have been analyzed.`);
  }

  if (result.totalBatches === 0 || (result.failedBatches.length > 0 && result.successfulBatches === 0)) {
    console.error('\n[ax-review] Analysis did not complete: no batches were processed.\n');
    process.exit(1);
  }

  if (stats.violations > 0) {
    process.exit(2);
  }
}

main().catch(err => {
  console.error(`\n[ax-review] Unexpected error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
