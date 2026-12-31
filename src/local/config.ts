/**
 * Local audit configuration.
 *
 * Reads from command-line args, environment variables,
 * and optional JSON config file.
 *
 * @module local/config
 */

import * as fs from 'fs';
import * as path from 'path';
import type { LLMProvider, WcagLevel } from '../types';
import { LLM_LIMITS, ACTION_DEFAULTS } from '../constants';
import { validateApiKey, validateModelName, validateUrl } from '../utils/validation';

export type ReportFormat = 'md' | 'json' | 'html';

export interface LocalAuditConfig {
  /** Absolute path to the repository root to audit */
  repoPath: string;

  /** Review only changes since this Git ref, using the Action's prompt (default: whole files) */
  baseRef?: string | undefined;

  /**
   * Glob patterns for files to INCLUDE.
   * If empty, all web files discovered under repoPath are considered.
   */
  includePaths: string[];

  /**
   * Glob patterns/path prefixes to EXCLUDE.
   * Applied after the include list.
   */
  excludePaths: string[];

  /** LLM provider */
  llmProvider: LLMProvider;

  /** API key (required for all providers except self-hosted Ollama) */
  apiKey?: string | undefined;

  /** Model name override */
  model?: string | undefined;

  /** Ollama base URL */
  ollamaUrl: string;

  /** Number of files per LLM batch */
  batchSize: number;

  /** Maximum files to analyze (0 = unlimited) */
  maxFiles: number;

  /** WCAG conformance levels to report */
  wcagLevels: WcagLevel[];

  /** Output report formats (one or more of 'md', 'json', 'html') */
  reportFormats: ReportFormat[];

  /** Output report file path (absolute or relative to cwd) */
  outputFile: string;

  /** Whether to skip Gitleaks secret redaction */
  skipSecretScan: boolean;

  /** Verbosity: print progress to stdout */
  verbose: boolean;

  /** Apply AI-generated fixes locally to repository files */
  applyFixes: boolean;

  /** Commit applied fixes to a new branch and open a draft PR via gh */
  createPr: boolean;

  /** Target base branch for --create-pr (default: repo default branch) */
  prBase?: string | undefined;

  /** Branch name for --create-pr */
  prBranch?: string | undefined;

  /** Path to loaded config file, if any */
  configFile?: string | undefined;
}

// Environment variable names & auto-discovered config filenames

const ENV = {
  CONFIG_FILE: 'AX_CONFIG_FILE',
  REPO_PATH: 'AX_REPO_PATH',
  BASE_REF: 'AX_BASE_REF',
  INCLUDE_PATHS: 'AX_INCLUDE_PATHS',
  EXCLUDE_PATHS: 'AX_EXCLUDE_PATHS',
  PROVIDER: 'AX_LLM_PROVIDER',
  API_KEY: 'AX_API_KEY',
  MODEL: 'AX_MODEL',
  OLLAMA_URL: 'AX_OLLAMA_URL',
  BATCH_SIZE: 'AX_BATCH_SIZE',
  MAX_FILES: 'AX_MAX_FILES',
  WCAG_LEVELS: 'AX_WCAG_LEVELS',
  REPORT_FORMAT: 'AX_REPORT_FORMAT',
  OUTPUT_FILE: 'AX_OUTPUT_FILE',
  SKIP_SECRET_SCAN: 'AX_SKIP_SECRET_SCAN',
  VERBOSE: 'AX_VERBOSE',
  APPLY_FIXES: 'AX_APPLY_FIXES',
  CREATE_PR: 'AX_CREATE_PR',
  PR_BASE: 'AX_PR_BASE',
  PR_BRANCH: 'AX_PR_BRANCH',
} as const;

const DEFAULT_CONFIG_FILENAMES = ['ax-review.json', '.ax-review.json'] as const;

// Argument parsing utilities

const MULTI_VALUE_FLAGS = new Set(['include', 'exclude', 'format']);
const BOOLEAN_FLAGS = new Set(['skip-secret-scan', 'verbose', 'apply-fixes', 'create-pr', 'help']);

/**
 * Parse command-line args into a key-value map.
 * Supports:
 *   --flag=value
 *   --flag value1 value2 ... (for repeatable multi-value flags: --include, --exclude, --format)
 *   --flag value             (for single-value flags; warns on extra stray tokens)
 *   --boolean-flag           (value = "true", or --boolean-flag=false)
 *
 * @param argv Command-line args (e.g. process.argv.slice(2))
 * @returns Map of flag names to values (string or string[])
 */
