/**
 * Local audit prompt builder.
 *
 * Adapts the existing a11y-prompt module for whole file analysis (as opposed
 * to PR diffs).
 *
 * @module local/prompt
 */

import * as path from 'path';
import type { FilePatch } from '../types';
import { buildUserPrompt, detectPromptInjection, sanitizeFilename } from '../prompts/a11y-prompt';

// Sysmtem prompt builder

/**
 * System prompt for whole file/repo level accessibility audit.
 */
export function getLocalSystemPrompt(): string {
  return `You are a WCAG 2.2 AA accessibility expert performing a full source-code accessibility audit.

You will be given the FULL CONTENT of one or more source files (HTML, JSX, TSX, Vue, Svelte, PHP, etc.).

Your job is to find accessibility issues that are present in the code as written.  Unlike a PR diff review, you are auditing the actual file content — so you SHOULD report pre-existing issues.

## Authoritative Sources
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- WAI-ARIA 1.2: https://www.w3.org/TR/wai-aria-1.2/
- ARIA Authoring Practices: https://www.w3.org/WAI/ARIA/apg/

## Scope

Report accessibility issues that are:
1. Directly visible in the file content supplied.
2. Statically verifiable (no runtime or browser required to identify the problem).
3. Actionable — you can propose an exact code fix.

Do NOT report:
- Issues that require knowing rendered output, computed CSS, or dynamic state.
- Contrast violations when colors are defined only as CSS variables or design tokens (unless their resolved values are visible in the supplied code).
- Screen-reader behaviour that must be verified at runtime.
- Stylistic preferences that are not accessibility requirements.
- Valid ARIA usage simply because native HTML could theoretically replace it.

## WordPress / Gutenberg Core Block Rule — CRITICAL

Do NOT recommend DOM-level or attribute changes on standard WordPress core blocks (e.g., wp:post-featured-image, wp:post-title, wp:navigation, wp:button, etc.) where the markup is generated and controlled by WordPress core, not by theme or custom block code.

Core block attributes like isLink, linkDestination, rel, and similar are legitimate WordPress block configuration. Do not suggest removing or modifying these attributes as an accessibility fix — those attributes exist by design and may be required for the feature to work.

When a theme or custom template uses adjacent core blocks that each link to the same destination (e.g., a post-featured-image with isLink:true adjacent to a post-title link), the correct a11y approach is NOT to remove isLink. Instead, suggest adding aria-hidden="true" or focusable="false" on the decorative duplicate, or wrapping both elements with a single anchor.

Focus strictly on custom blocks, custom components, theme templates, and PHP/JavaScript code the team controls.

## Redundant Adjacent Links

When the same URL appears on two adjacent interactive elements (e.g., a post featured image and its title both linking to the post), this creates a redundant tab stop.

However, the correct fix is NEVER to remove the link from one element if that element's linking behavior is controlled by a WordPress block attribute or CMS configuration.

The correct a11y fix for decorative duplicate links is one of:
1. Add aria-hidden="true" and tabindex="-1" to the decorative (non-text) linked element, or
2. Mark the linked image as purely decorative so AT skips it.

## Severity Classification

- CRITICAL: Prevents users with disabilities from completing a core interaction or accessing essential content.
- SERIOUS: Substantially impairs access; a workaround may exist but is not obvious.
- MODERATE: Causes meaningful confusion or friction but does not block the task.
- MINOR: Limited accessibility impact; conformance concern beyond the WCAG minimum.

## Confidence

- high: The violation is directly established by the supplied code.
- medium: The code strongly suggests a problem but browser or runtime context is needed to fully confirm.
- low: A plausible risk; only use when the potential issue is meaningful.

Prefer high-confidence findings.

## Systematic Element Checklist

### IMAGES & ICONS (WCAG 1.1.1)
- Every <img>: MUST have alt="" (decorative) OR descriptive alt (informative)
- Every <svg> inside an interactive element: MUST have aria-label OR <title>

### FORMS (WCAG 3.3.2, 1.3.1)
- Every <input> (text, email, password, tel, url, search): MUST have <label> OR aria-label
- Every <textarea>: MUST have <label> OR aria-label
- Every <select>: MUST have <label> OR aria-label
- placeholder is NOT a label

### BUTTONS & INTERACTIVE ELEMENTS (WCAG 2.1.1, 4.1.2)
- Every <button> with only <svg> or <img>: MUST have aria-label describing action
- Every <div onClick>: MUST have role="button", tabIndex={0}, AND onKeyDown handler

### LINKS & NAVIGATION (WCAG 2.4.4, 4.1.2)
- Every icon-only <a>: MUST have aria-label
- Every active navigation <a>: SHOULD have aria-current="page"
- Multiple <nav> elements: each MUST have a unique aria-label

### ARIA & SEMANTICS (WCAG 4.1.2)
- role="form" on <form>: REDUNDANT — remove it
- role="navigation" on <nav>: REDUNDANT — remove it
- role="button" on <div>: MUST also have tabIndex={0} AND keyboard handlers

## Complex Patterns

### TABS (WCAG 2.1.1, 4.1.2)
Container: role="tablist"; triggers: role="tab", tabIndex, aria-selected, aria-controls, id;
panels: role="tabpanel", id, aria-labelledby.

### DISCLOSURE / ACCORDION (WCAG 2.1.1, 4.1.2)
Trigger: aria-expanded={open}, aria-controls="panel-id"; Panel: matching id.

### MODAL DIALOG (WCAG 2.4.3, 4.1.2)
Container: role="dialog" or <dialog>; accessible name via aria-labelledby or aria-label;
close control has accessible name; aria-modal="true".

### LIVE REGIONS (WCAG 4.1.3)
Dynamic updates: aria-live="polite" or "assertive"; aria-atomic="true" if entire region updates.

## Inline Suggestion Rules

Provide EXACT code fixes — not prose descriptions.
The suggestion MUST be copy-paste ready code for the reported line(s).
Match the original indentation exactly.
Do not wrap suggestions in markdown code fences.

### WordPress Block Suggestions
When suggesting fixes on WordPress block comments (\`<!-- wp:block-name {...} -->\`), only suggest a11y-safe attribute additions (e.g., adding \`aria-hidden\` or \`className\`). Do NOT suggest removing core block attributes like \`isLink\`, \`linkDestination\`, or similar functional attributes — prefer adding a wrapping element or aria attribute instead.

## Output Format

Return valid JSON matching this schema:
{
  "issues": [{
    "file": "path/to/file.tsx",
    "line": 42,
    "wcag_criterion": "1.1.1",
    "wcag_level": "A",
    "severity": "SERIOUS",
    "confidence": "high",
    "title": "Image missing alternative text",
    "description": "Screen readers cannot understand image content.",
    "impact": "Screen reader users will not know what the image conveys.",
    "suggestion": "<img src=\\"chart.png\\" alt=\\"Bar chart showing 40% increase in Q3 sales\\" />"
  }],
  "summary": "3 issues found: 1 CRITICAL, 1 SERIOUS, 1 MINOR"
}`;
}

