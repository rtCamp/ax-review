/**
 * Lightweight shim for \@actions/core that works in a plain Node/tsx process
 * and when bundled into a standalone CLI via esbuild.
 *
 * This module serves two roles:
 * 1. When run unbundled via `tsx`: intercepts Node's CJS `Module._load` before
 *    `@actions/core` is resolved on disk and returns `coreShim`.
 * 2. When bundled via `esbuild --alias:@actions/core=./src/local/core-shim.ts`:
 *    provides the named exports (`info`, `warning`, etc.) directly.
 *
 * @module local/core-shim
 */

/* eslint-disable @typescript-eslint/no-require-imports */

let verboseOverride: boolean | undefined;

export function setVerbose(enabled: boolean): void {
  verboseOverride = enabled;
}

function isVerbose(): boolean {
  if (verboseOverride !== undefined) return verboseOverride;
  return process.env['AX_VERBOSE'] === 'true' || process.argv.includes('--verbose');
}

export function info(msg: string): void {
  if (isVerbose()) console.log(`  [info]  ${msg}`);
}

export function warning(msg: string | Error): void {
  console.warn(`  [warn]  ${typeof msg === 'string' ? msg : msg.message}`);
}

export function error(msg: string | Error): void {
  console.error(`  [error] ${typeof msg === 'string' ? msg : msg.message}`);
}

export function debug(_msg: string): void {
  /* silent */
}

export function setFailed(msg: string | Error): never {
  throw new Error(typeof msg === 'string' ? msg : msg.message);
}

export function setOutput(_name: string, _value: string): void {
  /* no-op */
}

export function getInput(_name: string): string {
  return '';
}

export function exportVariable(): void {
  /* no-op */
}

export function addPath(): void {
  /* no-op */
}

export function startGroup(): void {
  /* no-op */
}

export function endGroup(): void {
  /* no-op */
}

export async function group<T>(_name: string, fn: () => Promise<T>): Promise<T> {
  return fn();
}

export function isDebug(): boolean {
  return false;
}

export function saveState(): void {
  /* no-op */
}

export function getState(): string {
  return '';
}

const coreShim: Record<string, unknown> = {
  info,
  warning,
  error,
  debug,
  setFailed,
  setOutput,
  getInput,
  exportVariable,
  addPath,
  startGroup,
  endGroup,
  group,
  isDebug,
  saveState,
  getState,
};

interface NodeModuleWithLoad {
  _load(request: string, parent: unknown, isMain: boolean): unknown;
}

try {
  const NodeModule = require('module') as NodeModuleWithLoad;
  const originalLoad = NodeModule._load;

  NodeModule._load = function(
    this: unknown,
    request: string,
    parent: unknown,
    isMain: boolean
  ): unknown {
    if (request === '@actions/core') {
      return coreShim;
    }
    return originalLoad.call(this, request, parent, isMain);
  };
} catch {
  // Ignored in bundled environments where require('module') isn't needed
}