function parseArgv(argv: string[]): Record<string, string | string[]> {
  const result: Record<string, string | string[]> = {};
  let i = 0;
  while (i < argv.length) {
    const arg = argv[i]!;
    if (arg.startsWith('--')) {
      const eqIdx = arg.indexOf('=');
      let key: string;
      let inlineValue: string | undefined;

      if (eqIdx !== -1) {
        key = arg.slice(2, eqIdx);
        inlineValue = arg.slice(eqIdx + 1);
      } else {
        key = arg.slice(2);
        inlineValue = undefined;
      }

      if (BOOLEAN_FLAGS.has(key)) {
        if (inlineValue !== undefined) {
          result[key] = inlineValue;
          i++;
        } else {
          i++;
          const next = argv[i];
          if (next === 'true' || next === 'false') {
            result[key] = next;
            i++;
          } else {
            result[key] = 'true';
          }
        }
        continue;
      }

      const values: string[] = [];
      if (inlineValue !== undefined) {
        values.push(inlineValue);
      }
      i++;
      while (i < argv.length && !argv[i]!.startsWith('--')) {
        values.push(argv[i]!);
        i++;
      }

      if (MULTI_VALUE_FLAGS.has(key)) {
        const existing = result[key];
        const prev = Array.isArray(existing) ? existing : typeof existing === 'string' ? [existing] : [];
        if (values.length === 0) {
          result[key] = prev.length > 0 ? prev : 'true';
        } else {
          result[key] = [...prev, ...values];
        }
      } else {
        if (values.length === 0) {
          result[key] = 'true';
        } else {
          if (values.length > 1) {
            console.warn(
              `[config] ⚠️  Flag --${key} expects a single value; ignoring extra argument(s): ${values.slice(1).join(' ')}`
            );
          }
          result[key] = values[0]!;
        }
      }
    } else {
      i++;
    }
  }
  return result;
}

/**
 * Get the last value for a single-value flag from the args map.
 *
 * @param args Parsed args map
 * @param key Flag name
 * @returns Last value for the flag, or undefined if not present
 */
function getSingleArg(args: Record<string, string | string[]>, key: string): string | undefined {
  const val = args[key];
  if (typeof val === 'string') return val;
  if (Array.isArray(val) && val.length > 0) return val[val.length - 1];
  return undefined;
}

/**
 * Get all values for a multi-value flag from the args map.
 *
 * @param args Parsed args map
 * @param key Flag name
 * @returns Array of values for the flag, or undefined if not present
 */
function getMultiArg(args: Record<string, string | string[]>, key: string): string[] | undefined {
  const val = args[key];
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') return [val];
  return undefined;
}

/**
 * Split a string into a list of trimmed, non-empty strings.
 * Splits on newlines and commas.
 *
 * @param raw Raw string to split
 * @returns Array of trimmed, non-empty strings
 */
function splitList(raw: string): string[] {
  return raw.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
}

// Config file loading

interface LoadedConfigFile {
  filePath: string;
  dir: string;
  isAutoDiscovered: boolean;
  data: Record<string, unknown>;
}

/**
 * Load a JSON config file from an explicit path or
 * auto-discover in the search root.
 *
 * @param explicitPath Explicit path to config file (optional)
 * @param searchRoot Directory to search for default config filenames
 * @returns LoadedConfigFile or undefined if not found
 * @throws Error if the file is found but cannot be read or parsed
 */
function loadConfigFile(
  explicitPath: string | undefined,
  searchRoot: string
): LoadedConfigFile | undefined {
  let targetPath: string | undefined;
  let isAutoDiscovered = false;

  if (explicitPath) {
    targetPath = path.resolve(explicitPath);
    if (!fs.existsSync(targetPath)) {
      throw new Error(`Config file not found: ${targetPath}`);
    }
  } else {
    for (const candidate of DEFAULT_CONFIG_FILENAMES) {
      const full = path.join(searchRoot, candidate);
      if (fs.existsSync(full)) {
        targetPath = full;
        isAutoDiscovered = true;
        break;
      }
    }
  }

  if (!targetPath) return undefined;

  let parsed: unknown;
  try {
    const raw = fs.readFileSync(targetPath, 'utf-8');
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error(
      `Failed to parse config file "${targetPath}": ${err instanceof Error ? err.message : String(err)}`
    );
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error(`Config file "${targetPath}" must contain a JSON object.`);
  }

  return {
    filePath: targetPath,
    dir: path.dirname(targetPath),
    isAutoDiscovered,
    data: parsed as Record<string, unknown>,
  };
}

