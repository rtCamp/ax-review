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

  test('applies max-files before the web-file filter, like the Action', () => {
    write('a.txt', 'plain text\n');
    write('b.php', '<img>\n');
    write('c.php', '<img>\n');

    const result = collect({ maxFiles: 2 });
    assert.deepEqual(names(result), ['b.php']);
    assert.equal(result.skippedOther, 1);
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
