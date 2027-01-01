/**
 * Local audit orchestrator.
 *
 * @module local/orchestrator
 */

import type { A11yIssue } from '../types';
import type { LLMClient } from '../llm/types';
import { redactSecrets } from '../security/gitleaks';
import { createBatches } from '../utils/batching';
import { buildDiffUserPrompt, buildLocalUserPrompt, getLocalSystemPrompt } from './prompt';
import { getSystemPrompt } from '../prompts/a11y-prompt';
import type { LocalAuditConfig } from './config';
import type { CollectionResult } from './file-collector';

// Utility functions

/**
 * Log a message if verbose mode is enabled.
 *
 * @param verbose - Whether verbose logging is enabled
 * @param message - Message to log
 */
function log(verbose: boolean, message: string): void {
  if (verbose) console.log(`[orchestrator] ${message}`);
}

/**
 * Log a warning message to the console.
 *
 * @param message - Warning message to log
 */
function warn(message: string): void {
  console.warn(`[orchestrator] ⚠️  ${message}`);
}

// Result types

export interface LocalFailedBatch {
  batchIndex: number;
  files: string[];
  error: string;
}

export interface LocalAnalysisResult {
  issues: A11yIssue[];
  failedBatches: LocalFailedBatch[];
  totalBatches: number;
  successfulBatches: number;
}

// Main export

/**
 * Run the full local accessibility audit pipeline.
 *
 * @param collection - Files collected by file-collector
 * @param llm        - Initialized LLM client
 * @param config     - Local audit configuration
 */
export async function runLocalAudit(
  collection: CollectionResult,
  llm: LLMClient,
  config: LocalAuditConfig
): Promise<LocalAnalysisResult> {
  const { verbose, repoPath, batchSize, skipSecretScan } = config;
  const { files } = collection;

  if (files.length === 0) {
    log(verbose, 'No files to analyze.');
    return {
      issues: [],
      failedBatches: [],
      totalBatches: 0,
      successfulBatches: 0,
    };
  }

  log(verbose, `Starting audit of ${files.length} files.`);

  // Step 1: Secret redaction
  let filesToAnalyze = files;
  if (!skipSecretScan) {
    log(verbose, 'Scanning for secrets (Gitleaks)…');
    const { files: redacted, secretsFound, skipped } = await redactSecrets(files, true);

    if (skipped) {
      warn('Secret scan failed. Skipping analysis to prevent potential secret exposure.');
      return {
        issues: [],
        failedBatches: [],
        totalBatches: 0,
        successfulBatches: 0,
      };
    }

    if (secretsFound > 0) {
      log(verbose, `Redacted ${secretsFound} potential secret(s) from files.`);
    }
    filesToAnalyze = redacted;
  } else {
    log(verbose, 'Secret scan skipped (--skip-secret-scan).');
  }

  // Step 2: Batching
  const batches = createBatches(filesToAnalyze, batchSize);
  log(verbose, `Created ${batches.length} batch(es) of up to ${batchSize} files each.`);

  // Step 3: LLM processing
  const isDiffReview = collection.diffBase !== undefined;
  const systemPrompt = isDiffReview ? getSystemPrompt() : getLocalSystemPrompt();
  const allIssues: A11yIssue[] = [];
  const failedBatches: LocalFailedBatch[] = [];

  for (let i = 0; i < batches.length; i++) {
    const batch = batches[i];
    if (!batch) continue;

    log(verbose, `Processing batch ${i + 1}/${batches.length} (${batch.length} files)...`);

    const userPrompt = isDiffReview
      ? buildDiffUserPrompt(repoPath, batch)
      : buildLocalUserPrompt(repoPath, batch);

    try {
      const result = await llm.analyze(systemPrompt, userPrompt);
      allIssues.push(...result.issues);
      log(verbose, `Batch ${i + 1}: found ${result.issues.length} issue(s).`);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      warn(`Batch ${i + 1} failed: ${msg}`);
      failedBatches.push({
        batchIndex: i,
        files: batch.map(f => f.filename),
        error: msg,
      });
    }
  }

  return {
    issues: allIssues,
    failedBatches,
    totalBatches: batches.length,
    successfulBatches: batches.length - failedBatches.length,
  };
}
