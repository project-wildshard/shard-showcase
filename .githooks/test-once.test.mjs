// .githooks/test-once.mjs: a green run is reused on the same code only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, utimesSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ENV, sandbox } from './test-helpers.mjs';

const TOOL = fileURLToPath(new URL('./test-once.mjs', import.meta.url));
const { CI: _ci, WS_TEST_FRESH: _fresh, WS_GATE_WORKERS: _workers, ...BASE } = ENV;
const GATE = { ...BASE, WS_GATE_WORKERS: '4' };
const SCOPE = ['--ignore', 'docs/,project/,src/', '--keep', 'src/scripts/.kit/'];

/** A repo whose "suite" adds a line outside the tree per run and fails while bad.txt is there. */
function repo() {
  const box = sandbox();
  const ran = join(box.root, '.git', 'ran');
  const save = (files, remove = []) => {
    for (const [path, text] of Object.entries(files)) box.write(path, text);
    if (Object.keys(files).length) box.git(['add', '--', ...Object.keys(files)]);
    if (remove.length) box.git(['rm', '-q', '--', ...remove]);
    const done = box.git(['-c', 'core.hooksPath=/dev/null', 'commit', '-q', '-m', 'x']);
    assert.equal(done.status, 0, done.stderr);
  };
  box.git(['add', '--', '.']);
  save({ 'code.js': '1\n', 'docs/a.md': 'a\n', 'project/journal/a.md': 'a\n' });
  const run = (env = GATE) => spawnSync(process.execPath, [TOOL, ...SCOPE, '--', 'sh', '-c', 'echo x >> .git/ran; test ! -e bad.txt'], { cwd: box.root, encoding: 'utf8', env });
  const count = () => (existsSync(ran) ? readFileSync(ran, 'utf8').split('\n').length - 1 : 0);
  return { box, save, run, count };
}

test('a change under an ignored folder reuses the green run; any other path, or a kept one, does not', () => {
  const { save, run, count } = repo();
  assert.equal(run().status, 0);
  assert.equal(count(), 1);
  save({ 'docs/a.md': 'b\n', 'project/journal/b.md': 'b\n', 'src/scripts/film.mjs': '1\n' });
  const again = run();
  assert.equal(again.status, 0);
  assert.match(again.stderr, /green \d+ min ago on this same code/);
  assert.equal(count(), 1);
  for (const [at, path] of ['code.js', 'src/scripts/.kit/new.mjs', 'README.md', 'src-other.js', '.githooks/pre-push'].entries()) {
    save({ [path]: `changed ${path}\n` });
    assert.equal(run().status, 0);
    assert.equal(count(), at + 2, path);
  }
});

test('a red run is never recorded, so the next one runs too', () => {
  const { save, run, count } = repo();
  save({ 'bad.txt': 'bad\n' });
  assert.equal(run().status, 1);
  assert.equal(run().status, 1);
  assert.equal(count(), 2);
  save({}, ['bad.txt']);
  assert.equal(run().status, 0);
  assert.equal(count(), 3);
});

test('outside the gate, on CI, when forced, on an old record or on a dirty tree it runs', () => {
  const { box, run, count } = repo();
  assert.equal(run().status, 0);
  let expected = 1;
  for (const env of [BASE, { ...GATE, CI: 'true' }, { ...GATE, WS_TEST_FRESH: '1' }]) {
    assert.equal(run(env).status, 0);
    assert.equal(count(), ++expected);
  }
  const dir = join(box.root, '.git/ws-green-tests');
  const old = new Date(Date.now() - 8 * 24 * 3600 * 1000);
  for (const name of readdirSync(dir)) utimesSync(join(dir, name), old, old);
  assert.equal(run().status, 0);
  assert.equal(count(), ++expected);
  box.write('code.js', 'dirty\n');
  assert.equal(run().status, 0);
  assert.equal(count(), ++expected);
});

test('a bad scope is a usage error, never a run', () => {
  for (const args of [[], ['--'], ['true'], ['--ignore', 'src', '--', 'true'], ['--ignore', '--', 'true'], ['--skip', 'a/', '--', 'true']]) {
    assert.equal(spawnSync(process.execPath, [TOOL, ...args], { env: BASE }).status, 2, args.join(' '));
  }
});
