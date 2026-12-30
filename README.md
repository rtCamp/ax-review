# ax-review — AI powered accessibility review

[![Version](https://img.shields.io/badge/version-1.4.1-blue.svg)](https://github.com/rtCamp/ax-review)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-24-green.svg)](https://nodejs.org/)

Automated WCAG 2.2 accessibility review for pull requests using LLMs (Gemini, Ollama, OpenRouter, or LiteLLM).

## Table of Contents

- [Why ax-review?](#why-ax-review)
- [Overview](#overview)
  - [URL Audit Mode](#url-audit-mode)
  - [Local Repo Audit (CLI Mode)](#local-repo-audit-cli-mode)
- [Quick Start](#quick-start)
- [Installation](#installation)
  - [Prerequisites](#prerequisites)
  - [Step-by-Step Setup](#step-by-step-setup)
  - [Self-Hosted Ollama Setup](#self-hosted-ollama-setup)
- [Configuration](#configuration)
  - [Inputs](#inputs)
  - [PR-Level Controls](#pr-level-controls)
  - [Default Models](#default-models)
  - [Outputs](#outputs)
- [Usage Examples](#usage-examples)
- [Output Modes](#output-modes)
- [WCAG Criteria](#wcag-criteria)
- [Severity Levels](#severity-levels)
- [Security](#security)
- [Troubleshooting](#troubleshooting)
- [Architecture & Development](#architecture--development)
- [Contributing](#contributing)
- [Important Links](#important-links)
- [License](#license)

## Why ax-review?

- **Catches Accessibility Issues Early** — Reviews PR diffs for WCAG 2.2 regressions before merge
- **Context-Aware Analysis** — Hybrid file detection analyzes React, Vue, Django, WordPress, and more
- **Actionable Feedback** — Provides exact, indentation-matched code fixes, not just problem descriptions
- **Developer-Friendly** — Integrates directly into GitHub PR workflows with incremental updates on new commits
- **Flexible Deployment** — Use Gemini, Ollama Cloud/self-hosted, OpenRouter, or a LiteLLM proxy
- **Security-First** — Built-in secret detection with Gitleaks prevents leaking credentials

## Overview

ax-review is a GitHub Action that:

1. Triggers on pull request events (`opened`, `synchronize`, `reopened`)
2. Fetches PR file diffs (or only new commit diffs since the last analyzed SHA in `comments` mode)
3. Filters for web-relevant files (HTML, CSS, JSX, TSX, Vue, PHP, etc.) and applies `exclude-paths`
4. Detects and redacts secrets using Gitleaks
5. Analyzes changed code with your chosen LLM for WCAG 2.2 compliance
6. Posts results as Check Runs or PR review comments
7. Optionally fails the workflow when violations are found

For the full execution pipeline and internal architecture, see [TECHNICAL_SPEC.md](TECHNICAL_SPEC.md).

### URL Audit Mode

In addition to pull request accessibility reviews, ax-review also supports full rendered-page accessibility auditing through a companion GitHub Actions workflow.

The URL audit workflow uses:

- **Axe-core + Playwright** for browser-rendered WCAG violations
- **Lighthouse** for accessibility scoring and audits
- **Pa11y** for additional WCAG 2.2 AA validation

It supports scanning:

- Direct URLs
- CSV files containing URLs
- `sitemap.xml` files (including nested sitemaps)

The workflow generates:

- Consolidated Markdown and HTML accessibility reports
- Highlighted element screenshots
- GitHub Actions artifacts
- Optional GitHub issue creation for tracking

This complements PR diff analysis by validating the fully rendered deployed experience after deployment.

### Local Repo Audit (CLI Mode)

You can also run the LLM accessibility audit locally against an entire repository (with `--include` / `--exclude` paths, optional `ax-review.json` config, and no GitHub involvement), outputting Markdown, JSON, and/or HTML reports (`--format md html`, `--format json`, `--format all`):

```bash
# Install locally in your project (recommended; add -D to save as devDependency)
npm install git+https://github.com/rtCamp/ax-review.git
npx ax-review --provider litellm --api-key $LITELLM_API_KEY

# Or install globally if you want `ax-review` available across all projects
npm install -g git+https://github.com/rtCamp/ax-review.git
ax-review --provider litellm --api-key $LITELLM_API_KEY

# Or run once without installing
npx --yes git+https://github.com/rtCamp/ax-review.git --provider litellm --api-key $LITELLM_API_KEY
```

Add `--base origin/main` to review only your branch's changes with the Action's prompt, before a PR exists.

*(Pin a specific CLI release tag by appending `#cli-v1.1.0` to the Git URL.)*

See [src/local/README.md](src/local/README.md) for all CLI options, config file setup, environment variables, and development/build instructions.

## Quick Start

### 1. Add Secrets

Add your API key to repository secrets:

- **Gemini**: `GEMINI_API_KEY` (Get from [Google AI Studio](https://aistudio.google.com/app/apikey))
- **Ollama**: `OLLAMA_API_KEY` (Get from [Ollama Cloud Settings](https://ollama.com/settings/keys))
- **OpenRouter**: `OPENROUTER_API_KEY` (Get from [OpenRouter Keys](https://openrouter.ai/keys))
- **LiteLLM**: `LITELLM_API_KEY` (Master key or virtual key configured in your LiteLLM proxy)

### 2. Create Workflow

Create `.github/workflows/a11y-review.yml` for a minimal code review workflow with OpenRouter (check out [Usage Examples](#usage-examples) for the combined Code Review + URL Audit workflow and other variations):

```yaml
name: Accessibility Review

on:
  pull_request:
    types: [opened, synchronize, reopened]

jobs:
  a11y-review:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pull-requests: write
      checks: write

    steps:
      - name: Checkout code
        uses: actions/checkout@v6

      - name: Install Gitleaks
        run: |
          curl -sSfL https://github.com/gitleaks/gitleaks/releases/download/v8.18.4/gitleaks_8.18.4_linux_x64.tar.gz | tar -xz
          sudo mv gitleaks /usr/local/bin/gitleaks
          gitleaks version

      - name: Run Accessibility Review
        uses: rtCamp/ax-review@v1.4.1
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          llm-provider: openrouter
          model: google/gemini-3.7-flash
          api-key: ${{ secrets.OPENROUTER_API_KEY }}
```

### 3. Open a PR

The action automatically runs when you create or update a pull request.

## Installation

### Prerequisites

- GitHub repository with Actions enabled
- API key for your chosen LLM provider

### Step-by-Step Setup

#### 1. Add API Key to Secrets

Navigate to: `Settings` → `Secrets and variables` → `Actions` → `New repository secret`

**For Gemini:**
- Name: `GEMINI_API_KEY`
- Value: Your API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

**For Ollama:**
- Name: `OLLAMA_API_KEY`
- Value: Your API key from [Ollama Cloud Settings](https://ollama.com/settings/keys)

**For OpenRouter:**
- Name: `OPENROUTER_API_KEY`
- Value: Your API key from [OpenRouter Keys](https://openrouter.ai/keys)

**For LiteLLM:**
- Name: `LITELLM_API_KEY`
- Value: Master key or a virtual key from your LiteLLM proxy config

#### 2. Create Workflow File

Create `.github/workflows/a11y-review.yml` with your preferred configuration (see [Usage Examples](#usage-examples)).

#### 3. Grant Permissions

The workflow needs these permissions:

```yaml
permissions:
  contents: read        # Read repository files
  pull-requests: write  # Post PR comments
  checks: write         # Create Check Runs
```

#### 4. Configure Branch Protection (Optional)

To require the review to pass:

1. Go to `Settings` → `Branches` → `Branch protection rules`
2. Add rule for your main branch
3. Enable "Require status checks to pass before merging"
4. Select "Accessibility Review" check

### Self-Hosted Ollama Setup

If you're running your own Ollama server:

```yaml
- name: Run Accessibility Review
  uses: rtCamp/ax-review@v1.4.1
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    llm-provider: ollama
    api-key: ${{ secrets.OLLAMA_API_KEY }}
    ollama-url: ${{ secrets.OLLAMA_SERVER_URL }}
```

## Configuration

### Inputs

| Input | Required | Default | Description |
|-------|----------|---------|-------------|
| `github-token` | Yes | `${{ github.token }}` | GitHub API token for PR operations |
| `llm-provider` | Yes | `gemini` | LLM provider: `gemini`, `ollama`, `openrouter`, or `litellm` |
| `api-key` | Yes* | — | API key for the chosen provider |
| `model` | No | Provider default | Model name (e.g. `gemini-3.7-flash`, `google/gemini-3.7-flash`) |
| `ollama-url` | No | `https://ollama.com` | Ollama Cloud or self-hosted server URL |
| `output-mode` | No | `checks` | Output format: `checks` (recommended) or `comments` |
| `fail-on-issues` | No | `true` | Fail workflow when violations (`CRITICAL`, `SERIOUS`, or `MODERATE`) are found |
| `max-files` | No | `100` | Maximum files to analyze (`0` for unlimited) |
| `batch-size` | No | `20` | Files per LLM request |
| `skip-drafts` | No | `true` | Skip analysis for draft PRs |
| `a11y-findings-dir` | No | — | Optional file or directory path with pre-generated accessibility findings for baseline context |
| `exclude-paths` | No | `''` | Newline-separated path prefixes to skip (e.g. `vendor/`, `public/assets/lib/`) |
| `wcag-levels` | No | `A,AA,AAA` | Comma-separated WCAG levels to report: `A`, `AA`, `AAA`. Use `A,AA` for the standard legal baseline |

\* **Note:** `api-key` is marked optional in `action.yml` metadata, but is required at runtime for all providers (`gemini`, `ollama`, `openrouter`, and `litellm`).

### PR-Level Controls

These are applied per-PR via **GitHub labels** — no workflow change needed.

#### Skip a PR entirely — `skip-a11y`

Add the `skip-a11y` label to a PR to bypass accessibility review for that PR only.
The bot will post a comment explaining the skip and how to re-enable it.

```
Label: skip-a11y
```

To re-enable review, remove the label and push a new commit (or re-run the workflow).

#### Override the file limit for a large PR — `a11y-<N>`

By default `max-files` is `100`. If a specific PR is larger, add a label matching `a11y-<N>` where `N` is the new file limit (capped at **1,500** files). The action automatically tunes `batch-size` based on `N`:

| Label | Max files | Batch size |
|-------|-----------|------------|
| `a11y-100` | 100 (`<= 100`) | 20 |
| `a11y-500` | 500 (`101–500`) | 25 |
| `a11y-1000` | 1,000 (`> 500`, max 1,500) | 50 |

```
Label: a11y-500
```

The override applies only to the labeled PR. Your workflow `max-files` setting is unchanged.

### Default Models

| Provider | Default Model | Recommended Alternatives |
|----------|---------------|-------------------------|
| Gemini | `gemini-3.7-flash` | `gemini-2.5-pro`, `gemini-2.5-flash` |
| Ollama | `minimax-m2.7:cloud` | `kimi-k2.5:cloud`, `glm-5:cloud` |
| OpenRouter | `google/gemini-3.7-flash` | `openai/gpt-4o-mini`, `anthropic/claude-3-haiku`, `google/gemini-2.0-flash-001` |
| LiteLLM | `openrouter/google/gemini-3.7-flash` | Any model slug configured in your proxy (e.g. `openrouter/anthropic/claude-sonnet-4-5`) |

### Outputs

Output counts are computed after applying `wcag-levels` filtering:

| Output | Description |
|--------|-------------|
| `issues-found` | Total number of issues detected |
| `violations` | Count of `CRITICAL` + `SERIOUS` + `MODERATE` issues |
| `good-practices` | Count of `MINOR` issues (recommendations) |

## Usage Examples

The `examples/` directory contains ready-to-use workflow configurations for both PR-based AI review and rendered-page URL auditing.

### Core Examples

| File | Use Case |
|------|----------|
| [`examples/a11y-review.yml`](examples/a11y-review.yml) | Unified workflow combining PR review + URL audit |
| [`examples/a11y-code-review.yml`](examples/a11y-code-review.yml) | Standalone PR-based accessibility review |
| [`examples/a11y-url-audit.yml`](examples/a11y-url-audit.yml) | Standalone rendered-page accessibility URL audit |

### Alternative Variations

| File | Use Case |
|------|----------|
| [`examples/variations/a11y-review-hybrid.yml`](examples/variations/a11y-review-hybrid.yml) | A11y review using pre-collected a11y tool results |
| [`examples/variations/minimal-gemini.yml`](examples/variations/minimal-gemini.yml) | Quick start with Gemini defaults |
| [`examples/variations/minimal-ollama.yml`](examples/variations/minimal-ollama.yml) | Quick start with Ollama Cloud |
| [`examples/variations/production-checks.yml`](examples/variations/production-checks.yml) | Check Runs (recommended for production) |
| [`examples/variations/production-comments.yml`](examples/variations/production-comments.yml) | PR Comments (alternative for direct feedback) |
| [`examples/variations/comprehensive.yml`](examples/variations/comprehensive.yml) | All configuration options documented |
| [`examples/variations/monorepo.yml`](examples/variations/monorepo.yml) | Monorepo setups with multiple apps |
| [`examples/variations/self-hosted-ollama.yml`](examples/variations/self-hosted-ollama.yml) | Self-hosted Ollama server |

### Unified Platform Workflow (Recommended)

This single workflow supports both:

- **Code Review Mode**: Automatically reviews pull requests
- **URL Audit Mode**: Manually audits deployed URLs, CSVs, or `sitemap.xml` files

```yaml
name: Accessibility Review

on:
  pull_request:
    types: [opened, synchronize, reopened]

  workflow_dispatch:
    inputs:
      input-type:
        description: "Input type: urls | csv | sitemap"
        required: true
        default: "urls"
        type: choice
        options:
          - urls
          - csv
          - sitemap

      urls:
        description: "URLs, CSV path, or sitemap URL(s)"
        required: true
        default: "https://example.com"

jobs:
  code-review:
    if: github.event_name == 'pull_request' && github.actor != 'dependabot[bot]'
    runs-on: ubuntu-latest

    permissions:
      contents: read
      pull-requests: write
      checks: write

    steps:
      - uses: actions/checkout@v6

      - name: Install Gitleaks
        run: |
          curl -sSfL https://github.com/gitleaks/gitleaks/releases/download/v8.18.4/gitleaks_8.18.4_linux_x64.tar.gz | tar -xz
          sudo mv gitleaks /usr/local/bin/gitleaks

      - name: Run Accessibility Review
        uses: rtCamp/ax-review@v1.4.1
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          llm-provider: litellm
          model: openrouter/google/gemini-3.7-flash
          api-key: ${{ secrets.LITELLM_API_KEY }}
          output-mode: checks
          fail-on-issues: true

  url-audit:
    if: github.event_name == 'workflow_dispatch'
    runs-on: ubuntu-latest

    permissions:
      contents: read
      issues: write

    steps:
      # URL audit workflow steps
      # See examples/a11y-url-audit.yml
```

### Minimal Setup (Gemini)

```yaml
name: Accessibility Review

on:
  pull_request:
    types: [opened, synchronize, reopened]

jobs:
  a11y-review:
    runs-on: ubuntu-latest

    permissions:
      contents: read
      pull-requests: write
      checks: write

    steps:
      - uses: actions/checkout@v6

      - name: Install Gitleaks
        run: |
          curl -sSfL https://github.com/gitleaks/gitleaks/releases/download/v8.18.4/gitleaks_8.18.4_linux_x64.tar.gz | tar -xz
          sudo mv gitleaks /usr/local/bin/gitleaks

      - uses: rtCamp/ax-review@v1.4.1
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          llm-provider: gemini
          api-key: ${{ secrets.GEMINI_API_KEY }}
```

### Production Setup (Check Runs)

Check Runs provide cleaner UI integration and work with branch protection rules:

```yaml
- uses: rtCamp/ax-review@v1.4.1
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    llm-provider: gemini
    api-key: ${{ secrets.GEMINI_API_KEY }}
    model: gemini-3.7-flash
    output-mode: checks
    fail-on-issues: true
    max-files: 100
    batch-size: 20
```

### Large Repository Setup

For repos with many files per PR:

```yaml
- uses: rtCamp/ax-review@v1.4.1
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    llm-provider: gemini
    api-key: ${{ secrets.GEMINI_API_KEY }}
    max-files: 200      # Higher limit
    batch-size: 30      # Larger batches
```

### Filtering & Scoping

Use `wcag-levels` to restrict which WCAG conformance levels are reported, and `exclude-paths` to skip files that are out of scope:

```yaml
- uses: rtCamp/ax-review@v1.4.1
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    llm-provider: gemini
    api-key: ${{ secrets.GEMINI_API_KEY }}
    # Report only Level A and AA (standard legal baseline).
    # Level AAA findings are suppressed from output.
    wcag-levels: A,AA
    # Skip generated, vendored, and third-party files.
    exclude-paths: |
      vendor/
      wp-content/plugins/third-party/
      public/assets/lib/
      dist/
```

**WCAG level options:**

| Value | Scope |
|-------|-------|
| `A` | Critical blockers only |
| `A,AA` | Standard legal baseline (most common for compliance) |
| `A,AA,AAA` | Full audit including enhanced criteria (default) |

**Exclude paths** are matched as prefixes against each file's path in the PR diff. Any file whose path starts with one of the listed prefixes is skipped entirely.

### Standalone URL Audit Workflow

Use this workflow when you want to audit rendered pages after deployment.

Supports:
- Direct URL input
- CSV files committed to the repository
- `sitemap.xml` crawling (including nested sitemaps)

```yaml
name: Accessibility URL Audit

on:
  workflow_dispatch:
    inputs:
      input-type:
        description: "Input type: urls | csv | sitemap"
        required: true
        default: "urls"
        type: choice
        options:
          - urls
          - csv
          - sitemap

      urls:
        description: "URLs, CSV path, or sitemap URL(s)"
        required: true
        default: "https://example.com"

jobs:
  a11y:
    runs-on: ubuntu-latest

    permissions:
      contents: read
      issues: write

    steps:
      # Axe-core + Playwright
      # Lighthouse
      # Pa11y
      # Markdown and HTML report generation
      # Screenshot artifacts
      # GitHub issue creation
      # See examples/a11y-url-audit.yml
```

### URL Audit Input Examples

| Input Type | Input |
|------------|-------|
| URLs (`urls`) | `https://example.com,https://example.com/about` |
| CSV File (`csv`) | `.github/a11y-urls.csv` (with `url`/`urls` column in case of multi-column file) |
| Sitemap (`sitemap`) | `https://example.com/sitemap.xml` (automatically resolves nested sitemaps) |

## Output Modes

### Check Runs (Recommended)

Creates Check Run annotations visible in the "Checks" tab:

```yaml
output-mode: checks
```

**Advantages:**
- Cleaner PR interface
- Works with branch protection rules
- Grouped by file
- Supports `failure` (`CRITICAL`/`SERIOUS`), `warning` (`MODERATE`), and `notice` (`MINOR`) annotation levels
- Max 50 annotations per run (all issues are still listed in the Check Run summary)

**Best for:** Production repositories, team workflows, branch protection enforcement.

### PR Comments

Posts a persistent summary dashboard comment (updated incrementally on subsequent pushes) plus inline review comments on the "Files Changed" tab:

```yaml
output-mode: comments
```

**Advantages:**
- Direct visibility on changed lines
- Suggested fixes shown inline as copy-pasteable GitHub `suggestion` blocks
- Conversations can be threaded
- Summary comment updates in place on new commits (analyzing only commits since the last reviewed SHA)

**Best for:** Smaller teams, quick iteration, direct code discussion.

## WCAG Criteria

By default (`wcag-levels: A,AA,AAA`), ax-review reports findings across Level A, AA, and AAA; set `wcag-levels: A,AA` for the standard legal baseline. Core criteria emphasized during review include:

### Perceivable (1.x)

| Criterion | Level | What We Check | Learn More |
|-----------|-------|---------------|------------|
| **1.1.1** Non-text Content | A | Missing `alt` on images, ARIA labels on icons | [WCAG 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) |
| **1.3.1** Info and Relationships | A | Semantic HTML, headings, landmarks, lists | [WCAG 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) |
| **1.4.3** Contrast (Minimum) | AA | 4.5:1 for normal text, 3:1 for large text (when colors are explicit in the diff) | [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| **1.4.11** Non-text Contrast | AA | 3:1 contrast for UI components | [WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) |

### Operable (2.x)

| Criterion | Level | What We Check | Learn More |
|-----------|-------|---------------|------------|
| **2.1.1** Keyboard | A | All interactive elements reachable by keyboard | [WCAG 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) |
| **2.4.4** Link Purpose | A | Descriptive link text, `aria-label` on links | [WCAG 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) |
| **2.4.7** Focus Visible | AA | Visible focus indicators, focus styles | [WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) |

### Understandable (3.x)

| Criterion | Level | What We Check | Learn More |
|-----------|-------|---------------|------------|
| **3.3.2** Labels or Instructions | A | Form labels, input descriptions, error messages | [WCAG 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) |

### Robust (4.x)

| Criterion | Level | What We Check | Learn More |
|-----------|-------|---------------|------------|
| **4.1.2** Name, Role, Value | A | ARIA attributes, custom component accessibility | [WCAG 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) |

## Severity Levels

Issues are classified by impact on users:

| Level | Impact | Description | Examples |
|-------|--------|-------------|----------|
| **CRITICAL** | Blocks Access | User cannot complete the task at all | Missing `alt` on critical image, form without submit button, keyboard trap |
| **SERIOUS** | Significant Barrier | Task is possible but very difficult | 3:1 contrast ratio (should be 4.5:1), missing focus indicator, generic link text ("click here") |
| **MODERATE** | Frustrating | Works but confusing | Skipped heading level, missing field descriptions, placeholder-only labels |
| **MINOR** | Enhancement | Beyond WCAG minimum | Enhanced focus styles, skip links, additional ARIA labels |

### Failure Behavior

**CRITICAL**, **SERIOUS**, and **MODERATE** issues count as violations and cause workflow failure when `fail-on-issues: true` (and mark Check Runs as `failure`).

**MINOR** issues are posted as good-practice suggestions and won't block your PR.

## Security

### Secret Detection

ax-review integrates [Gitleaks](https://github.com/gitleaks/gitleaks) to prevent sensitive data from being sent to LLM APIs:

```yaml
# Install Gitleaks in your workflow
- name: Install Gitleaks
  run: |
    curl -sSfL https://github.com/gitleaks/gitleaks/releases/download/v8.18.4/gitleaks_8.18.4_linux_x64.tar.gz | tar -xz
    sudo mv gitleaks /usr/local/bin/gitleaks
    gitleaks version
```

**How it works:**
1. Scans filtered PR file diffs before sending to the LLM
2. Detects secrets (API keys, tokens, passwords) and redacts matches to `[REDACTED]`
3. Logs a warning and skips scanning if the `gitleaks` binary is not installed

### API Key Handling

- **Never commit API keys** to the repository
- Use GitHub repository secrets for all credentials
- Keys are loaded at runtime via `${{ secrets.* }}`
- Not logged or included in error messages

### Minimal Permissions

The action uses the default `GITHUB_TOKEN` with minimal scope:

```yaml
permissions:
  contents: read        # Read repository files (checkout)
  pull-requests: write  # Create PR reviews/comments
  checks: write         # Create Check Runs
```

### Input Validation

All inputs are validated before use:

- `ollama-url`: HTTP/HTTPS only, blocks private IPs (SSRF protection; localhost allowed for local development)
- `model`: Alphanumeric characters, dots, dashes, underscores, colons, and forward slashes only
- `api-key`: Length validation and control character rejection
- File paths: Path traversal removal and character sanitization in prompts

See [TECHNICAL_SPEC.md](TECHNICAL_SPEC.md#security-implementation) for implementation details.

## Troubleshooting

### Common Issues

#### "API key is required" Error

**Problem:** All providers (Gemini, Ollama, OpenRouter, LiteLLM) require API keys.

**Solution:** Ensure `api-key` input is provided:

```yaml
api-key: ${{ secrets.GEMINI_API_KEY }}        # Gemini
api-key: ${{ secrets.OLLAMA_API_KEY }}        # Ollama
api-key: ${{ secrets.OPENROUTER_API_KEY }}    # OpenRouter
api-key: ${{ secrets.LITELLM_API_KEY }}       # LiteLLM
```

For Ollama Cloud, get your key from [ollama.com/settings/keys](https://ollama.com/settings/keys).

#### Gitleaks Not Found

**Problem:** `Gitleaks not found - skipping secret detection`

**Solution:** Install Gitleaks in your workflow before running `ax-review`:

```yaml
- name: Install Gitleaks
  run: |
    curl -sSfL https://github.com/gitleaks/gitleaks/releases/download/v8.18.4/gitleaks_8.18.4_linux_x64.tar.gz | tar -xz
    sudo mv gitleaks /usr/local/bin/gitleaks
    gitleaks version
```

#### Check Run Not Created

**Problem:** Action runs but no Check Run appears.

**Solution:** Ensure the workflow has `checks: write` permission:

```yaml
permissions:
  contents: read
  pull-requests: write
  checks: write  # Required for Check Runs
```

#### No Issues Found But You Expected Some

**Problem:** Action completes with "0 issues found" but you know there are a11y problems.

**Possible causes:**
1. **Filtered by `wcag-levels` or `exclude-paths`** — Check your workflow inputs
2. **Issue on unchanged lines** — Only added (`+`) lines in the PR diff are flagged
3. **Draft PR or `skip-a11y` label** — Set `skip-drafts: false` or remove `skip-a11y`
4. **File skipped by blocklist or content scan** — Check action logs for skipped/filtered files

**Solution:** Enable `ACTIONS_STEP_DEBUG: true` and inspect the action logs for file detection and filtering details.

#### Rate Limit Errors

**Problem:** `429 Resource Exhausted` or quota errors.

**Solution:**
1. Reduce `batch-size` to process fewer files per request
2. Wait and retry (Gemini, OpenRouter, and LiteLLM clients automatically retry with exponential backoff)
3. Upgrade your provider API quota or switch providers/models

#### Self-Hosted Ollama Connection Failed

**Problem:** Cannot connect to self-hosted Ollama server.

**Solution:**
1. Verify the server URL is accessible from GitHub Actions runners
2. Ensure the URL scheme is `http://` or `https://` and not a private LAN IP blocked by SSRF checks
3. Check firewall rules for the server

```yaml
ollama-url: ${{ secrets.OLLAMA_SERVER_URL }}
```

#### No Files to Analyze

**Problem:** "No web files found to analyze" in logs.

**Possible causes:**
1. All files filtered by skip patterns (`node_modules`, minified files, tests, configs, etc.) or `exclude-paths`
2. `max-files` limit too low
3. No web-relevant files or markup patterns in the PR diff

**Solution:** Check the workflow logs and adjust `max-files` or `exclude-paths` if needed.

### Debugging

Enable verbose logging in GitHub Actions:

```yaml
- name: Run Accessibility Review
  uses: rtCamp/ax-review@v1.4.1
  env:
    ACTIONS_STEP_DEBUG: true
  with:
    # ... your config
```

### Getting Help

1. Check this troubleshooting section
2. Review [GitHub Issues](https://github.com/rtCamp/ax-review/issues) for similar problems
3. Open a new issue with:
   - Workflow YAML (redact secrets)
   - Full action logs
   - PR file types being analyzed

## Architecture & Development

Internal architecture, module responsibilities, hybrid file detection rules, LLM provider implementation details, and build scripts are documented in [TECHNICAL_SPEC.md](TECHNICAL_SPEC.md).

For local setup and pull request guidelines, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Contributing

Contributions, bug reports, and suggestions are welcome!

Please read our [Contributing Guidelines](CONTRIBUTING.md) before submitting a pull request.

## Important Links

- **[Usage Examples](#usage-examples)** – Ready-to-use GitHub Actions workflows for different setups.
- **[Configuration](#configuration)** – Available inputs, options, and default values.
- **[WCAG Criteria](#wcag-criteria)** – Accessibility criteria covered by ax-review.
- **[Security](#security)** – Information about secret detection, API key handling, and permissions.
- **[Troubleshooting](#troubleshooting)** – Solutions to common setup and execution issues.
- **[Technical Specification](TECHNICAL_SPEC.md)** – System architecture, pipeline, module reference, and development details.
- **[Contributing Guidelines](CONTRIBUTING.md)** – How to set up the project and contribute changes.
- **[GitHub Repository](https://github.com/rtCamp/ax-review)** – Source code and project updates.
- **[Report a Bug](https://github.com/rtCamp/ax-review/issues)** – Report problems or unexpected behavior.
- **[Request a Feature](https://github.com/rtCamp/ax-review/issues)** – Suggest improvements or new capabilities.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <a href="https://rtcamp.com"><img src="https://n8e0ka87m9.gdcdn.us/kfnbt046p8/GitHub_Banner.webp" alt="rtCamp — high-performance enterprise WordPress" width="100%"></a>
</p>