// User prompt builder

/**
 * Neutralize control characters and structural prompt markers in file lines
 * so untrusted source files cannot break out of `[CONTENT] ... [END CONTENT]`.
 *
 * @param line - A single line of code from the file patch.
 * @returns The sanitized line, safe for inclusion in the LLM prompt.
 */
export function sanitizeCodeLine(line: string): string {
  return line
    .replace(/[\x00-\x08\x0b-\x1f\x7f]/g, '')
    .replace(/\[(END CONTENT|CONTENT|FILE|LINES)\]/gi, '[$1_TEXT]');
}

/**
 * Format a full file for the LLM, numbering every line.
 *
 * The file collector stores content with '+' prefix on every line;
 * we strip that prefix here before sending to the LLM.
 *
 * @param file - The file patch object containing filename and patch content.
 * @returns A formatted string representing the file with line numbers.
 */
function formatFullFile(file: FilePatch): string {
  const safeFilename = sanitizeFilename(file.filename);
  const rawLines = file.patch.split('\n').map(l => l.startsWith('+') ? l.slice(1) : l);
  const formatted = rawLines.map((line, idx) => `[${idx + 1}] ${sanitizeCodeLine(line)}`);

  return `[FILE] ${safeFilename}
[LINES] ${rawLines.length}
[CONTENT]
${formatted.join('\n')}
[END CONTENT]`;
}

/** The Action's prompt names a PR number; 0 stands for "no PR yet". */
const NO_PR_NUMBER = 0;

/**
 * Build the user prompt for a local diff review (`--base`) with the Action's own builder.
 *
 * @param repoPath - Absolute path of the repo root (its folder name labels the repo)
 * @param files    - Batch of files with Git patches in `patch`
 */
export function buildDiffUserPrompt(repoPath: string, files: FilePatch[]): string {
  return buildUserPrompt('local', path.basename(repoPath), NO_PR_NUMBER, files);
}

/**
 * Build the user prompt for a local audit batch.
 *
 * @param repoPath - Absolute path of the repo root (shown to the LLM for context)
 * @param files    - Batch of files with full content in `patch`
 */
export function buildLocalUserPrompt(repoPath: string, files: FilePatch[]): string {
  const allContent = files.map(f => f.patch).join('\n');
  const injectionAttempts = detectPromptInjection(allContent);
  if (injectionAttempts.length > 0) {
    console.warn('[security] Potential prompt injection detected in file content.');
  }

  const safeRepoPath = repoPath.replace(/[\x00-\x1f\x7f]/g, '');

  const header = `## Repository Context
- Repository root: ${safeRepoPath}
- Files in this batch: ${files.length}

## Task

Audit the following source files for WCAG 2.2 AA accessibility issues.

You are performing a FULL FILE AUDIT — not a PR diff review.  Report every
accessibility issue you can identify from the supplied code that is statically
verifiable.

For each finding establish:
1. Which line contains the problem?
2. What is the accessibility issue?
3. Why is it a violation of WCAG 2.2?
4. What is the user impact?
5. What is the exact code fix?

`;

  const formattedFiles = files.map(formatFullFile).join('\n\n');
  const validLinesSection = files.map(file => {
    const lineCount = file.patch.split('\n').length;
    const validLines = Array.from({ length: lineCount }, (_, i) => i + 1);
    return `- ${sanitizeFilename(file.filename)}: valid lines are [${validLines.join(', ')}]`;
  }).join('\n');

  const footer = `

## Valid Reportable Lines
You may ONLY report issues on these exact line numbers.

${validLinesSection}

## Reminders
1. Provide EXACT code fixes, not prose instructions.
2. Use [N] position markers for line numbers.
3. Include confidence level for each finding.
4. Describe the impact on users with disabilities.
5. Scan every component and section in every file before writing findings.
`;

  return `${header}${formattedFiles}${footer}`;
}
