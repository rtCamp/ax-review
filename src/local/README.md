# ax-review (Local Repo Audit)

Run a full AI-powered a11y audit on an entire local repository without any GitHub involvement.

## Usage

### Install

```bash
# Install locally in your project (recommended; add -D to save as devDependency)
npm install git+https://github.com/rtCamp/ax-review.git

# Or install globally to make `ax-review` available across all projects
npm install -g git+https://github.com/rtCamp/ax-review.git
```

*(Pin a specific CLI release tag by appending `#cli-v1.1.0` to the Git URL, or run once without installing using `npx --yes git+https://github.com/rtCamp/ax-review.git`.)*

### Run

```bash
# Audit the current directory
npx ax-review --provider litellm --api-key $LITELLM_API_KEY

# Target specific directories, exclude others, and write Markdown, JSON & HTML reports
npx ax-review \
  --include src/ \
  --exclude tests/ vendor/ \
  --format md html \
  --output reports/ \
  --provider litellm \
  --api-key $LITELLM_API_KEY

# Review only your branch's changes before opening a PR
npx ax-review --base origin/main --provider litellm --api-key $LITELLM_API_KEY

# Apply AI-suggested fixes locally so you can review `git diff`
npx ax-review --apply-fixes --provider litellm --api-key $LITELLM_API_KEY

# Apply fixes, commit to a new branch, push, and open a Draft PR via `gh`
npx ax-review --create-pr --provider litellm --api-key $LITELLM_API_KEY

# Show all options
npx ax-review --help
```

*(If installed globally with `npm install -g`, run `ax-review` directly instead of `npx ax-review`.)*

## CLI options

