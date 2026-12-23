#!/usr/bin/env node
// Run a test command, or reuse its last green run on the very same code (Jake, 2026-12-22: "can we make prepush faster").
//
//   node .githooks/test-once.mjs [--ignore docs/,src/] [--keep src/test/] -- pnpm test
//
// 362 s of a 389 s push went on the hook suite while the push changed only docs. The suite builds its own sandbox
// repos, so its verdict depends on the hooks and the kit, not on the repo's own content. Inside the push gate a green
// run is recorded under a hash of every tracked path (blob id and mode), the command, Node, git and the platform; the
// next push with the same hash skips the run. A path under --ignore stays out of the hash unless --keep names it, so
// ignore only what no test of the command reads: a test that scans the whole repo needs its own step. Any other
// changed path, a red run, a dirty tree or a week-old record runs it.
// Outside the gate (CI, `pnpm check` by hand) it always runs. WS_TEST_FRESH=1 forces a run.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const MAX_AGE_MS = 7 * 24 * 3600 * 1000;

/** @typedef {{ignore: string[], keep: string[]}} Scope */

/** @param {string} cwd @param {string[]} args */
function git(cwd, args) {
  const run = spawnSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 });
  return run.status === 0 ? run.stdout : null;
}

/** The hash a green run is recorded under, or null when the tree is not exactly HEAD.
 * @param {string} cwd @param {string[]} command @param {Scope} scope */
export function codeKey(cwd, command, { ignore, keep }) {
  const dirt = git(cwd, ['status', '--porcelain', '--untracked-files=normal']);
  const tree = git(cwd, ['ls-tree', '-r', '-z', '--full-tree', 'HEAD']);
  const version = git(cwd, ['--version']);
  if (dirt !== '' || tree === null || version === null) return null;
  const code = tree.split('\0').filter((row) => {
    const path = row.slice(row.indexOf('\t') + 1);
    return row !== '' && (keep.some((at) => path.startsWith(at)) || !ignore.some((at) => path.startsWith(at)));
  });
  const facts = [command.join('\0'), ignore.join(), keep.join(), process.version, version.trim(), process.platform, process.arch, ...code];
  return createHash('sha256').update(facts.join('\n')).digest('hex');
}

/** Beside the repo's own Git data, so every gate copy shares it and no commit carries it. @param {string} cwd */
function store(cwd) {
  const common = git(cwd, ['rev-parse', '--path-format=absolute', '--git-common-dir']);
  return common === null ? null : join(common.trim(), 'ws-green-tests');
}

/** @param {string[]} command @param {Scope} scope @param {{cwd?: string, env?: NodeJS.ProcessEnv, now?: number}} [options] */
export function testOnce(command, scope, { cwd = process.cwd(), env = process.env, now = Date.now() } = {}) {
  const gate = env.WS_GATE_WORKERS !== undefined && !env.CI && env.WS_TEST_FRESH !== '1';
  const key = gate ? codeKey(cwd, command, scope) : null;
  const dir = key === null ? null : store(cwd);
  if (key !== null && dir !== null) {
    try {
      const age = now - statSync(join(dir, key)).mtimeMs;
      if (age < MAX_AGE_MS) {
        console.error(`  - ${command.join(' ')}: green ${Math.max(0, Math.round(age / 60_000))} min ago on this same code; not run again (WS_TEST_FRESH=1 runs it)`);
        return 0;
      }
    } catch { /* No record: run it. */ }
  }
  const run = spawnSync(command[0] ?? '', command.slice(1), { cwd, env, stdio: 'inherit' });
  const status = run.status ?? 1;
  if (status === 0 && key !== null && dir !== null && codeKey(cwd, command, scope) === key) {
    mkdirSync(dir, { recursive: true });
    for (const name of readdirSync(dir)) if (now - statSync(join(dir, name)).mtimeMs > MAX_AGE_MS) rmSync(join(dir, name), { force: true });
    writeFileSync(join(dir, key), `${command.join(' ')}\n`);
  }
  return status;
}

if (process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const border = args.indexOf('--');
  /** @type {Scope} */ const scope = { ignore: [], keep: [] };
  let usage = border < 0 || border === args.length - 1 || border % 2 === 1;
  for (let at = 0; at < border && !usage; at += 2) {
    const name = args[at] === '--ignore' ? 'ignore' : args[at] === '--keep' ? 'keep' : null;
    const paths = (args[at + 1] ?? '').split(',');
    // A folder ends in `/`, so `src/` never swallows `src-other`.
    if (name === null || paths.some((path) => !/^[^/].*\/$/u.test(path))) usage = true;
    else scope[name].push(...paths);
  }
  if (usage) {
    console.error('usage: node .githooks/test-once.mjs [--ignore <dir/,dir/>] [--keep <dir/,dir/>] -- <command...>');
    process.exit(2);
  }
  process.exitCode = testOnce(args.slice(border + 1), scope);
}
