import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import * as fs from 'node:fs';
import * as http from 'node:http';
import type { AddressInfo } from 'node:net';
import * as os from 'node:os';
import * as path from 'node:path';
import { after, before, test } from 'node:test';
import { buildUserPrompt, getSystemPrompt } from '../../src/prompts/a11y-prompt';
import { getLocalSystemPrompt } from '../../src/local/prompt';

const root = path.resolve(import.meta.dirname, '../..');
const requests: Array<{ messages: Array<{ role: string; content: string }> }> = [];
const issue = {
  file: 'link.php', line: 1, wcag_criterion: '2.4.4', wcag_level: 'A', severity: 'SERIOUS', confidence: 'high',
  title: 'Vague link', description: 'd', impact: 'i', suggestion: '<a href="/x">Read the report</a>',
};
let dir: string;
let repo: string;
let server: http.Server;

function git(...args: string[]): string {
  return execFileSync('git', args, { cwd: repo, encoding: 'utf-8' }).trim();
}

function run(args: string[], env: NodeJS.ProcessEnv = {}): Promise<{ code: number | null; output: string }> {
  const { port } = server.address() as AddressInfo;
  const child = spawn(process.execPath, [
    path.join(root, 'dist/cli.js'),
    '--repo', repo, '--provider', 'ollama', '--ollama-url', `http://127.0.0.1:${port}`,
    '--format', 'json', '--output', path.join(dir, 'report.json'), ...args,
  ], { cwd: dir, env: { ...process.env, ...env } });
  let output = '';
  child.stdout.on('data', chunk => { output += chunk; });
  child.stderr.on('data', chunk => { output += chunk; });
  return new Promise(resolve => child.on('close', code => resolve({ code, output })));
}

const report = () => JSON.parse(fs.readFileSync(path.join(dir, 'report.json'), 'utf-8'));

before(async () => {
  dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ax-cli-test-')));
  repo = path.join(dir, 'site');
  fs.mkdirSync(repo);
  git('init', '-q', '-b', 'main');
  fs.writeFileSync(path.join(repo, 'old.php'), '<img src="old.jpg">\n');
  git('add', '-A');
  git('-c', 'user.name=T', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', 'commit', '-q', '-m', 'base');

  server = http.createServer((req, res) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      requests.push(JSON.parse(body));
      res.setHeader('content-type', 'application/json');
      res.end(JSON.stringify({
        message: { role: 'assistant', content: JSON.stringify({ issues: [issue], summary: '1 issue' }) },
        done: true,
      }) + '\n');
    });
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
});

after(() => {
  server.close();
  fs.rmSync(dir, { recursive: true, force: true });
});

test('exits 0 with an empty report when no web files changed', async () => {
  const { code, output } = await run(['--base', 'main']);
  assert.equal(code, 0, output);
  assert.match(output, /Nothing to review/);
  assert.equal(report().files.analyzed, 0);
  assert.equal(requests.length, 0);
});

test('sends the Action prompt with only the changed file, and exits 2 on violations', async () => {
  fs.writeFileSync(path.join(repo, 'link.php'), '<a href="#">Learn more</a>\n');

  const { code, output } = await run(['--base', 'main']);

  assert.equal(code, 2, output);
  const messages = requests.at(-1)!.messages;
  const sent = messages.map(m => m.content).join('\n');
  assert.ok(sent.includes(getSystemPrompt()));
  assert.ok(sent.includes(buildUserPrompt('local', 'site', 0, [{
    filename: 'link.php', patch: '@@ -0,0 +1 @@\n+<a href="#">Learn more</a>', status: 'added', additions: 1, deletions: 0,
  }])));
  assert.ok(!sent.includes('old.php'));
  assert.deepEqual(report().base, { ref: 'main', mergeBase: git('rev-parse', 'HEAD') });
  assert.equal(report().issues[0].title, 'Vague link');
});

test('still audits whole files with the local prompt when --base is absent', async () => {
  const { code, output } = await run([]);
  assert.equal(code, 2, output);
  const sent = requests.at(-1)!.messages.map(m => m.content).join('\n');
  assert.ok(sent.includes(getLocalSystemPrompt()));
  assert.ok(sent.includes('old.php'));
  assert.equal(report().base, null);
});

test('exits 1 without calling the LLM for a bad or empty base', async () => {
  const count = requests.length;
  const unknown = await run(['--base', 'nope']);
  assert.equal(unknown.code, 1);
  assert.match(unknown.output, /Cannot resolve --base "nope"/);
  const empty = await run([], { AX_BASE_REF: '' });
  assert.equal(empty.code, 1);
  assert.match(empty.output, /AX_BASE_REF is empty/);
  assert.equal(requests.length, count);
});

test('exits 1 without calling the LLM when "base" in the config file is not a usable ref', async () => {
  const count = requests.length;
  const config = path.join(dir, 'config.json');
  for (const base of ['', '  ', null, 5]) {
    fs.writeFileSync(config, JSON.stringify({ base }));
    const { code, output } = await run(['--config', config]);
    assert.equal(code, 1, `base: ${JSON.stringify(base)}\n${output}`);
    assert.match(output, /"base" in the config file must be a Git ref/);
  }
  assert.equal(requests.length, count);

  // A flag still wins over the config file, whatever the file holds.
  assert.equal((await run(['--config', config, '--base', 'main'])).code, 2);
});