| Flag | Env var | Default | Description |
|------|---------|---------|-------------|
| `--config <file>` | `AX_CONFIG_FILE` | `ax-review.json` / `.ax-review.json` if present | JSON config file path |
| `--repo <path>` | `AX_REPO_PATH` | `cwd` | Root of repository to audit |
| `--base <ref>` | `AX_BASE_REF` | _(whole files)_ | Review only changes since this Git ref (see [Reviewing a branch before a PR](#reviewing-a-branch-before-a-pr)) |
| `--include <glob> ...` | `AX_INCLUDE_PATHS` | _(all web files)_ | Glob patterns or directory prefixes (`src/`) to include (repeatable) |
| `--exclude <glob> ...` | `AX_EXCLUDE_PATHS` | _(none)_ | Glob patterns or directory prefixes (`tests/`) to exclude (repeatable) |
| `--provider <name>` | `AX_LLM_PROVIDER` | `gemini` | `gemini` \| `ollama` \| `openrouter` \| `litellm` |
| `--api-key <key>` | `AX_API_KEY` | — | Optional for self-hosted `--ollama-url`; also checks `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `OLLAMA_API_KEY`, `LITELLM_API_KEY` |
| `--model <name>` | `AX_MODEL` | provider default | Model override |
| `--ollama-url <url>` | `AX_OLLAMA_URL` | `https://ollama.com` | Ollama base URL |
| `--batch-size <n>` | `AX_BATCH_SIZE` | `20` | Files per LLM batch |
| `--max-files <n>` | `AX_MAX_FILES` | `0` (unlimited) | Cap on files analyzed (`0` scans all matching files; note the GitHub Action defaults to `100` — use `--include` or `--max-files` on large repos) |
| `--wcag-levels <A,AA,AAA>` | `AX_WCAG_LEVELS` | `A,AA,AAA` | Filter by WCAG level |
| `--format <fmt...>` | `AX_REPORT_FORMAT` | `md` | One or more formats: `md`, `json`, `html` (space/comma separated), or `all` (`md,json,html`) |
| `--output <file\|dir>` | `AX_OUTPUT_FILE` | `a11y-report.md` (`.json`/`.html`) | Report file or directory path |
| `--apply-fixes` | `AX_APPLY_FIXES` | `false` | Apply AI-generated fixes to local files for review (`git diff`), without committing |
| `--create-pr` | `AX_CREATE_PR` | `false` | Apply fixes, commit on a new branch, push to `origin`, and open a Draft PR via `gh` |
| `--pr-base <branch>` | `AX_PR_BASE` | repo default branch | Target base branch for `--create-pr` |
| `--pr-branch <name>` | `AX_PR_BRANCH` | `ax-review/a11y-fixes-<timestamp>` | Branch name created for `--create-pr` |
| `--skip-secret-scan` | `AX_SKIP_SECRET_SCAN` | `false` | Skip Gitleaks |
| `--verbose` | `AX_VERBOSE` | `false` | Detailed progress |

## Config file (`ax-review.json`)

Instead of passing all flags on every run, create an `ax-review.json` (or `.ax-review.json`) in your project root. It is picked up automatically, or pass `--config path/to/config.json`:

```json
{
  "repo": ".",
  "include": ["src/**/*.tsx", "src/**/*.html"],
  "exclude": ["src/**/*.test.tsx", "src/generated/**"],
  "provider": "litellm",
  "model": "openrouter/google/gemini-3.7-flash",
  "wcagLevels": ["A", "AA"],
  "batchSize": 20,
  "maxFiles": 0,
  "format": ["md", "html"],
  "output": "a11y-report.md",
  "skipSecretScan": false,
  "verbose": false
}
```

Precedence: **CLI flags > Environment variables > Config file > Defaults**.

*(For security, auto-discovered `ax-review.json` / `.ax-review.json` files ignore `provider`, `apiKey`, `ollamaUrl`, `skipSecretScan`, `applyFixes`, `createPr`, `prBase`, and `prBranch` — pass those via CLI flags, environment variables, or an explicit `--config <file>`.)*

## Reviewing a branch before a PR

`--base <ref>` reviews what a PR into `<ref>` would contain, so findings can be fixed before the PR opens:

- **Same review as the Action:** uses the Action's prompt, patch format and file filters. Pass the same `--model`, `--batch-size`, `--max-files`, `--wcag-levels` and `--exclude` values as your workflow. Findings can still vary between runs because the reviewer is an LLM.
- **`--max-files` counts only files that pass the filters:** the Action applies its limit before filtering, so on a large branch the CLI can review files the Action leaves out.
- **Includes unfinished work:** staged, unstaged and untracked files are reviewed. Gitignored files are not. Your Git index is not changed.
- **Compares from the merge base:** commits added to `<ref>` after you branched are ignored. Run `git fetch` first so the ref is current.
- **Nothing to review is a pass:** if no web files changed, it writes an empty report and exits `0`.

The JSON report records the comparison as `base: { ref, mergeBase }`, or `null` for a whole-file audit.

## Applying fixes & Draft PRs

- **Local review (`--apply-fixes`):** Runs a targeted fix pass on files with findings, verifies each edit matches verbatim and uniquely before modifying the file, and leaves all edits uncommitted in your working tree so you can inspect `git diff`.
- **Draft PR (`--create-pr`):** Implies `--apply-fixes`, verifies a clean Git working tree, `origin` remote, and authenticated `gh` CLI (`gh auth login`) up front, creates a new branch (`--pr-branch` or `ax-review/a11y-fixes-<timestamp>`), commits only the modified source files, pushes to `origin`, and opens a **Draft PR** via `gh pr create --draft`.

## Setting `AX_API_KEY`

`AX_API_KEY` is a standard OS/shell environment variable (keep it out of committed config files):

- **Current terminal session:**
  ```bash
  export AX_API_KEY="your-key-here"
  npx ax-review
  ```
- **Persistent across sessions (`~/.zshrc` on macOS or `~/.bashrc` on Linux):**
  ```bash
  echo 'export AX_API_KEY="your-key-here"' >> ~/.zshrc
  source ~/.zshrc
  ```
- **Single command only (not saved to shell history/env):**
  ```bash
  AX_API_KEY="your-key-here" npx ax-review
  ```
- **CI/CD pipelines:** Store it as an encrypted CI secret (e.g. GitHub Actions Secrets) and expose it as `env: AX_API_KEY: ${{ secrets.AX_API_KEY }}`.

*(Provider-specific env vars `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `OLLAMA_API_KEY`, and `LITELLM_API_KEY` are also recognized automatically based on `--provider`.)*

## Report format

- **Markdown (`md`):** collapsible `<details>` blocks per issue, Run Summary, Severity/WCAG tables, and Processing Warnings.
- **JSON (`json`):** structured run metadata, file/batch counts, LLM token `usage`, `summary`, `issues`, and `failedBatches`.
- **HTML (`html`):** self-contained, offline-ready page with summary cards, WCAG breakdown table, and collapsible `<details>` issue cards for direct browser viewing.

Multiple formats can be requested together from the CLI (`--format md html` or `--format md,html` or `--format all`), environment (`AX_REPORT_FORMAT=md,html`), or `ax-review.json` (`"format": ["md", "html"]`).

## Exit codes

| Code | Meaning |
|------|---------|
| `0` | No violations found, or no web files changed since `--base` |
| `1` | Fatal error (bad config, unresolvable `--base`, no analyzable files found, or all batches failed) |
| `2` | Violations found (useful for CI `if` conditions) |

## Key differences from the PR diff audit

These apply to the default whole-file audit. With `--base`, the CLI uses the PR diff input, scope and prompt.

| Aspect | PR diff audit | Local repo audit |
|--------|--------------|-----------------|
| Trigger | GitHub Actions event | Local CLI |
| Input | Git diff patches | Full file content |
| Scope | Changed lines only | Entire codebase |
| LLM prompt | "Regression focus" | "Full audit" |
| Output | GitHub PR comments / Check Runs | Markdown / JSON / HTML file(s) |
| File selection | PR-changed files | FS walk + include/exclude globs |
| Secret scan | ✅ Gitleaks | ✅ Gitleaks (optional) |

---

## Local Development

### Files in `src/local/`

| File | Role |
|------|------|
| [`index.ts`](./index.ts) | Entry point — CLI arg parsing, orchestration, stdout summary |
| [`config.ts`](./config.ts) | Config from CLI args, env vars, and JSON config file (replaces `inputs.ts`) |
| [`file-collector.ts`](./file-collector.ts) | Walks the repo FS, applies include/exclude filters, reads files |
| [`diff-collector.ts`](./diff-collector.ts) | Collects files changed since `--base` as GitHub-style patches |
| [`prompt.ts`](./prompt.ts) | Whole-file audit system prompt + user prompt builder |
| [`orchestrator.ts`](./orchestrator.ts) | Pipeline: secret scan -> batch -> LLM |
| [`fixer.ts`](./fixer.ts) | Generates and safely applies verified search-and-replace fixes locally |
| [`pr.ts`](./pr.ts) | Validates git/`gh` state, commits fixes, pushes branch, opens Draft PR |
| [`reporter.ts`](./reporter.ts) | Writes the Markdown, JSON, and/or HTML report files |
| [`core-shim.ts`](./core-shim.ts) | Patches `@actions/core` -> plain `console.*` for local execution & bundling |

### Architecture

```
npx tsx src/local/index.ts
         │
         ├─ 1. parseLocalConfig()          - CLI args / env vars / config file
         ├─ 2. collectFiles()              - walk FS, filter, read content
         │        ├─ include/exclude globs & directory prefixes
         │        ├─ SKIP_PATTERNS blocklist  (reused)
         │        └─ filterFilesForAnalysis() (reused)
         │
         ├─ 3. createLLMClient()           - reused from llm/index.ts
         │
         ├─ 4. runLocalAudit()
         │        ├─ redactSecrets()       - reused (Gitleaks)
         │        ├─ createBatches()       - reused from utils/batching.ts
         │        └─ llm.analyze() x N     - reused LLMClient interface
         │
         ├─ 5. writeReport()               - Markdown / JSON / HTML file output
         │
         └─ 6. (optional) applyAccessibilityFixes() / createDraftPr()
```

### Running from source (dev repo)

```bash
# Install dependencies
npm install

# Run directly against the current directory
npm run audit -- --provider litellm --api-key $LITELLM_API_KEY

# Run against a specific repo with include/exclude filters
npm run audit -- \
  --repo /path/to/repo \
  --include "src/**/*.tsx" "src/**/*.html" \
  --exclude "src/**/*.test.tsx" "src/generated/**" \
  --provider litellm \
  --api-key $LITELLM_API_KEY \
  --output reports/a11y-$(date +%Y%m%d).md

# Help (via npm script or tsx directly)
npm run audit:help
npx tsx src/local/index.ts --help
```

### Building & testing locally

Whenever you make changes under `src/local/` (or shared modules it imports), typecheck and rebuild the CLI bundle (`dist/cli.js`):

```bash
# 1. Typecheck and test (npm test also rebuilds dist/cli.js)
npm run typecheck
npm test

# 2. Bundle standalone CLI into dist/cli.js
npm run build:cli

# 3. Test the built bundle directly
node dist/cli.js --help
node dist/cli.js --repo tests/ --provider litellm --api-key $LITELLM_API_KEY

# (Optional) Link globally while developing to test `ax-review` in other local directories
npm link
```

Commit `dist/cli.js` alongside your changes so consumers installing from Git receive the updated CLI binary.
