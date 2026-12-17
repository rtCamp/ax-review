# ax-review Technical Specification

**Version:** 1.4.1  
**Runtime:** Node.js 24 (`action.yml`: `using: 'node24'`), Node.js 20+ for local development  
**Entry Point:** `dist/index.js` (compiled from `src/index.ts`)  
**Bundle Size:** ~640KB (esbuild minified)

---

## Table of Contents

1. [System Architecture](#system-architecture)
2. [Execution Pipeline](#execution-pipeline)
3. [Project Structure](#project-structure)
4. [Module Documentation](#module-documentation)
5. [File Interdependencies](#file-interdependencies)
6. [Type System](#type-system)
7. [Hybrid File Detection](#hybrid-file-detection)
8. [Security Implementation](#security-implementation)
9. [LLM Integration](#llm-integration)
10. [GitHub Integration](#github-integration)
11. [Output Modes](#output-modes)
12. [Error Handling](#error-handling)
13. [Configuration Reference](#configuration-reference)
14. [Development & Build](#development--build)
15. [Appendix: File Summary Table](#appendix-file-summary-table)

---

## System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        GitHub Actions Runtime (Node 24)                     │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │                    src/index.ts (Entry Point)                         │  │
│  │                               │                                       │  │
│  │    ┌──────────────────────────┼──────────────────────────┐            │  │
│  │    ▼                          ▼                          ▼            │  │
│  │  parseInputs()        getRepoContext() /          getPRInfo()         │  │
│  │                       getPRNumber()               (draft / skip-a11y  │  │
│  │                                                    / a11y-<N> labels) │  │
│  │                               │                                       │  │
│  │                               ▼                                       │  │
│  │  ┌─────────────────────────────────────────────────────────────────┐  │  │
│  │  │              src/orchestrator.ts (Workflow Logic)               │  │  │
│  │  │                                                                 │  │  │
│  │  │  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────┐  │  │  │
│  │  │  │ Incremental/ │  │ Exclude Paths│  │ Hybrid File Filter    │  │  │  │
│  │  │  │ Full PR Diff │→ │ & Skip Rules │→ │ (utils/file-utils.ts) │  │  │  │
│  │  │  └──────────────┘  └──────────────┘  └───────────────────────┘  │  │  │
│  │  │                                                  │              │  │  │
│  │  │                                                  ▼              │  │  │
│  │  │  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────┐  │  │  │
│  │  │  │  Gitleaks    │→ │ External     │→ │ Batching              │  │  │  │
│  │  │  │  Redaction   │  │ Findings Dir │  │ (utils/batching.ts)   │  │  │  │
│  │  │  └──────────────┘  └──────────────┘  └───────────────────────┘  │  │  │
│  │  │                                                  │              │  │  │
│  │  │                                                  ▼              │  │  │
│  │  │  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────┐  │  │  │
│  │  │  │ prompts/     │→ │ LLM Client   │→ │ LLM Usage &           │  │  │  │
│  │  │  │ a11y-prompt  │  │ (4 Providers)│  │ Element Counter       │  │  │  │
│  │  │  └──────────────┘  └──────────────┘  └───────────────────────┘  │  │  │
│  │  └─────────────────────────────────────────────────────────────────┘  │  │
│  │                               │                                       │  │
│  │                               ▼                                       │  │
│  │  ┌─────────────────────────────────────────────────────────────────┐  │  │
│  │  │  filterByWcagLevels() → postResults() → calculateStats() →      │  │  │
│  │  │  setOutputs() / core.setFailed()                                │  │  │
│  │  └─────────────────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Design Principles

| Principle | Implementation |
|-----------|----------------|
| **Zero Trust** | All inputs validated, URLs checked against private IP ranges, file paths sanitized, diff content escaped |
| **Fail-Safe** | `redactSecrets()` supports `skipOnFailure` so secrets do not pass through if scanning is aborted |
| **Provider Abstraction** | `LLMClient` interface enables hot-swapping across `gemini`, `ollama`, `openrouter`, and `litellm` |
| **Regression-First** | Prompts focus on changes introduced by the PR diff rather than auditing unrelated legacy code |
| **Observability** | Structured logging via `@actions/core` including aggregate token usage (`logLLMUsage()`) |
| **Separation of Concerns** | Entry point (`index.ts`), orchestration (`orchestrator.ts`), output (`output.ts`), and provider clients are decoupled |

---

## Execution Pipeline

### Complete Pipeline (13 Steps)

```
1. ENTRY POINT & INPUT PARSING (src/index.ts + src/inputs.ts)
   ├── core.getInput() for all 13 action.yml inputs
   ├── parseInputs() validates token, provider, API key, URL, model, limits, paths, WCAG levels
   └── getRepoContext() & getPRNumber() extract owner, repo, and PR number

2. PR METADATA & LABEL CONTROLS (src/index.ts + src/github/client.ts + src/utils/batching.ts)
   ├── github.getPRInfo(prNumber) fetches headSha, isDraft, author, title, labels
   ├── If skipDrafts && isDraft → post skip review comment, set zero outputs, return
   ├── If labels.includes('skip-a11y') → post skip review comment, set zero outputs, return
   └── applyPRSizeOverride(config, labels) checks for `a11y-<N>` (capped at 1500 files, auto-tunes batchSize)

3. LLM CLIENT INITIALIZATION (src/llm/index.ts)
   ├── buildLLMConfig() resolves provider-specific config and default model
   └── createLLMClient() instantiates GeminiClient, OllamaClient, OpenRouterClient, or LiteLLMClient

4. INCREMENTAL VS FULL DIFF RESOLUTION (src/orchestrator.ts + src/github/pr.ts)
   ├── github.findSummaryComment(prNumber) searches for `<!-- ax-review-summary -->`
   ├── extractLastSha(body) reads `<!-- ax-last-sha:<sha> -->`
   ├── If lastSha && lastSha !== headSha:
   │   ├── fetchIncrementalFiles(github, lastSha, headSha, maxFiles) via compareCommits()
   │   └── On error (e.g. force-push): warn and fall back to fetchPRFiles()
   └── Else: fetchPRFiles(github, prNumber, maxFiles) (skips removed files and null patches)

5. FILE FILTERING & PATH EXCLUSIONS (src/orchestrator.ts + src/utils/file-utils.ts)
   ├── Filter out files matching shouldSkipFile() (SKIP_PATTERNS blocklist)
   ├── Filter out files matching `exclude-paths` prefixes (`f.filename.startsWith(prefix)`)
   └── filterWebFiles() → filterFilesForAnalysis() (direct markup extensions + content scan for ambiguous extensions)

6. SECRET DETECTION & REDACTION (src/security/gitleaks.ts)
   ├── Check `gitleaks version` availability via execFile()
   ├── Write filtered patches to temporary directory (`fs.mkdtempSync`)
   ├── Execute `gitleaks detect --source=... --report-format=json --no-git --exit-code=0`
   ├── Redact matched secrets with `[REDACTED]`
   └── Clean up temporary directory in `finally`

7. EXTERNAL FINDINGS INGESTION (src/utils/findings.ts)
   ├── If `a11y-findings-dir` is set: loadFindings(config.findingsDir)
   ├── Reads .json, .txt, .md, .html, .xml, .csv, .log files up to 24,000 chars
   └── Passes normalized baseline context into user prompts (reference only)

8. BATCH CREATION (src/utils/batching.ts)
   └── createBatches(redactedFiles, effectiveConfig.batchSize) splits files into sequential batches

9. PROMPT BUILDING (src/prompts/a11y-prompt.ts)
   ├── getSystemPrompt() - WCAG 2.2 AA regression-focused expert instructions
   └── buildUserPrompt() - Prompt injection detection, escaped diffs with [N] line markers, valid lines list, optional findings

10. LLM ANALYSIS & USAGE LOGGING (src/orchestrator.ts + src/llm/)
    ├── Sequential batch loop (failures in one batch are recorded in failedBatches without stopping others)
    ├── BaseLLMClient.executeWithRetry() (Gemini, OpenRouter, LiteLLM) or OllamaClient.analyze()
    ├── recordLLMUsage() accumulates prompt/completion tokens per request
    └── logLLMUsage() prints total token usage summary

11. COMPLETENESS VERIFICATION (src/utils/element-counter.ts)
    ├── countElementsInFiles() counts <img>, <input>, <button>, <a>, <svg>, onClick, role, <label>, aria-label on '+' lines
    └── verifyCompleteness() logs heuristic gap warnings if elements significantly outnumber reported issues

12. WCAG FILTERING & OUTPUT POSTING (src/index.ts + src/output.ts + src/utils/formatting.ts)
    ├── filterByWcagLevels(result.issues, wcagLevels) filters issues to configured levels (default: A, AA, AAA)
    ├── If outputMode === 'comments':
    │   ├── Create or update summary issue comment (`formatFirstRunSummary` or `formatDeltaSummary`)
    │   └── Post PR review with inline comments (`side: 'RIGHT'`, `line` verified via `extractAddedLines`)
    └── If outputMode === 'checks':
        └── Create Check Run ("Accessibility Review") with summary and up to 50 annotations

13. OUTPUTS & FAILURE HANDLING (src/index.ts + src/utils/stats.ts)
    ├── calculateStats(filteredIssues) computes total, violations (CRITICAL+SERIOUS+MODERATE), goodPractices (MINOR)
    ├── setOutputs() sets `issues-found`, `violations`, `good-practices`
    └── core.setFailed() if (failOnIssues && stats.violations > 0) or if all batches failed
```

---

## Project Structure

```
ax-review/
├── action.yml                    # GitHub Action metadata, inputs, outputs, Node 24 runner
├── bunfig.toml                   # Bun configuration
├── package.json                  # Dependencies and npm scripts
├── tsconfig.json                 # Strict TypeScript configuration
├── CONTRIBUTING.md               # Contribution and PR guidelines
├── README.md                     # User-facing documentation
├── TECHNICAL_SPEC.md             # This technical specification
├── dist/
│   └── index.js                  # Compiled esbuild bundle (~640KB)
├── examples/                     # Ready-to-use GitHub Actions workflows
│   ├── a11y-review.yml           # Combined PR code review + manual URL audit
│   ├── a11y-code-review.yml      # Standalone PR code review
│   ├── a11y-url-audit.yml        # Standalone Playwright + Axe + Lighthouse + Pa11y URL audit
│   └── variations/               # Provider and setup variations (hybrid, ollama, gemini, monorepo, etc.)
└── src/
    ├── index.ts                  # Action entry point
    ├── orchestrator.ts           # Core analysis workflow
    ├── inputs.ts                 # Input parsing, validation, and output setting
    ├── output.ts                 # GitHub Check Run and PR review posting
    ├── types.ts                  # Core TypeScript types and interfaces
    ├── constants.ts              # Limits, defaults, and PR size override tiers
    ├── github/
    │   ├── client.ts             # Octokit GitHub API wrapper
    │   ├── pr.ts                 # PR file fetching, incremental diff, and filtering
    │   └── checks.ts             # Legacy Check Run helper (superseded by output.ts)
    ├── llm/
    │   ├── index.ts              # Provider factory and default model resolution
    │   ├── types.ts              # LLMClient interface, provider configs, JSON schema & validator
    │   ├── base.ts               # BaseLLMClient (retry, AbortController timeout, JSON parsing)
    │   ├── retry.ts              # Shared HTTP/network retry predicates
    │   ├── gemini.ts             # Google Gemini client (@google/generative-ai)
    │   ├── ollama.ts             # Ollama Cloud / self-hosted client (ollama SDK)
    │   ├── openrouter.ts         # OpenRouter REST client (fetch)
    │   └── litellm.ts            # LiteLLM proxy REST client (fetch)
    ├── prompts/
    │   └── a11y-prompt.ts        # WCAG 2.2 system/user prompt builder & injection defense
    ├── security/
    │   └── gitleaks.ts           # Gitleaks secret scanning and diff redaction
    └── utils/
        ├── batching.ts           # Batch splitting, token estimation, a11y-<N> override
        ├── context.ts            # GitHub Actions repo & PR number resolution
        ├── diff.ts               # Unified diff formatting and added-line extraction
        ├── element-counter.ts    # Heuristic completeness verification
        ├── error-messages.ts     # Legacy Gemini/Ollama error enhancement helper
        ├── file-utils.ts         # Hybrid file detection & SKIP_PATTERNS
        ├── findings.ts           # External a11y findings directory loader
        ├── formatting.ts         # Markdown formatting for reviews, summaries, and checks
        ├── llm-usage.ts          # Aggregate LLM token usage tracking
        ├── stats.ts              # Issue severity statistics
        └── validation.ts         # SSRF, API key, and model name validation
```

---

## Module Documentation

### `src/index.ts` — Entry Point

**Purpose:** Action lifecycle entry point that parses inputs, applies PR-level controls, invokes orchestration, posts filtered results, and sets action outputs/exit status.

**Key Responsibilities:**
1. Parse and validate inputs via `parseInputs()`.
2. Resolve `owner`, `repo`, and `prNumber` (`getRepoContext()`, `getPRNumber()`).
3. Fetch `PRInfo` via `github.getPRInfo(prNumber)`.
4. Handle early skips:
   - Draft PRs when `config.skipDrafts && prInfo.isDraft`: creates a review comment (`<!-- ax-review -->`) and sets outputs to `0`.
   - PRs carrying the `skip-a11y` label: creates a review comment (`<!-- ax-review -->`) explaining the skip and sets outputs to `0`.
5. Apply `applyPRSizeOverride(config, prInfo.labels)` for `a11y-<N>` labels.
6. Build LLM config (`buildLLMConfig`) and instantiate `LLMClient` (`createLLMClient`).
7. Run `analyzeFiles(context)`.
8. Filter issues by `effectiveConfig.wcagLevels` (`filterByWcagLevels`) and pass results to `postResults(...)`.
9. Calculate statistics on `filteredIssues` (`calculateStats(filteredIssues)`) and call `setOutputs()`.
10. Call `core.setFailed()` if `effectiveConfig.failOnIssues && stats.violations > 0`, or if `result.failedBatches.length > 0 && result.successfulBatches === 0`.

---

### `src/orchestrator.ts` — Workflow Orchestration

**Purpose:** Coordinates the diff acquisition, filtering, security redaction, external findings loading, batching, LLM execution, usage logging, and completeness verification.

**Key Interfaces:**

```typescript
export interface AnalysisResult {
  issues: A11yIssue[];
  failedBatches: FailedBatch[];
  totalBatches: number;
  successfulBatches: number;
  verificationGaps?: string[];
  baseSha: string | null;
  existingComment: { id: number; body: string } | null;
}

export interface FailedBatch {
  batchIndex: number;
  files: string[];
  error: string;
}

export interface AnalysisContext {
  github: GitHubClient;
  llm: LLMClient;
  config: ActionConfig;
  owner: string;
  repo: string;
  prNumber: number;
  headSha: string;
}
```

**Incremental Analysis Logic:**
1. Calls `github.findSummaryComment(prNumber)` looking for `<!-- ax-review-summary -->`.
2. Calls `extractLastSha(existingComment.body)` looking for `<!-- ax-last-sha:([a-f0-9]+) -->`.
3. If `lastSha && lastSha !== headSha`, fetches only the delta between `lastSha` and `headSha` via `fetchIncrementalFiles()`. If `compareCommits` fails (for example after a force-push), logs a warning and falls back to `fetchPRFiles()`.
4. If no prior SHA exists or `lastSha === headSha`, fetches the complete PR diff via `fetchPRFiles()`.

**Batch Processing Strategy:**
- Sequential processing (`for` loop over `batches`) to avoid provider rate limits.
- Each batch builds its prompt via `buildUserPrompt(owner, repo, prNumber, batch, externalFindings)`.
- Individual batch failures are caught, logged as warnings, and stored in `failedBatches` without aborting subsequent batches.

---

### `src/inputs.ts` — Input Parsing & Validation

**Purpose:** Reads `action.yml` inputs using `@actions/core`, validates security constraints, and builds `ActionConfig`.

**Parsed Inputs:**
- `github-token` (required, non-empty)
- `llm-provider` (`gemini` | `ollama` | `openrouter` | `litellm`, default `gemini`)
- `output-mode` (`checks` | `comments`, default `checks`)
- `fail-on-issues` (boolean, default `true`)
- `max-files` (non-negative integer, default `100`)
- `batch-size` (non-negative integer, default `20`)
- `skip-drafts` (boolean, default `true`)
- `a11y-findings-dir` (optional path string)
- `exclude-paths` (newline-separated path prefixes via `parseExcludePaths()`)
- `wcag-levels` (comma-separated `A`, `AA`, `AAA`, case-insensitive; falls back to `['A', 'AA', 'AAA']` with a warning if no valid values are parsed)
- `api-key` (validated via `validateApiKey`, minimum length `20` for `gemini`, `10` for `ollama`/`openrouter`/`litellm`; required at runtime by `validateProviderConfig()`)
- `ollama-url` (validated via `validateUrl`, default `https://ollama.com`)
- `model` (validated via `validateModelName`)

**Outputs Helper:**
- `setOutputs({ issuesFound, violations, goodPractices })` writes `issues-found`, `violations`, and `good-practices`.

---

### `src/types.ts` — Core Type Definitions

**Purpose:** Pure TypeScript types and interfaces shared across modules.

```typescript
export type WcagLevel = 'A' | 'AA' | 'AAA';
export type Severity = 'CRITICAL' | 'SERIOUS' | 'MODERATE' | 'MINOR';
export type Confidence = 'high' | 'medium' | 'low';
export type FileStatus = 'added' | 'modified' | 'removed' | 'renamed';
export type LLMProvider = 'gemini' | 'ollama' | 'openrouter' | 'litellm';
export type OutputMode = 'comments' | 'checks';
```

**Core Structures:**
- `A11yIssue`: `file`, `line` (`number | null`), `wcag_criterion`, `wcag_level`, `severity`, `confidence`, `title`, `description`, `impact`, `suggestion`.
- `FilePatch`: `filename`, `patch`, `status`, `additions`, `deletions`.
- `PRInfo`: `number`, `title`, `body`, `headSha`, `baseRef`, `headRef`, `isDraft`, `author`, `owner`, `repo`, `labels`.
- `ActionConfig`: includes `findingsDir?: string | undefined`, `excludePaths: string[]`, and `wcagLevels: WcagLevel[]` in addition to provider/GitHub options.
- `ReviewComment`: `{ path, position, body }` (Note: `GitHubClient.createReview` currently posts line-based comments `{ path, line, side: 'RIGHT', body }`).
- `CheckAnnotation`, `SecretFinding`, `FailedBatch`, `BatchProcessingResult`, `IssueStats`.

---

### `src/constants.ts` — Centralized Configuration

```typescript
export const GITHUB_LIMITS = {
  PER_PAGE: 100,
  MAX_ANNOTATIONS: 50,
  MAX_REVIEW_COMMENTS: 50,
  DEFAULT_MAX_FILES: 100,
} as const;

export const LLM_LIMITS = {
  DEFAULT_BATCH_SIZE: 20,
  DEFAULT_TIMEOUT_MS: 600000, // 10 minutes
  MAX_RETRIES: 3,
  BASE_DELAY_MS: 1000,
  TEMPERATURE: 0.1,
} as const;

export const ACTION_DEFAULTS = {
  LLM_PROVIDER: 'gemini',
  OUTPUT_MODE: 'checks',
  OLLAMA_URL: 'https://ollama.com',
} as const;

export const PR_SIZE_OVERRIDE = {
  LABEL_PATTERN: /^a11y-(\d+)$/,
  MAX_FILES_CAP: 1500,
  BATCH_SIZE_LG: 20,  // maxFiles <= 100
  BATCH_SIZE_XL: 25,  // maxFiles <= 500
  BATCH_SIZE_XXL: 50, // maxFiles > 500
} as const;
```

---

### `src/llm/` — LLM Client Layer

#### `src/llm/types.ts`
Defines `AnalysisResult`, `LLMClient`, `GeminiConfig`, `OllamaConfig`, `OpenRouterConfig`, `LiteLLMConfig`, `LLMError`, `A11Y_RESPONSE_SCHEMA`, and `validateAnalysisResult()`.

#### `src/llm/base.ts`
`BaseLLMClient` provides shared infrastructure for `GeminiClient`, `OpenRouterClient`, and `LiteLLMClient`:
- `executeWithRetry(request, extractContent, isRetryable, providerName)`: runs up to `LLM_LIMITS.MAX_RETRIES` (3) attempts with `AbortController` timeout (`LLM_LIMITS.DEFAULT_TIMEOUT_MS = 600000` ms) and exponential backoff (`1000ms * 2^attempt`: 1s, 2s).
- `parseJsonResponse(text)`: parses JSON and runs `validateAnalysisResult()`. Parse and schema errors are marked `isRetryable = false`.
- `normalizeError(error, timeout)`: converts `AbortError` into a retryable timeout `LLMError`.

#### `src/llm/retry.ts`
Shared retry predicates used by `OpenRouterClient` and `LiteLLMClient`:
- `isRetryableStatus(status)`: `true` for `429` and `500..599`.
- `isRetryableError(error)`: checks `LLMError.isRetryable` or matches `429`, `rate`, `quota`, `timeout`, `econnrefused`, `etimedout`, `network`, `fetch failed`, `AbortError`.

#### `src/llm/gemini.ts`
- Extends `BaseLLMClient`. Uses `@google/generative-ai`.
- `DEFAULT_MODEL` fallback inside `GeminiClient` is `'gemini-3-flash-preview'` (when invoked via `buildLLMConfig()`, `getDefaultModel('gemini')` supplies `'gemini-3.7-flash'`).
- Sets `temperature: 0.1`, `responseMimeType: 'application/json'`, `systemInstruction`, and sets `HarmBlockThreshold.BLOCK_NONE` across all 4 harm categories so code containing sensitive words is not falsely blocked.
- Records token counts via `recordLLMUsage()`.
- Retries on rate/quota/429 errors and appends troubleshooting guidance in `enhanceErrorMessage()`.

#### `src/llm/ollama.ts`
- Implements `LLMClient` directly (does **not** extend `BaseLLMClient`). Uses the official `ollama` SDK with `Authorization: Bearer ${apiKey}` and `baseUrl` defaulting to `https://ollama.com`.
- `DEFAULT_MODEL = 'minimax-m2.7:cloud'`, `CONTEXT_WINDOW = 32768`.
- Calls `this.ollama.chat()` with `format: 'json'`, `temperature: 0.1`, `num_ctx: 32768`.
- Records `prompt_eval_count` and `eval_count` via `recordLLMUsage()`.
- Strips markdown code fences and falls back to brace-matching JSON extraction in `parseResponse()`, normalizing raw fields in `validateResult()`.

#### `src/llm/openrouter.ts`
- Extends `BaseLLMClient`. Uses native `fetch` against `https://openrouter.ai/api/v1/chat/completions`.
- `DEFAULT_MODEL = 'google/gemini-3.7-flash'`.
- Sends `HTTP-Referer` and `X-Title` headers derived from `GITHUB_SERVER_URL` and `GITHUB_REPOSITORY`.
- Sends `response_format: { type: 'json_object' }` and `provider: { allow_fallbacks: true }`.
- Records `prompt_tokens` and `completion_tokens` via `recordLLMUsage()`.

#### `src/llm/litellm.ts`
- Extends `BaseLLMClient`. Uses native `fetch` against `https://litellm.rstuff.in/v1/chat/completions`.
- `DEFAULT_MODEL = 'openrouter/google/gemini-3.7-flash'`.
- Sends `Authorization: Bearer ${apiKey}` and `response_format: { type: 'json_object' }`.
- Records `prompt_tokens` and `completion_tokens` via `recordLLMUsage()`.

#### `src/llm/index.ts`
- `createLLMClient(provider, config)`: exhaustive switch instantiating the appropriate client.
- `getDefaultModel(provider)`: returns:
  - `gemini` → `'gemini-3.7-flash'`
  - `ollama` → `'minimax-m2.7:cloud'`
  - `openrouter` → `'google/gemini-3.7-flash'`
  - `litellm` → `'openrouter/google/gemini-3.7-flash'`
- `buildLLMConfig(provider, apiKey, model, ollamaUrl)`: builds typed provider config and throws `LLMError` if `apiKey` is missing for `ollama`, `openrouter`, or `litellm` (`gemini` key validation also runs in `parseInputs()`).

---

### `src/github/` — GitHub API Layer

#### `src/github/client.ts`
Wraps `@actions/github`'s `getOctokit(token)`:
- `getPRInfo(prNumber)`: fetches PR metadata and extracts label names.
- `getPRFiles(prNumber)`: paginates `pulls.listFiles` (`per_page: 100`), skips `status === 'removed'` and files without `patch`, and validates `file.status` against `VALID_FILE_STATUSES`.
- `compareCommits(base, head)`: calls `repos.compareCommitsWithBasehead` (`${base}...${head}`), skips removed files and null patches, and returns `FilePatch[]`.
- `createReview(prNumber, headSha, comments, body)`: posts PR review (`event: 'COMMENT'`) with `{ path, line, side: 'RIGHT', body }` comments sliced to `GITHUB_LIMITS.MAX_REVIEW_COMMENTS` (50).
- `findSummaryComment(prNumber)`: lists up to 100 issue comments and returns the first containing `<!-- ax-review-summary -->`.
- `createIssueComment(prNumber, body)` / `updateIssueComment(commentId, body)`: manages the persistent summary dashboard comment.
- `createCheckRun(headSha, violations, goodPractices, summary, annotations)`: creates a completed Check Run named `'Accessibility Review'` with conclusion `'failure'` if `violations > 0` else `'success'`, slicing annotations to `GITHUB_LIMITS.MAX_ANNOTATIONS` (50).

#### `src/github/pr.ts`
- `fetchPRFiles(client, prNumber, maxFiles)`: fetches PR files and slices to `maxFiles` when `maxFiles > 0`.
- `fetchIncrementalFiles(client, baseSha, headSha, maxFiles)`: fetches delta files via `client.compareCommits()` and slices to `maxFiles` when `maxFiles > 0`.
- `shouldSkipFile(file)`: delegates to `utils/file-utils.ts`.
- `filterWebFiles(files)`: delegates to `filterFilesForAnalysis()` in `utils/file-utils.ts`.

#### `src/github/checks.ts`
Legacy Check Run helper module (`createCheckRun`). Currently unused by `src/output.ts`, which implements `postCheckRun()` and `buildAnnotations()` directly.

---

### `src/prompts/a11y-prompt.ts` — Prompt Engineering

**Purpose:** Constructs regression-focused WCAG 2.2 AA prompts with prompt-injection defenses and strict diff-line anchoring.

**`getSystemPrompt()` Highlights:**
- **PR Diff Scope (Regression over Audit):** Flags issues only when introduced or affected by the PR diff; excludes unchanged context lines and sitewide pre-existing issues.
- **WordPress / Gutenberg Core Block Rule:** Avoids suggesting removals of functional core block attributes (`isLink`, `linkDestination`, `rel`); recommends non-destructive wrappers or `aria-hidden="true"` / `tabindex="-1"` on decorative duplicates.
- **Severity & Confidence Separation:** Reports `wcag_level` independently from `severity` (`CRITICAL`, `SERIOUS`, `MODERATE`, `MINOR`) and assigns `confidence` (`high`, `medium`, `low`).
- **Color & Contrast Rule:** Avoids false positives on CSS custom properties / theme tokens / utility classes unless resolved colors appear directly in the diff.
- **Complex Pattern Detection:** Checks multi-component and per-function patterns for Tabs (`role="tablist"`, `role="tab"`, `role="tabpanel"`), Disclosure/Accordion (`aria-expanded`, `aria-controls`, matching `id`), Modal Dialog (`role="dialog"` / `<dialog>`, accessible name), and Live Regions (`aria-live`, `aria-atomic`).
- **Inline Suggestion Rules:** Requires character-perfect leading indentation matching the diff line after stripping `+`, single-attribute line targeting for multi-line elements, and full-line / multi-line replacements without markdown fences.

**`buildUserPrompt(owner, repo, prNumber, files, findings?)`:**
1. Runs `detectPromptInjection()` across patch content and logs warnings on suspicious patterns.
2. Sanitizes `owner`, `repo`, and each `file.filename` (`sanitizeFilename()` removes `..`, control chars, and non-whitelisted chars).
3. Includes optional `Pre-existing Accessibility Findings` context block when `findings` is provided from `a11y-findings-dir`, explicitly instructing the LLM not to reuse external file line numbers or duplicate findings.
4. Formats each file via `formatFilePatch()` with `[N]` line markers (calculated from `@@ +start` hunk headers) and `escapePromptContent()`, skipping deleted `-` lines.
5. Appends a `Valid Reportable Lines` list per file so the LLM only targets lines present in the diff.

Also exports `sanitizePromptContent()` and `WCAG_CRITERIA` (`1.1.1`, `1.3.1`, `1.4.3`, `1.4.11`, `2.1.1`, `2.4.4`, `2.4.7`, `3.3.2`, `4.1.2`).

---

### `src/security/gitleaks.ts` — Secret Detection

**Purpose:** Prevents leaking credentials to LLM providers by scanning filtered diffs before prompt construction.

- Checks `gitleaks version` via `execFile`. If not installed, logs a warning and returns `{ files, secretsFound: 0, skipped: false }`.
- Writes all patches to a temp directory (`fs.mkdtempSync(path.join(process.cwd(), 'gitleaks-scan-'))`).
- Runs `gitleaks detect --source=<file> --report-format=json --report-path=<report> --no-git --exit-code=0` using `execFile` (no shell interpolation, `maxBuffer: 10MB`).
- Redacts any matched `finding.Secret` in matching `finding.File` patches with `[REDACTED]`.
- Supports `skipOnFailure` (default `false` when called from `orchestrator.ts` via `redactSecrets(webFiles)`).
- Removes the temporary directory in `finally`.

---

### `src/output.ts` — Result Posting

**Purpose:** Filters issues by `wcagLevels` and posts results in either `comments` or `checks` mode.

- `isViolation(issue)`: returns `true` for `CRITICAL`, `SERIOUS`, and `MODERATE` (`MINOR` is treated as good practice/suggestion).
- **Comments Mode (`postReview`):**
  1. Finds existing summary comment (`<!-- ax-review-summary -->`) or reuses `existingComment` from `orchestrator.ts`.
  2. Creates or updates the summary comment in place with `formatFirstRunSummary()` (first run or full diff) or `formatDeltaSummary()` (incremental commit range `baseSha -> headSha`), embedding `<!-- ax-violations:N -->` and `<!-- ax-last-sha:SHA -->`.
  3. Filters `violations`, fetches PR files (`github.getPRFiles`), verifies each issue's `line` is an added line via `extractAddedLines(patch)`, formats with `formatIssueComment()`, caps at `50` comments, and posts a review with `{ path, line, side: 'RIGHT', body }` and an empty review body.
- **Checks Mode (`postCheckRun`):**
  1. Counts `violations` (`CRITICAL | SERIOUS | MODERATE`) and `goodPractices` (`MINOR`).
  2. Builds up to 50 annotations (`CRITICAL`/`SERIOUS` → `'failure'`, `MODERATE` → `'warning'`, `MINOR` → `'notice'`).
  3. Calls `github.createCheckRun(headSha, violations, goodPractices, summary, annotations)`.

---

### `src/utils/` — Utility Modules

| Module | Purpose & Key Exports |
|--------|-----------------------|
| `batching.ts` | `createBatches()`, `estimateTokens()` (`chars / 4`), `applyPRSizeOverride()` (parses `a11y-<N>` labels, clamps to `1500`, sets `batchSize` to `20`/`25`/`50`) |
| `context.ts` | `getRepoContext()`, `getPRNumber()` (supports `pull_request` and `issue_comment` on PRs) |
| `diff.ts` | `formatDiff()`, `formatAllDiffs()`, `extractAddedLines()`, `isAddedLineNumber()`, `countLines()` |
| `element-counter.ts` | `countElementsInDiff()`, `countElementsInFiles()`, `countReportedIssues()`, `verifyCompleteness()` (checks ratio of `<img>`, `<input>`, `onClick` on `+` lines vs reported issues) |
| `error-messages.ts` | Legacy `enhanceLLMError()` helper (typed for `gemini` \| `ollama`; provider clients handle their own error enhancement) |
| `file-utils.ts` | Hybrid file filtering (`DIRECT_MARKUP_EXTENSIONS`, `AMBIGUOUS_EXTENSIONS`, `SKIP_PATTERNS`, `MARKUP_CONTENT_PATTERNS`, `filterFilesForAnalysis()`) |
| `findings.ts` | `loadFindings()` — reads `.json`, `.txt`, `.md`, `.html`, `.xml`, `.csv`, `.log` from `a11y-findings-dir` up to `24,000` chars |
| `formatting.ts` | `formatIssueComment()`, `formatFirstRunSummary()`, `formatDeltaSummary()`, `formatCheckSummary()`, `formatWcagBreakdownTable()`, `formatIssuesByLevel()`, `filterByWcagLevels()`, `extractLastSha()`, `escapeHtml()` |
| `llm-usage.ts` | `recordLLMUsage()`, `logLLMUsage()`, `resetLLMUsage()` — tracks and logs cumulative prompt and completion tokens |
| `stats.ts` | `calculateStats()` — aggregates `total`, `critical`, `serious`, `moderate`, `minor`, `violations` (`CRITICAL`+`SERIOUS`+`MODERATE`), `goodPractices` (`MINOR`) |
| `validation.ts` | `validateUrl()` (SSRF protection, `MAX_LENGTHS.url = 2048`), `isPrivateIpAddress()`, `validateApiKey()` (`MAX_LENGTHS.apiKey = 500`), `validateModelName()` (`MAX_LENGTHS.model = 100`, regex `/^[a-zA-Z0-9._:/-]+$/`) |

---

## File Interdependencies

### Dependency Graph

```
src/index.ts
├── src/inputs.ts
│   ├── src/types.ts
│   ├── src/constants.ts
│   └── src/utils/validation.ts
├── src/utils/context.ts
│   └── @actions/github
├── src/utils/batching.ts
│   └── src/constants.ts
├── src/utils/stats.ts
├── src/utils/formatting.ts
├── src/github/client.ts
│   ├── src/types.ts
│   ├── src/constants.ts
│   └── @actions/github
├── src/llm/index.ts
│   ├── src/llm/types.ts
│   ├── src/llm/gemini.ts   ──▶ src/llm/base.ts, src/utils/llm-usage.ts, @google/generative-ai
│   ├── src/llm/ollama.ts   ──▶ src/llm/types.ts, src/utils/llm-usage.ts, ollama
│   ├── src/llm/openrouter.ts ─▶ src/llm/base.ts, src/llm/retry.ts, src/utils/llm-usage.ts
│   └── src/llm/litellm.ts  ──▶ src/llm/base.ts, src/llm/retry.ts, src/utils/llm-usage.ts
├── src/orchestrator.ts
│   ├── src/github/pr.ts
│   │   ├── src/github/client.ts
│   │   └── src/utils/file-utils.ts
│   ├── src/security/gitleaks.ts
│   ├── src/utils/findings.ts
│   ├── src/utils/batching.ts
│   ├── src/prompts/a11y-prompt.ts
│   ├── src/utils/llm-usage.ts
│   ├── src/utils/element-counter.ts
│   └── src/utils/formatting.ts
└── src/output.ts
    ├── src/github/client.ts
    ├── src/utils/formatting.ts
    ├── src/utils/diff.ts
    └── src/constants.ts
```

---

## Type System

### Constrained Union Types (`src/types.ts`)

```typescript
export type LLMProvider = 'gemini' | 'ollama' | 'openrouter' | 'litellm';
export type OutputMode = 'comments' | 'checks';
export type WcagLevel = 'A' | 'AA' | 'AAA';
export type Severity = 'CRITICAL' | 'SERIOUS' | 'MODERATE' | 'MINOR';
export type Confidence = 'high' | 'medium' | 'low';
export type FileStatus = 'added' | 'modified' | 'removed' | 'renamed';
```

### Runtime Validation

- `src/llm/types.ts`: `validateAnalysisResult(data)` verifies that `issues` is an array, `summary` is a string, and every item satisfies `isValidIssue()` (including `wcag_level`, `severity`, `confidence`, and `line === null || typeof line === 'number'`).
- `src/github/client.ts`: `validateFileStatus(status)` validates GitHub's `file.status` against `VALID_FILE_STATUSES`.
- `src/inputs.ts`: `parseLLMProvider()`, `parseOutputMode()`, `parseNumberInput()`, and `parseWcagLevels()` enforce valid values at startup.

---

## Hybrid File Detection

Implemented in `src/utils/file-utils.ts` and invoked via `filterWebFiles()` in `src/github/pr.ts`:

### Tier 0: Blocklist (`SKIP_PATTERNS`)
Files matching `shouldSkipFile()` are always excluded before extension/content checks:
- Empty/null patches
- Dependencies & locks: `node_modules/`, `package.json`, `package-lock.json`, `yarn.lock`
- Minified/generated/build outputs: `*.min.(js|css)`, `*.d.ts`, `*.snap`, `__snapshots__/`, `*.generated.*`, `__generated__/`, `dist/`, `build/`, `.next/`, `*.map`, `coverage/`
- Vector/XML assets: `*.svg`, `*.svgz`, `*.xml`, `*.xsl`, `*.xslt`
- Tests: `__tests__/`, `*.test.*`, `*.spec.*`, `test.*`, `spec.*`
- Configs & CI/CD: `.env*`, `tsconfig*`, `*.config.(js|ts|json|mjs|cjs)`, `config.(js|ts|json)`, `babel.config.*`, `webpack.config.*`, `vite.config.*`, `rollup.config.*`, `jest.config.*`, `vitest.config.*`, `eslint*`, `prettier*`, `playwright.config.*`, `cypress.config.*`, `.github`, `.gitlab-ci.yml`, `.travis.yml`, `Jenkinsfile`, `docs/config/`
- Non-UI directories: `migrations?/`, `types/`, `@types/`, `api/`, `server/`, `backend/`

### Tier 1: Direct Markup Extensions (`DIRECT_MARKUP_EXTENSIONS`)
Always analyzed when not blocked by `SKIP_PATTERNS` or `exclude-paths`:
- HTML: `html`, `htm`, `xhtml`
- React / Components: `jsx`, `tsx`, `vue`, `svelte`, `astro`
- Templates: `erb`, `ejs`, `hbs`, `mustache`, `pug`, `php`, `blade.php`, `cshtml`, `vbhtml`, `jsp`, `jspx`, `twig`, `liquid`
- Styles: `css`, `scss`, `sass`, `less`, `styl`
- Docs with markup: `md`, `mdx`

### Tier 2: Ambiguous & Unknown Extensions (Content Scan)
For `AMBIGUOUS_EXTENSIONS` (`js`, `ts`, `mjs`, `cjs`, `py`, `rb`, `java`) and any unknown extension, `containsMarkupPatterns()` inspects **added (`+`) lines** only against `MARKUP_CONTENT_PATTERNS`:
- JSX components (`<[A-Z][a-zA-Z]*[\s>]`) and HTML tags (`<[a-z][a-z0-9]*[\s>\/>]`)
- React patterns (`className`, `jsx`, `ReactDOM`, `createRoot(`, `render() { return (`)
- Attributes & tagged templates (`class=`, `style=`, ``html`...` ``)
- Framework directives (`@Component(`, `template:`, `v-if`/`v-for`/`v-bind`/`v-on`, `ng-if`/`ng-for`/`ng-bind`/`ng-click`, `svelte:head`/`svelte:window`)
- Server template tags (`{{ }}`, `{% %}`, `<? ?>`, `<% %>`, `@php`, `@if(`)

---

## Security Implementation

### Defense in Depth

| Layer | Mechanism | Module |
|-------|-----------|--------|
| **URL / SSRF Protection** | Allows `http:`/`https:` only, max 2048 chars, blocks private IPv4/IPv6 ranges (`10.x`, `172.16-31.x`, `192.168.x`, `169.254.x`, `fc`/`fd`/`fe80::`), allows `localhost`/`127.0.0.1`/`::1`/`0.0.0.0` | `src/utils/validation.ts` |
| **API Key Validation** | Max 500 chars, no control chars (`0x00-0x1F`, `0x7F`), min length 20 (Gemini) or 10 (Ollama/OpenRouter/LiteLLM) | `src/utils/validation.ts`, `src/inputs.ts` |
| **Model Name Validation** | Max 100 chars, allowlist regex `/^[a-zA-Z0-9._:/-]+$/` (supports provider slugs like `google/gemini-3.7-flash`) | `src/utils/validation.ts` |
| **Secret Detection** | Gitleaks via `execFile()` (no shell interpolation), redacts matched secrets to `[REDACTED]` before LLM calls | `src/security/gitleaks.ts` |
| **Prompt Injection Defense** | Escapes backslashes, quotes, newlines, tabs, control chars; sanitizes filenames (`..` stripped); logs warnings for `PROMPT_INJECTION_PATTERNS` | `src/prompts/a11y-prompt.ts` |
| **LLM Output Validation** | Strict JSON parsing + runtime schema validation (`validateAnalysisResult`) | `src/llm/types.ts`, `src/llm/base.ts` |
| **Request Timeouts** | `AbortController` timeout (`600000` ms default) | `src/llm/base.ts` |

---

## LLM Integration

### Request Lifecycle

```
1. getSystemPrompt() + buildUserPrompt() (with optional external findings)
2. BaseLLMClient.executeWithRetry() [Gemini, OpenRouter, LiteLLM]
   OR OllamaClient.analyze() [Ollama]
3. AbortController initialized with timeout (600,000 ms for BaseLLMClient subclasses)
4. Request sent to provider endpoint:
   ├── Gemini:     @google/generative-ai SDK (generativelanguage.googleapis.com)
   ├── Ollama:     ollama SDK → {baseUrl}/api/chat (default: https://ollama.com)
   ├── OpenRouter: POST https://openrouter.ai/api/v1/chat/completions
   └── LiteLLM:    POST https://litellm.rstuff.in/v1/chat/completions
5. recordLLMUsage() accumulates prompt + completion tokens
6. Retry with exponential backoff (1s, 2s; max 3 attempts) on retryable errors
7. Parse JSON response & validate schema
8. Return AnalysisResult or throw LLMError with troubleshooting guidance
```

### Provider Comparison

| Aspect | Gemini | Ollama | OpenRouter | LiteLLM |
|--------|--------|--------|------------|---------|
| **Client Class** | `GeminiClient` (`extends BaseLLMClient`) | `OllamaClient` (standalone) | `OpenRouterClient` (`extends BaseLLMClient`) | `LiteLLMClient` (`extends BaseLLMClient`) |
| **Transport** | `@google/generative-ai` SDK | `ollama` SDK | Native `fetch` (OpenAI-compatible) | Native `fetch` (OpenAI-compatible) |
| **Auth** | API key (min 20 chars) | Bearer token (min 10 chars) | Bearer token (min 10 chars) | Bearer token (min 10 chars) |
| **Default Model (`getDefaultModel`)** | `gemini-3.7-flash` | `minimax-m2.7:cloud` | `google/gemini-3.7-flash` | `openrouter/google/gemini-3.7-flash` |
| **JSON Mode** | `responseMimeType: 'application/json'` | `format: 'json'` | `response_format: { type: 'json_object' }` | `response_format: { type: 'json_object' }` |
| **Retry Handling** | `BaseLLMClient` (rate/limit/429/quota) | None (throws `LLMError` via `handleError`) | `BaseLLMClient` + `retry.ts` (429/5xx/network) | `BaseLLMClient` + `retry.ts` (429/5xx/network) |
| **Extra Options** | `HarmBlockThreshold.BLOCK_NONE` | `num_ctx: 32768`, configurable `ollama-url` | `HTTP-Referer`, `X-Title`, `allow_fallbacks: true` | Routed via `https://litellm.rstuff.in/v1` |

---

## GitHub Integration

### API Calls (`src/github/client.ts`)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `GET /repos/{owner}/{repo}/pulls/{pull_number}` | `getPRInfo()` | PR title, draft state, head SHA, labels |
| `GET /repos/{owner}/{repo}/pulls/{pull_number}/files` | `getPRFiles()` | Paginated PR file diffs (`per_page: 100`) |
| `GET /repos/{owner}/{repo}/compare/{base}...{head}` | `compareCommits()` | Incremental diff between `lastSha` and `headSha` |
| `GET /repos/{owner}/{repo}/issues/{issue_number}/comments` | `findSummaryComment()` | Locate existing `<!-- ax-review-summary -->` comment |
| `POST /repos/{owner}/{repo}/issues/{issue_number}/comments` | `createIssueComment()` | Post initial summary comment |
| `PATCH /repos/{owner}/{repo}/issues/comments/{comment_id}` | `updateIssueComment()` | Update summary comment in place on new commits |
| `POST /repos/{owner}/{repo}/pulls/{pull_number}/reviews` | `createReview()` | Post inline review comments (or skip notice) |
| `POST /repos/{owner}/{repo}/check-runs` | `createCheckRun()` | Post Check Run summary and annotations |

---

## Output Modes

### Comments Mode (`output-mode: comments`)

1. **Summary Dashboard Issue Comment:**
   - Embedded markers: `<!-- ax-review-summary -->`, `<!-- ax-violations:N -->`, `<!-- ax-last-sha:SHA -->`.
   - First run / full diff uses `formatFirstRunSummary()`; subsequent incremental runs use `formatDeltaSummary()`.
   - Displays violation/suggestion counts, WCAG Level Breakdown table, issues grouped by WCAG level (`A` → `AA` → `AAA`) and `Good Practices` (`MINOR`), and failed batch warnings.
2. **Inline PR Review Comments:**
   - Posted only for violations (`CRITICAL`, `SERIOUS`, `MODERATE`).
   - Validates that `issue.line` is non-null and present in `extractAddedLines(patch)` (new `+` lines).
   - Uses GitHub's line-based review comment payload (`{ path, line, side: 'RIGHT', body }`), capped at `GITHUB_LIMITS.MAX_REVIEW_COMMENTS` (`50`).
   - Includes a `suggestion` fenced code block for one-click GitHub suggested changes.

### Checks Mode (`output-mode: checks`, Default)

1. Builds up to `GITHUB_LIMITS.MAX_ANNOTATIONS` (`50`) annotations:
   - `CRITICAL` / `SERIOUS` → `annotation_level: 'failure'`
   - `MODERATE` → `annotation_level: 'warning'`
   - `MINOR` → `annotation_level: 'notice'`
2. Formats summary via `formatCheckSummary()` with severity counts, WCAG level breakdown, issue list, and any failed batch warnings.
3. Calls `github.createCheckRun()`, setting `conclusion` to `'failure'` if `violations > 0` (`CRITICAL`, `SERIOUS`, or `MODERATE`) or `'success'` otherwise.

---

## Error Handling

### Retry & Failure Matrix

- **Retryable Conditions (`BaseLLMClient` + `retry.ts`):** HTTP `429`, `5xx`, rate/quota messages, `AbortError` timeouts, and network errors (`ECONNREFUSED`, `ETIMEDOUT`, `fetch failed`). Retries up to 3 attempts with exponential backoff (`1000ms`, `2000ms`).
- **Non-Retryable Conditions:** Invalid JSON syntax, schema validation failures, invalid API keys (`401`/`403`), missing models (`404`).

| Failure Scenario | Behavior | Exit Status |
|------------------|----------|-------------|
| Input validation / missing API key | Fails immediately in `parseInputs()` | Failed |
| Draft PR (`skip-drafts: true`) or `skip-a11y` label | Posts skip comment, sets outputs to `0` | Success |
| Incremental `compareCommits` error (e.g. force-push) | Logs warning, falls back to full PR diff (`fetchPRFiles`) | Continues |
| Gitleaks binary missing | Logs warning, proceeds without redaction | Continues |
| Individual batch LLM error | Recorded in `failedBatches`, warning logged, other batches continue | Depends on violations & total success |
| All batches fail (`successfulBatches === 0`) | Calls `core.setFailed()` | Failed |
| `fail-on-issues: true` and `violations > 0` | Calls `core.setFailed()` after posting results | Failed |

---

## Configuration Reference

### Action Inputs (`action.yml`)

| Input | Required (`action.yml`) | Default | Validation / Notes |
|-------|-------------------------|---------|--------------------|
| `github-token` | Yes | `${{ github.token }}` | Non-empty string |
| `llm-provider` | Yes | `gemini` | `gemini`, `ollama`, `openrouter`, or `litellm` |
| `api-key` | No* | — | *Required at runtime for all 4 providers; min 20 chars (`gemini`) or 10 chars (others), max 500, no control chars |
| `model` | No | Provider default | Max 100 chars; `/^[a-zA-Z0-9._:/-]+$/` |
| `ollama-url` | No | `https://ollama.com` | `http:`/`https:`, max 2048 chars, non-private IPs (localhost allowed) |
| `output-mode` | No | `checks` | `checks` or `comments` |
| `fail-on-issues` | No | `true` | Boolean (`'true'` \| `'false'`) |
| `max-files` | No | `100` | Non-negative integer (`0` = unlimited) |
| `batch-size` | No | `20` | Non-negative integer |
| `skip-drafts` | No | `true` | Boolean |
| `a11y-findings-dir` | No | — | Optional file or directory path for external baseline reports |
| `exclude-paths` | No | `''` | Newline-separated path prefixes to exclude |
| `wcag-levels` | No | `A,AA,AAA` | Comma-separated `A`, `AA`, `AAA` (case-insensitive) |

### Action Outputs (`action.yml`)

| Output | Description |
|--------|-------------|
| `issues-found` | Total number of filtered issues detected |
| `violations` | Count of `CRITICAL` + `SERIOUS` + `MODERATE` issues (after `wcag-levels` filtering) |
| `good-practices` | Count of `MINOR` issues (after `wcag-levels` filtering) |

---

## Development & Build

### Prerequisites

- Node.js 20+ (GitHub Action runtime uses `node24`)
- npm

### Dependencies (`package.json`)

| Package | Role |
|---------|------|
| `@actions/core` (`^3.0.0`) | Inputs, outputs, logging, `setFailed()` |
| `@actions/github` (`^9.0.0`) | GitHub Actions context and Octokit client |
| `@google/generative-ai` (`^0.24.1`) | Google Gemini SDK |
| `ollama` (`^0.6.3`) | Ollama SDK |

### Commands

```bash
# Install dependencies
npm install

# Type check (strict TypeScript)
npm run typecheck

# Bundle compiled action to dist/index.js
npm run build

# Run locally with tsx
npm run dev
```

*Note:* Always run `npm run typecheck` and `npm run build` (and commit updated `dist/index.js` when `src/` changes) before opening a PR.

### Adding a New LLM Provider

1. Create `src/llm/<provider>.ts` implementing `LLMClient` (extending `BaseLLMClient` for retry, timeout, and JSON validation).
2. Add the provider identifier to `LLMProvider` in `src/types.ts`.
3. Update `parseLLMProvider()`, `validateApiKey()`, and `validateProviderConfig()` in `src/inputs.ts`.
4. Register the provider in `createLLMClient()`, `getDefaultModel()`, and `buildLLMConfig()` in `src/llm/index.ts`.
5. Update `action.yml` and documentation.

---

## Appendix: File Summary Table

| File | Lines | Purpose | Key Exports |
|------|-------|---------|-------------|
| `src/index.ts` | 215 | Entry point | `run()` |
| `src/orchestrator.ts` | 357 | Workflow coordination | `analyzeFiles()`, `AnalysisContext`, `AnalysisResult`, `FailedBatch` |
| `src/inputs.ts` | 204 | Input parsing & outputs | `parseInputs()`, `setOutputs()` |
| `src/output.ts` | 294 | Result posting | `postResults()` |
| `src/types.ts` | 264 | Core type definitions | `A11yIssue`, `ActionConfig`, `FilePatch`, `PRInfo`, `LLMProvider`, `OutputMode` |
| `src/constants.ts` | 80 | Centralized constants | `GITHUB_LIMITS`, `LLM_LIMITS`, `ACTION_DEFAULTS`, `PR_SIZE_OVERRIDE` |
| `src/llm/types.ts` | 230 | LLM interfaces & schema | `LLMClient`, `AnalysisResult`, `LLMError`, `A11Y_RESPONSE_SCHEMA`, `validateAnalysisResult()` |
| `src/llm/base.ts` | 265 | Shared retry/timeout/JSON client | `BaseLLMClient` |
| `src/llm/retry.ts` | 29 | Shared HTTP/network retry helpers | `isRetryableStatus()`, `isRetryableError()` |
| `src/llm/gemini.ts` | 324 | Gemini SDK client | `GeminiClient` |
| `src/llm/ollama.ts` | 262 | Ollama SDK client | `OllamaClient` |
| `src/llm/openrouter.ts` | 257 | OpenRouter fetch client | `OpenRouterClient` |
| `src/llm/litellm.ts` | 252 | LiteLLM proxy fetch client | `LiteLLMClient` |
| `src/llm/index.ts` | 140 | Provider factory & defaults | `createLLMClient()`, `getDefaultModel()`, `buildLLMConfig()` |
| `src/github/client.ts` | 273 | Octokit API wrapper | `GitHubClient` |
| `src/github/pr.ts` | 90 | PR file & delta fetching | `fetchPRFiles()`, `fetchIncrementalFiles()`, `shouldSkipFile()`, `filterWebFiles()` |
| `src/github/checks.ts` | 83 | Legacy Check Run helper | `createCheckRun()` |
| `src/prompts/a11y-prompt.ts` | 664 | Prompt engineering & sanitization | `getSystemPrompt()`, `buildUserPrompt()`, `detectPromptInjection()`, `WCAG_CRITERIA` |
| `src/security/gitleaks.ts` | 194 | Secret scanning & redaction | `redactSecrets()`, `logSecretFindings()` |
| `src/utils/batching.ts` | 87 | Batching & label overrides | `createBatches()`, `estimateTokens()`, `applyPRSizeOverride()` |
| `src/utils/context.ts` | 45 | GitHub context extraction | `getRepoContext()`, `getPRNumber()` |
| `src/utils/diff.ts` | 142 | Diff formatting & added lines | `formatDiff()`, `formatAllDiffs()`, `extractAddedLines()`, `countLines()` |
| `src/utils/element-counter.ts` | 313 | Heuristic completeness check | `countElementsInDiff()`, `countElementsInFiles()`, `verifyCompleteness()` |
| `src/utils/error-messages.ts` | 187 | Legacy Gemini/Ollama error helper | `enhanceLLMError()` |
| `src/utils/file-utils.ts` | 522 | Hybrid file detection | `filterFilesForAnalysis()`, `shouldSkipFile()`, `shouldAnalyzeFile()`, `containsMarkupPatterns()` |
| `src/utils/findings.ts` | 110 | External findings loader | `loadFindings()` |
| `src/utils/formatting.ts` | 590 | Markdown & status formatting | `formatIssueComment()`, `formatFirstRunSummary()`, `formatDeltaSummary()`, `formatCheckSummary()`, `filterByWcagLevels()` |
| `src/utils/llm-usage.ts` | 68 | Aggregate token logging | `recordLLMUsage()`, `logLLMUsage()`, `resetLLMUsage()` |
| `src/utils/stats.ts` | 45 | Issue statistics | `calculateStats()` |
| `src/utils/validation.ts` | 228 | Input & SSRF validation | `validateUrl()`, `isPrivateIpAddress()`, `validateApiKey()`, `validateModelName()` |
| `action.yml` | 95 | GitHub Action definition | Inputs, outputs, `node24` runner |
