import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { afterEach, beforeEach, describe, test } from 'node:test';
import { collectChangedFiles, type CollectChangedFilesOptions } from '../../src/local/diff-collector';

let repo: string;

function git(...args: string[]): string {
  return execFileSync('git', args, { cwd: repo, encoding: 'utf-8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

function write(file: string, content: string): void {
  const abs = path.join(repo, file);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content);
}

function commit(message: string): void {
  git('add', '-A');
  git('commit', '-q', '-m', message);
}

function collect(overrides: Partial<CollectChangedFilesOptions> = {}) {
  return collectChangedFiles({
    repoPath: repo,
    baseRef: 'main',
    includePaths: [],
    excludePaths: [],
    maxFiles: 0,
    ...overrides,
  });
}

const names = (result: ReturnType<typeof collect>) => result.files.map(f => f.filename);

beforeEach(() => {
  repo = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ax-diff-test-')));
  git('init', '-q', '-b', 'main');
  git('config', 'user.name', 'Test');
  git('config', 'user.email', 'test@example.com');
  git('config', 'commit.gpgsign', 'false');
  write('card.php', '<div>\n  <p>one</p>\n</div>\n');
  write('untouched.php', '<img src="old.jpg">\n');
  commit('base');
  git('switch', '-q', '-c', 'feature');
});

afterEach(() => {
  fs.rmSync(repo, { recursive: true, force: true });
});

describe('collectChangedFiles', () => {
  test('returns only changed files, as a patch that starts at the first hunk', () => {
    write('card.php', '<div>\n  <p>two</p>\n</div>\n');
    commit('change');

    const result = collect();

    assert.deepEqual(result.files, [{
      filename: 'card.php',
      patch: '@@ -1,3 +1,3 @@\n <div>\n-  <p>one</p>\n+  <p>two</p>\n </div>',
      status: 'modified',
      additions: 1,
      deletions: 1,
    }]);
    assert.deepEqual(result.diffBase, { ref: 'main', mergeBase: git('rev-parse', 'main') });
  });

  test('includes staged, unstaged and untracked work without touching the index', () => {
    write('card.php', '<div>\n  <p>unstaged</p>\n</div>\n');
    write('staged.php', '<b>staged</b>\n');
    git('add', 'staged.php');
    write('blocks/new/render.php', '<a href="#">Learn more</a>\n');
    const before = git('status', '--porcelain');

    const result = collect();

    assert.deepEqual(names(result), ['blocks/new/render.php', 'card.php', 'staged.php']);
    assert.equal(result.files[0]!.patch, '@@ -0,0 +1 @@\n+<a href="#">Learn more</a>');
    assert.equal(result.files[0]!.status, 'added');
    assert.equal(git('status', '--porcelain'), before);
  });

  test('finds an unstaged edit of the same length made in the second the index was written', () => {
    const sameSecond = new Date('2026-01-01T00:00:00Z');
    const card = path.join(repo, 'card.php');
    git('config', 'core.trustctime', 'false'); // a test cannot set ctime
    fs.utimesSync(card, sameSecond, sameSecond);
    git('add', 'card.php');
    fs.utimesSync(path.join(repo, '.git', 'index'), sameSecond, sameSecond);
    write('card.php', '<div>\n  <p>two</p>\n</div>\n');
    fs.utimesSync(card, sameSecond, sameSecond);

    assert.deepEqual(names(collect()), ['card.php']);
  });

  test('ignores commits that landed on the base after branching', () => {
    write('card.php', '<div>\n  <p>mine</p>\n</div>\n');
    commit('mine');
    git('switch', '-q', 'main');
    write('theirs.php', '<img src="x.jpg">\n');
    commit('theirs');
    git('switch', '-q', 'feature');

    assert.deepEqual(names(collect()), ['card.php']);
  });

  test('skips gitignored, deleted and binary files, and pure renames', () => {
    write('.gitignore', 'ignored/\n');
    write('ignored/a.php', '<img>\n');
    write('logo.html', 'a\0b');
    fs.rmSync(path.join(repo, 'card.php'));
    git('mv', 'untouched.php', 'moved.php');

    assert.deepEqual(names(collect()), []);
  });

  test('handles names with spaces, quotes and non-ASCII characters', () => {
    write('tëst "a" b.php', '<i>x</i>\n');

    assert.deepEqual(names(collect()), ['tëst "a" b.php']);
  });

  test('formats hunks like the GitHub API', () => {
    const lines = Array.from({ length: 9 }, (_, i) => `    $v${i} = ${i};`);
    const file = (body: string[]) => `<?php\nclass Card {\n  public function render() {\n${body.join('\n')}\n  }\n}\n`;
    write('class.php', file(lines));
    commit('class');
    git('switch', '-q', 'main');
    git('merge', '-q', 'feature');
    git('switch', '-q', 'feature');
    const edited = [...lines];
    edited[0] = '    $first = true;';
    edited[8] = '    $last = true;';
    write('class.php', file(edited));

    // Seven unchanged lines between the edits: GitHub returns one hunk, plain "git diff" returns two.
    assert.equal(collect().files[0]!.patch.match(/^@@ /gm)!.length, 1);

    edited[0] = lines[0]!;
    write('class.php', file(edited));
    assert.match(collect().files[0]!.patch, /^@@ -9,6 \+9,6 @@ public function render\(\) \{\n/);
  });

  test('is not affected by diff settings in the user git config', () => {
    git('config', 'diff.noprefix', 'true');
    git('config', 'diff.context', '0');
    git('config', 'diff.interHunkContext', '9');
    git('config', 'diff.external', '/usr/bin/false');
    git('config', 'color.ui', 'always');
    write('card.php', '<div>\n  <p>two</p>\n</div>\n');

    assert.equal(collect().files[0]!.patch, '@@ -1,3 +1,3 @@\n <div>\n-  <p>one</p>\n+  <p>two</p>\n </div>');
  });

  test('applies exclude, include and generated-report filters', () => {
    write('vendor/lib.php', '<img>\n');
    write('src/a.php', '<img>\n');
    write('other/b.php', '<img>\n');
    write('report.html', '<img>\n');

    const result = collect({ excludePaths: ['vendor/'], ignoreFiles: [path.join(repo, 'report.html')] });
    assert.deepEqual(names(result), ['other/b.php', 'src/a.php']);
    assert.equal(result.skippedByExclude, 1);
    assert.deepEqual(names(collect({ includePaths: ['src/'] })), ['src/a.php']);
  });

  test('applies max-files after every filter, so skipped files do not use up the limit', () => {
    write('a.txt', 'plain text\n');
    write('docs/a.php', '<img>\n');
    write('src/b.php', '<img>\n');
    write('src/c.php', '<img>\n');

    assert.deepEqual(names(collect({ maxFiles: 1, includePaths: ['src/'] })), ['src/b.php']);
    const result = collect({ maxFiles: 1, excludePaths: ['docs/'] });
    assert.deepEqual(names(result), ['src/b.php']);
    assert.equal(result.skippedByExclude, 1);
    assert.equal(result.skippedByType, 1);
    assert.equal(result.skippedOther, 1);
  });

  test('reads patches only for files that pass the filename and size filters', () => {
    write('src/a.php', '<img>\n');
    write('vendor/lib.php', '<img>\n');
    write('package-lock.json', '{}\n');
    write('dump.sql', '<img>\n'.repeat(400_000));
    const trace = path.join(repo, '.git', 'trace.log');
    process.env['GIT_TRACE'] = trace;
    try {
      const result = collect({ excludePaths: ['vendor/'] });
      assert.deepEqual(names(result), ['src/a.php']);
      assert.equal(result.skippedOther, 1);
    } finally {
      delete process.env['GIT_TRACE'];
    }

    const patchRuns = fs.readFileSync(trace, 'utf-8').split('\n').filter(line => line.includes('--patch'));
    assert.ok(patchRuns.length > 0);
    for (const run of patchRuns) {
      assert.match(run, /src\/a\.php/);
      assert.doesNotMatch(run, /vendor|package-lock|dump\.sql/);
    }
  });

  test('keeps the patch of a renamed and edited file relative to its old name', () => {
    const body = Array.from({ length: 20 }, (_, i) => `<p>${i}</p>`);
    write('old.php', `${body.join('\n')}\n`);
    commit('old');
    git('switch', '-q', 'main');
    git('merge', '-q', 'feature');
    git('switch', '-q', 'feature');
    git('mv', 'old.php', 'new.php');
    body[19] = '<p>changed</p>';
    write('new.php', `${body.join('\n')}\n`);

    const [file] = collect().files;
    assert.equal(file!.filename, 'new.php');
    assert.equal(file!.status, 'renamed');
    assert.equal(file!.additions, 1);
  });

  test('handles more files than one Git command reads, and names with glob characters', () => {
    const files = Array.from({ length: 120 }, (_, i) => `many/${String(i).padStart(3, '0')}[a]*.php`);
    files.forEach((file, i) => write(file, `<b>${i}</b>\n`));
    write('many/000a.php', '<img>\n');

    const result = collect({ excludePaths: ['many/000a.php'] });
    assert.deepEqual(names(result), files);
    result.files.forEach((file, i) => assert.equal(file.patch, `@@ -0,0 +1 @@\n+<b>${i}</b>`));
  });

  test('handles a file replaced by a folder with the same name', () => {
    write('page', `${'<p>same text</p>\n'.repeat(10)}`);
    commit('page');
    git('switch', '-q', 'main');
    git('merge', '-q', 'feature');
    git('switch', '-q', 'feature');
    git('mv', 'page', 'moved.html');
    write('moved.html', `${'<p>same text</p>\n'.repeat(10)}<img>\n`);
    write('page/one.php', '<i>1</i>\n');

    assert.deepEqual(names(collect({ excludePaths: ['page/'] })), ['moved.html']);
    assert.deepEqual(names(collect()), ['moved.html', 'page/one.php']);
  });

  test('limits the review to --repo when it is a subdirectory', () => {
    write('theme/a.php', '<img>\n');
    write('plugin/b.php', '<img>\n');

    assert.deepEqual(names(collect({ repoPath: path.join(repo, 'theme') })), ['a.php']);
  });

  test('works from a linked worktree', () => {
    const linked = `${repo}-linked`;
    git('worktree', 'add', '-q', '-b', 'other', linked, 'main');
    try {
      fs.writeFileSync(path.join(linked, 'new.php'), '<img>\n');
      assert.deepEqual(names(collect({ repoPath: linked })), ['new.php']);
    } finally {
      git('worktree', 'remove', '--force', linked);
    }
  });

  test('explains an unknown ref, unrelated history, an option-like ref and a non-repository', () => {
    assert.throws(() => collect({ baseRef: 'nope' }), /Cannot resolve --base "nope"/);
    assert.throws(() => collect({ baseRef: '--output=x' }), /Cannot resolve --base "--output=x"/);

    git('switch', '-q', '--orphan', 'island');
    git('commit', '-q', '--allow-empty', '-m', 'island');
    assert.throws(() => collect(), /No common commit between "main" and HEAD/);

    const plain = fs.mkdtempSync(path.join(os.tmpdir(), 'ax-diff-plain-'));
    try {
      assert.throws(() => collect({ repoPath: plain }), /--base needs a Git repository/);
    } finally {
      fs.rmSync(plain, { recursive: true, force: true });
    }
  });
});