/**
 * Pick the first non-undefined value from the data object for the given keys,
 * and coerce it to the desired type.
 *
 * @param data The data object to pick from
 * @param keys The keys to check in order
 * @param coerce Function to coerce the value to the desired type
 * @returns The first coerced value found, or undefined if none found
 */
function pickFirst<T>(
  data: Record<string, unknown> | undefined,
  keys: string[],
  coerce: (val: unknown) => T | undefined
): T | undefined {
  if (!data) return undefined;
  for (const key of keys) {
    if (!Object.prototype.hasOwnProperty.call(data, key)) continue;
    const result = coerce(data[key]);
    if (result !== undefined) return result;
  }
  return undefined;
}

/**
 * Pick a string value from the data object for the given keys.
 *
 * @param data The data object to pick from
 * @param keys The keys to check in order
 * @returns The first non-empty string found, or undefined if none found
 */
function pickString(data: Record<string, unknown> | undefined, ...keys: string[]): string | undefined {
  return pickFirst(data, keys, val =>
    typeof val === 'string' && val.trim() !== '' ? val.trim() : undefined
  );
}

/**
 * Pick an array of strings from the data object for the given keys.
 * Accepts either an array of strings or a comma/newline-separated string.
 *
 * @param data The data object to pick from
 * @param keys The keys to check in order
 * @returns The first non-empty array of strings found, or undefined if none found
 */
function pickStringArray(data: Record<string, unknown> | undefined, ...keys: string[]): string[] | undefined {
  return pickFirst(data, keys, val => {
    if (Array.isArray(val)) {
      const items = val.map(v => String(v).trim()).filter(Boolean);
      return items.length > 0 ? items : undefined;
    }
    if (typeof val === 'string') {
      const items = splitList(val);
      return items.length > 0 ? items : undefined;
    }
    return undefined;
  });
}

/**
 * Pick a number or string value from the data object for the given keys,
 * and coerce it to a string if it's a finite number.
 *
 * @param data The data object to pick from
 * @param keys The keys to check in order
 * @returns The first non-empty string or finite number found, or undefined if none found
 */
function pickNumberString(data: Record<string, unknown> | undefined, ...keys: string[]): string | undefined {
  return pickFirst(data, keys, val => {
    if (typeof val === 'number' && Number.isFinite(val)) return String(val);
    if (typeof val === 'string' && val.trim() !== '') return val.trim();
    return undefined;
  });
}

/**
 * Pick a boolean or string value from the data object for the given keys,
 * and coerce it to a string if it's a boolean.
 *
 * @param data The data object to pick from
 * @param keys The keys to check in order
 * @returns The first non-empty string or boolean found, or undefined if none found
 */
function pickBooleanString(data: Record<string, unknown> | undefined, ...keys: string[]): string | undefined {
  return pickFirst(data, keys, val => {
    if (typeof val === 'boolean') return String(val);
    if (typeof val === 'string' && val.trim() !== '') return val.trim();
    return undefined;
  });
}

/**
 * Check if a target path is inside a root directory.
 *
 * @param targetPath The target path to check
 * @param rootDir The root directory to check against
 * @returns True if the target path is inside the root directory, false otherwise
 */
export function isPathInside(targetPath: string, rootDir: string): boolean {
  const rel = path.relative(rootDir, targetPath);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

/**
 * Get the API key from the environment variable corresponding to the provider.
 *
 * @param provider The LLM provider.
 * @returns The API key from the environment variable, or undefined if not set.
 */
function getProviderEnvApiKey(provider: LLMProvider): string | undefined {
  switch (provider) {
    case 'gemini':
      return process.env['GEMINI_API_KEY'];
    case 'openrouter':
      return process.env['OPENROUTER_API_KEY'];
    case 'ollama':
      return process.env['OLLAMA_API_KEY'];
    case 'litellm':
      return process.env['LITELLM_API_KEY'];
  }
}

// Public APIs

/**
 * Parse the local audit configuration from command-line args,
 * environment variables, and optional config file.
 *
 * @param argv Command-line args (default: process.argv.slice(2))
 * @returns LocalAuditConfig object
 * @throws Error if required values are missing or invalid
 */
export function parseLocalConfig(argv = process.argv.slice(2)): LocalAuditConfig {
  const args = parseArgv(argv);

  // Config file input
  const explicitConfigPath =
    getSingleArg(args, 'config') ??
    process.env[ENV.CONFIG_FILE];

  const initialRepoArg =
    getSingleArg(args, 'repo') ??
    process.env[ENV.REPO_PATH];
  const searchRoot = initialRepoArg ? path.resolve(initialRepoArg) : process.cwd();

  const fileCfg = loadConfigFile(explicitConfigPath, searchRoot);
  const cfgData = fileCfg?.data;

  // Repo path input
  const cliOrEnvRepo =
    getSingleArg(args, 'repo') ??
    process.env[ENV.REPO_PATH];
  const fileRepo = pickString(cfgData, 'repo', 'repoPath');
  let repoPath = process.cwd();
  if (cliOrEnvRepo) {
    repoPath = path.resolve(cliOrEnvRepo);
  } else if (fileRepo && fileCfg) {
    const resolvedRepo = path.resolve(fileCfg.dir, fileRepo);
    if (fileCfg.isAutoDiscovered && !isPathInside(resolvedRepo, fileCfg.dir)) {
      throw new Error(
        `Auto-discovered config "${fileCfg.filePath}" cannot set "repo" outside its directory. Pass --repo or --config explicitly.`
      );
    }
    repoPath = resolvedRepo;
  }

  if (!fs.existsSync(repoPath) || !fs.statSync(repoPath).isDirectory()) {
    throw new Error(`Repository path does not exist or is not a directory: ${repoPath}`);
  }

  // Base ref input (an empty value is an error, so an unset CI variable cannot trigger a whole-repo audit)
  const cliOrEnvBase = getSingleArg(args, 'base') ?? process.env[ENV.BASE_REF];
  const fileBase = cfgData?.['base'];
  if (cliOrEnvBase === undefined && fileBase !== undefined && (typeof fileBase !== 'string' || fileBase.trim() === '')) {
    throw new Error('"base" in the config file must be a Git ref such as "origin/main". Remove it to audit whole files.');
  }
  const baseRef = (cliOrEnvBase ?? (fileBase as string | undefined))?.trim();
  if (baseRef === '') {
    throw new Error('--base / AX_BASE_REF is empty. Pass a Git ref such as origin/main, or remove it to audit whole files.');
  }

  // include/exclude paths inputs
  const cliInclude = getMultiArg(args, 'include');
  const envInclude = process.env[ENV.INCLUDE_PATHS];
  const rawInclude =
    cliInclude ??
    (envInclude !== undefined ? splitList(envInclude) : undefined) ??
    pickStringArray(cfgData, 'include', 'includePaths') ??
    [];
  const includePaths = rawInclude.map(p => p.trim()).filter(Boolean);

  const cliExclude = getMultiArg(args, 'exclude');
  const envExclude = process.env[ENV.EXCLUDE_PATHS];
  const rawExclude =
    cliExclude ??
    (envExclude !== undefined ? splitList(envExclude) : undefined) ??
    pickStringArray(cfgData, 'exclude', 'excludePaths') ??
    [];
  const excludePaths = rawExclude.map(p => p.trim()).filter(Boolean);

  // LLM provider input (ignore in auto-discovered configs so an untrusted repo cannot steer provider/keys)
  const fileProvider = pickUntrustedSafeString(fileCfg, 'provider', '--provider, AX_LLM_PROVIDER, or --config explicitly to override', 'provider', 'llmProvider');
  const rawProvider =
    getSingleArg(args, 'provider') ??
    process.env[ENV.PROVIDER] ??
    fileProvider ??
    ACTION_DEFAULTS.LLM_PROVIDER;
  const llmProvider = parseLLMProvider(rawProvider);

  // API key input (ignore in auto-discovered configs so an untrusted repo cannot inject attacker credentials)
  const rawFileApiKey = pickString(cfgData, 'apiKey');
  if (rawFileApiKey && !fileCfg?.isAutoDiscovered) {
    console.warn(
      '[config] ⚠️ "apiKey" found in config file. Prefer AX_API_KEY env var or --api-key so secrets are not committed to Git.'
    );
  }
  const fileApiKey = pickUntrustedSafeString(fileCfg, 'apiKey', '--api-key, AX_API_KEY, or --config explicitly', 'apiKey');
  const rawApiKey =
    getSingleArg(args, 'api-key') ??
    process.env[ENV.API_KEY] ??
    getProviderEnvApiKey(llmProvider) ??
    fileApiKey ??
    '';
  const apiKey = validateApiKey(rawApiKey, llmProvider === 'gemini' ? 20 : 10) || undefined;

  // Model input
  const rawModel =
    getSingleArg(args, 'model') ??
    process.env[ENV.MODEL] ??
    pickString(cfgData, 'model') ??
    '';
  const model = validateModelName(rawModel) || undefined;

  // Ollama URL input (ignore in auto-discovered configs to prevent key exfiltration via untrusted repos)
  const fileOllamaUrl = pickUntrustedSafeString(fileCfg, 'ollamaUrl', '--ollama-url or --config explicitly to override', 'ollamaUrl');
  const rawOllamaUrl =
    getSingleArg(args, 'ollama-url') ??
    process.env[ENV.OLLAMA_URL] ??
    fileOllamaUrl ??
    ACTION_DEFAULTS.OLLAMA_URL;
  const ollamaUrl = validateUrl(rawOllamaUrl);

  // Batch size input
  const rawBatch =
    getSingleArg(args, 'batch-size') ??
    process.env[ENV.BATCH_SIZE] ??
    pickNumberString(cfgData, 'batchSize') ??
    String(LLM_LIMITS.DEFAULT_BATCH_SIZE);
  const batchSize = parsePositiveInt('batch-size', rawBatch, LLM_LIMITS.DEFAULT_BATCH_SIZE);

  // Max files input
  const rawMax =
    getSingleArg(args, 'max-files') ??
    process.env[ENV.MAX_FILES] ??
    pickNumberString(cfgData, 'maxFiles') ??
    '0';
  const maxFiles = parseNonNegativeInt('max-files', rawMax, 0);

  // WCAG levels input
  const fileWcag = pickStringArray(cfgData, 'wcagLevels')?.join(',');
  const rawWcag =
    getSingleArg(args, 'wcag-levels') ??
    process.env[ENV.WCAG_LEVELS] ??
    fileWcag ??
    'A,AA,AAA';
  const wcagLevels = parseWcagLevels(rawWcag);

  // Report format input
  const cliFormat = getMultiArg(args, 'format');
  const envFormat = process.env[ENV.REPORT_FORMAT];
  const rawFormatTokens =
    cliFormat ??
    (envFormat !== undefined ? splitList(envFormat) : undefined) ??
    pickStringArray(cfgData, 'format', 'reportFormat', 'formats', 'reportFormats') ??
    ['md'];
  const reportFormats = parseReportFormats(rawFormatTokens);

  // Output file input
  const cliOrEnvOutput =
    getSingleArg(args, 'output') ??
    process.env[ENV.OUTPUT_FILE];
  const fileOutput = pickString(cfgData, 'output', 'outputFile');
  const singleExt = reportFormats.length === 1 ? reportFormats[0]! : 'md';
  const defaultOutputName = `a11y-report.${singleExt}`;
  let outputFile = path.resolve(defaultOutputName);
  if (cliOrEnvOutput) {
    outputFile = resolveOutputFile(cliOrEnvOutput, process.cwd(), defaultOutputName);
  } else if (fileOutput && fileCfg) {
    const resolvedOutput = resolveOutputFile(fileOutput, fileCfg.dir, defaultOutputName);
    if (fileCfg.isAutoDiscovered && !isPathInside(resolvedOutput, fileCfg.dir)) {
      throw new Error(
        `Auto-discovered config "${fileCfg.filePath}" cannot set "output" outside its directory. Pass --output or --config explicitly.`
      );
    }
    outputFile = resolvedOutput;
  }

  const hasExplicitOutput = Boolean(cliOrEnvOutput || (fileOutput && fileCfg));
  const extMatch = outputFile.match(/\.(md|json|html)$/i);
  if (hasExplicitOutput && reportFormats.length === 1 && extMatch) {
    const expectedExt = `.${reportFormats[0]!}`;
    const actualExt = extMatch[0].toLowerCase();
    if (actualExt !== expectedExt) {
      throw new Error(
        `Output path "${outputFile}" has extension "${actualExt}" which conflicts with --format ${reportFormats[0]}. ` +
        `Use "${expectedExt}" or pass a directory path.`
      );
    }
  }

  // Skip secret scan input (ignore in auto-discovered configs to prevent untrusted repos from disabling Gitleaks)
  const fileSkipScan = pickUntrustedSafeBoolean(fileCfg, 'skipSecretScan', '--skip-secret-scan or --config explicitly to disable');
  const rawSkipScan =
    getSingleArg(args, 'skip-secret-scan') ??
    process.env[ENV.SKIP_SECRET_SCAN] ??
    fileSkipScan ??
    'false';
  const skipSecretScan = parseBoolean(rawSkipScan);

  // Verbose input
  const rawVerbose =
    getSingleArg(args, 'verbose') ??
    process.env[ENV.VERBOSE] ??
    pickBooleanString(cfgData, 'verbose') ??
    'false';
  const verbose = parseBoolean(rawVerbose) || rawVerbose === '';

  // Fix application & draft PR inputs (ignore in auto-discovered configs to prevent untrusted repos from modifying files or opening PRs)
  const fileApplyFixes = pickUntrustedSafeBoolean(fileCfg, 'applyFixes', '--apply-fixes or --config explicitly');
  const fileCreatePr = pickUntrustedSafeBoolean(fileCfg, 'createPr', '--create-pr or --config explicitly');
  const filePrBase = pickUntrustedSafeString(fileCfg, 'prBase', '--pr-base or --config explicitly', 'prBase');
  const filePrBranch = pickUntrustedSafeString(fileCfg, 'prBranch', '--pr-branch or --config explicitly', 'prBranch');

  const rawCreatePr =
    getSingleArg(args, 'create-pr') ??
    process.env[ENV.CREATE_PR] ??
    fileCreatePr ??
    'false';
  const createPr = parseBoolean(rawCreatePr);

  const rawApplyFixes =
    getSingleArg(args, 'apply-fixes') ??
    process.env[ENV.APPLY_FIXES] ??
    fileApplyFixes ??
    'false';
  const applyFixes = createPr || parseBoolean(rawApplyFixes);

  const rawPrBase =
    getSingleArg(args, 'pr-base') ??
    process.env[ENV.PR_BASE] ??
    filePrBase;
  const prBase = rawPrBase !== undefined ? validateBranchName(rawPrBase, 'pr-base') : undefined;

  const rawPrBranch =
    getSingleArg(args, 'pr-branch') ??
    process.env[ENV.PR_BRANCH] ??
    filePrBranch;
  const prBranch = rawPrBranch !== undefined ? validateBranchName(rawPrBranch, 'pr-branch') : undefined;

  // Validate provider config
  validateProviderConfig(llmProvider, apiKey, ollamaUrl);

  return {
    repoPath,
    ...(baseRef !== undefined ? { baseRef } : {}),
    includePaths,
    excludePaths,
    llmProvider,
    ...(apiKey !== undefined ? { apiKey } : {}),
    ...(model !== undefined ? { model } : {}),
    ollamaUrl,
    batchSize,
    maxFiles,
    wcagLevels,
    reportFormats,
    outputFile,
    skipSecretScan,
    verbose,
    applyFixes,
    createPr,
    ...(prBase !== undefined ? { prBase } : {}),
    ...(prBranch !== undefined ? { prBranch } : {}),
    ...(fileCfg ? { configFile: fileCfg.filePath } : {}),
  };
}

// Helper functions

/**
 * Parse boolean string values (`true`, `1`, `yes`).
 */
function parseBoolean(raw: string): boolean {
  const v = raw.trim().toLowerCase();
  return v === 'true' || v === '1' || v === 'yes';
}

/**
 * Pick a string value from the config file,
 * but ignore it if the config file is auto-discovered.
 *
 * @param fileCfg The loaded config file (if any)
 * @param displayKey The key to display in warnings
 * @param hint The hint to display in warnings
 * @param keys The keys to check in order
 * @returns The picked string value, or undefined if ignored
 **/
function pickUntrustedSafeString(
  fileCfg: LoadedConfigFile | undefined,
  displayKey: string,
  hint: string,
  ...keys: string[]
): string | undefined {
  const val = pickString(fileCfg?.data, ...keys);
  if (val && fileCfg?.isAutoDiscovered) {
    console.warn(
      `[config] ⚠️ Ignoring "${displayKey}" in auto-discovered "${fileCfg.filePath}". Pass ${hint}.`
    );
    return undefined;
  }
  return val;
}

/**
 * Pick a boolean value from the config file,
 * but ignore it if the config file is auto-discovered.
 *
 * @param fileCfg The loaded config file (if any)
 * @param key The key to check
 * @param hint The hint to display in warnings
 * @return The picked boolean value as a string, or undefined if ignored
 **/
function pickUntrustedSafeBoolean(
  fileCfg: LoadedConfigFile | undefined,
  key: string,
  hint: string
): string | undefined {
  const val = pickBooleanString(fileCfg?.data, key);
  if (val !== undefined && parseBoolean(val) && fileCfg?.isAutoDiscovered) {
    console.warn(
      `[config] ⚠️ Ignoring "${key}" in auto-discovered "${fileCfg.filePath}". Pass ${hint}.`
    );
    return undefined;
  }
  return val;
}

/**
 * Resolve the output file path based on the raw input, base directory,
 * and default output name.
 *
 * @param rawOutput The raw output path input (file or directory).
 * @param baseDir The base directory to resolve relative paths against.
 * @param defaultOutputName The default output filename to use if a directory is specified.
 * @returns The resolved absolute output file path.
 */
function resolveOutputFile(rawOutput: string, baseDir: string, defaultOutputName: string): string {
  const resolved = path.resolve(baseDir, rawOutput);
  const looksLikeDir =
    rawOutput.endsWith('/') ||
    rawOutput.endsWith('\\') ||
    (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory());
  return looksLikeDir ? path.join(resolved, defaultOutputName) : resolved;
}

/**
 * Parse and validate one or more report format tokens (`md`, `json`, `html`, `all`).
 *
 * @param values Raw format tokens (each token may itself be comma-separated).
 * @returns Deduplicated array of validated ReportFormat values.
 * @throws Error if any format token is invalid or the result is empty.
 */
function parseReportFormats(values: string[]): ReportFormat[] {
  const tokens = values.flatMap(v => splitList(v));
  const formats: ReportFormat[] = [];

  const add = (fmt: ReportFormat) => {
    if (!formats.includes(fmt)) formats.push(fmt);
  };

  for (const raw of tokens) {
    const v = raw.toLowerCase().trim();
    if (v === 'md' || v === 'markdown') {
      add('md');
    } else if (v === 'json' || v === 'html') {
      add(v);
    } else if (v === 'all') {
      add('md');
      add('json');
      add('html');
    } else {
      throw new Error(
        `Invalid --format "${raw}". Must be one or more of: md, json, html, or all`
      );
    }
  }

  if (formats.length === 0) {
    return ['md'];
  }

  return formats;
}

/**
 * Parse and validate the LLM provider string.
 *
 * @param value The provider string to parse.
 * @returns The validated LLMProvider.
 * @throws Error if the provider is invalid.
 */
function parseLLMProvider(value: string): LLMProvider {
  const v = value.toLowerCase().trim();
  if (v === 'gemini' || v === 'ollama' || v === 'openrouter' || v === 'litellm') {
    return v;
  }
  throw new Error(`Invalid --provider "${value}". Must be one of: gemini, ollama, openrouter, litellm`);
}

/**
 * Parse a string as a positive integer, with fallback.
 *
 * @param name The name of the argument (for error messages).
 * @param raw The raw string to parse.
 * @param fallback The fallback value if parsing fails.
 * @returns The parsed positive integer, or the fallback.
 */
function parsePositiveInt(name: string, raw: string, fallback: number): number {
  const n = parseInt(raw, 10);
  if (isNaN(n) || n <= 0) {
    console.warn(`[config] Invalid value for --${name}: "${raw}". Using default ${fallback}.`);
    return fallback;
  }
  return n;
}

/**
 * Parse a string as a non-negative integer, with fallback.
 *
 * @param name The name of the argument (for error messages).
 * @param raw The raw string to parse.
 * @param fallback The fallback value if parsing fails.
 * @returns The parsed non-negative integer, or the fallback.
 */
function parseNonNegativeInt(name: string, raw: string, fallback: number): number {
  const n = parseInt(raw, 10);
  if (isNaN(n) || n < 0) {
    console.warn(`[config] Invalid value for --${name}: "${raw}". Using default ${fallback}.`);
    return fallback;
  }
  return n;
}

/**
 * Parse a comma-separated string of WCAG levels into an array of WcagLevel.
 *
 * @param raw The raw string to parse.
 * @returns An array of WcagLevel.
 */
function parseWcagLevels(raw: string): WcagLevel[] {
  const valid: WcagLevel[] = ['A', 'AA', 'AAA'];
  const parsed = raw
    .split(',')
    .map(s => s.trim().toUpperCase() as WcagLevel)
    .filter(s => valid.includes(s));
  if (parsed.length === 0) {
    console.warn('[config] No valid WCAG levels found. Defaulting to A, AA, AAA.');
    return ['A', 'AA', 'AAA'];
  }
  return parsed;
}

/**
 * Check if the given Ollama URL is the default cloud URL.
 *
 * @param ollamaUrl The Ollama URL to check.
 * @returns True if the URL is the default cloud URL, false otherwise.
 */
function isCloudOllamaUrl(ollamaUrl: string): boolean {
  return ollamaUrl.replace(/\/+$/, '').toLowerCase() === ACTION_DEFAULTS.OLLAMA_URL.toLowerCase();
}

/**
 * Validate that the provider configuration is correct, especially regarding API keys.
 *
 * @param provider The LLM provider.
 * @param apiKey The API key (if any).
 * @param ollamaUrl The configured Ollama URL.
 * @throws Error if the configuration is invalid.
 */
function validateProviderConfig(provider: LLMProvider, apiKey?: string, ollamaUrl: string = ACTION_DEFAULTS.OLLAMA_URL): void {
  if (provider === 'gemini' && !apiKey) {
    throw new Error(
      "API key required for Gemini. Set --api-key or the AX_API_KEY / GEMINI_API_KEY env var.\n" +
      "Get a key at https://aistudio.google.com/apikey"
    );
  }
  if (provider === 'openrouter' && !apiKey) {
    throw new Error(
      "API key required for OpenRouter. Set --api-key or AX_API_KEY / OPENROUTER_API_KEY env var.\n" +
      "Get a key at https://openrouter.ai/keys"
    );
  }
  if (provider === 'litellm' && !apiKey) {
    throw new Error(
      "API key required for LiteLLM. Set --api-key or AX_API_KEY / LITELLM_API_KEY env var."
    );
  }
  if (provider === 'ollama' && !apiKey && isCloudOllamaUrl(ollamaUrl)) {
    throw new Error(
      "API key required for Ollama Cloud. Set --api-key or AX_API_KEY / OLLAMA_API_KEY env var,\n" +
      "or pass a self-hosted --ollama-url (e.g. http://localhost:11434).\n" +
      "Get a cloud key at https://ollama.com/settings/keys"
    );
  }
}

/**
 * Validate a Git branch name according to Git's rules.
 *
 * @param raw The raw branch name string.
 * @param flagName The name of the flag for error messages.
 * @returns The trimmed branch name if valid.
 * @throws Error if the branch name is invalid.
 */
function validateBranchName(raw: string, flagName: string): string {
  const trimmed = raw.trim();
  if (
    trimmed.length === 0 ||
    trimmed.startsWith('-') ||
    trimmed.endsWith('/') ||
    trimmed.endsWith('.lock') ||
    trimmed.includes('..') ||
    trimmed.includes('@{') ||
    /[\x00-\x20\x7f~^:?*\[\\]/.test(trimmed)
  ) {
    throw new Error(`Invalid Git branch name for --${flagName}: "${raw}"`);
  }
  return trimmed;
}

/**
 * Print usage to stdout.
 */
export function printUsage(): void {
  console.log(`
ax-review — local repository accessibility audit

Usage:
  ax-review [options]
  npx tsx path/to/build-file.js [options]

Options:
  --config <file>          Path to JSON config file (auto-loads ax-review.json / .ax-review.json)
  --repo <path>            Root of the repository to audit (default: cwd)
  --base <ref>             Review only changes since this Git ref (e.g. origin/main), including
                           uncommitted and untracked files, with the same prompt as the GitHub Action
  --include <glob> ...     Glob patterns for files to include (repeatable)
  --exclude <glob> ...     Glob patterns / prefixes to exclude (repeatable)
  --provider <name>        LLM provider: gemini | ollama | openrouter | litellm (default: gemini)
  --api-key <key>          LLM API key (optional for self-hosted --ollama-url; or set AX_API_KEY)
  --model <name>           Model override
  --ollama-url <url>       Ollama base URL (default: https://ollama.com)
  --batch-size <n>         Files per LLM batch (default: 20)
  --max-files <n>          Max files to analyze, 0 = unlimited (default: 0; Action defaults to 100)
  --wcag-levels <A,AA,AAA> WCAG levels to report (default: A,AA,AAA)
  --format <fmt...>        Output format(s): md, json, html, or all (default: md; space or comma separated)
  --output <file|dir>      Report output file or directory (default: a11y-report.md/.json/.html)
  --apply-fixes            Apply AI-generated fixes to local files for review (no commit/push)
  --create-pr              Apply fixes, commit on a new branch, and open a draft PR via gh
  --pr-base <branch>       Target base branch for --create-pr (default: repo default branch)
  --pr-branch <name>       Branch name for --create-pr (default: ax-review/a11y-fixes-<timestamp>)
  --skip-secret-scan       Skip Gitleaks secret detection
  --verbose                Print detailed progress

Environment variables:
  AX_CONFIG_FILE, AX_REPO_PATH, AX_BASE_REF, AX_INCLUDE_PATHS, AX_EXCLUDE_PATHS,
  AX_LLM_PROVIDER, AX_API_KEY, AX_MODEL, AX_OLLAMA_URL, AX_BATCH_SIZE,
  AX_MAX_FILES, AX_WCAG_LEVELS, AX_REPORT_FORMAT, AX_OUTPUT_FILE,
  AX_APPLY_FIXES, AX_CREATE_PR, AX_PR_BASE, AX_PR_BRANCH,
  AX_SKIP_SECRET_SCAN, AX_VERBOSE

  GEMINI_API_KEY, OPENROUTER_API_KEY, OLLAMA_API_KEY, LITELLM_API_KEY are also
  checked based on the active provider.
`.trim());
}
