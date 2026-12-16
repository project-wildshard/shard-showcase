// Meta QA 11-26 rows 35 and 36 (2026-11-27): the SubagentStop cleanup killed two lanes' background jobs. A background
// command's Claude Code shell is `eval '<command>' && pwd -P` (no `< /dev/null`), and ps shows a multi-line command's
// newlines as \012, so the escaped needle never matched: the stop did not defer and killed by cwd. It also killed a
// main-push, which is a land. These replay both against plan() with a made-up process table.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { after, test } from 'node:test';
import { laneRoot } from '../lib/procs.mjs';
import { plan } from '../subagent-cleanup.mjs';

const repoDir = resolve(dirname(new URL(import.meta.url).pathname), '../../..');
mkdirSync(join(repoDir, 'tmp'), { recursive: true });
const work = join(realpathSync(join(repoDir, 'tmp')), `subagent-plan-test-${process.pid}`);
const base = join(work, 'games'), repo = join(base, 'engine'), lane = join(repo, 'tmp/opus-lane');
mkdirSync(lane, { recursive: true });
spawnSync('git', ['init', '-q', repo]);
after(() => rmSync(work, { recursive: true, force: true }));

const SESSION = 1000, now = Date.now();
const row = (pid, ppid, command, extra = {}) => [pid, { pid, ppid, tty: '??', start: now - 5 * 60_000, command, cwd: lane, ...extra }];
const bgWrap = (command) => `/opt/homebrew/bin/bash -c source /x/snapshot.sh 2>/dev/null || true && \\builtin shopt -u extglob 2>/dev/null || true && { \\builtin unalias -- 'which'; } >/dev/null 2>&1 || true && eval '${command.replace(/'/g, `'"'"'`)}' && pwd -P >| /tmp/claude-1-cwd`.replace(/\n/g, '\\012');
const transcriptOf = (name, commands) => {
  const file = join(work, `${name}.jsonl`);
  writeFileSync(file, commands.map((command) => JSON.stringify({ timestamp: new Date(now - 30 * 60_000).toISOString(), cwd: repo,
    message: { content: [{ type: 'tool_use', name: 'Bash', input: { command, run_in_background: true } }] } })).join('\n'));
  return file;
};

test('07:19 on 11-27: a young multi-line background shell defers the stop, so the pnpm install it runs lives', () => {
  const pack = `cd ${repo} && python3 - <<'PY'\nprint('patch')\nPY\nbash tmp/opus-lane/pack.sh >> tmp/opus-lane/pack.log 2>&1`;
  const procs = new Map([
    row(SESSION, 1, 'claude', { cwd: repo, start: now - 3_600_000 }),
    row(5001, SESSION, bgWrap(pack), { start: now - 5000, cwd: repo }),
    row(5002, 5001, 'bash tmp/opus-lane/pack.sh', { start: now - 4000 }),
    row(5003, 5002, 'node /x/pnpm/bin/pnpm install --no-frozen-lockfile', { start: now - 3000 }),
  ]);
  Object.assign(process.env, { WS_AUTOCLEAN_SESSION_PID: String(SESSION), WS_AUTOCLEAN_MAX_WAIT_MIN: '45' });
  const result = plan({ cwd: lane, agent_transcript_path: transcriptOf('pack', [pack]) }, procs, base);
  assert.deepEqual(result.kill, []);
  assert.deepEqual(result.waiting, [5001]);
});

test('meta QA 11-26 row 41: a main-push above the session (the hook tests run in its commit) spares nothing below it', () => {
  const procs = new Map([
    row(900, 1, 'node files/scripts/main-push.mjs -m fix: x a.mjs', { cwd: repo, start: now - 3_700_000 }),
    row(901, 900, 'git commit -m fix: x -- a.mjs', { cwd: repo, start: now - 3_700_000 }),
    row(SESSION, 901, 'node --test .agents/hooks/test/subagent-cleanup.test.mjs', { cwd: repo, start: now - 3_600_000 }),
    row(7001, SESSION, 'sleep 300', { start: now - 60_000 }),
  ]);
  Object.assign(process.env, { WS_AUTOCLEAN_SESSION_PID: String(SESSION), WS_AUTOCLEAN_MAX_WAIT_MIN: '10' });
  const result = plan({ cwd: lane, agent_transcript_path: transcriptOf('under-push', ['true']) }, procs, base);
  assert.deepEqual(result.kill, [7001]);
});

test('07:46 on 11-27: a background main-push in a lane root survives the stop; the lane\'s server does not', () => {
  const push = `cd ${lane} && (WS_LANE_NAME=opus-lane node src/scripts/.kit/main-push.mjs -m "chore: x" \\\n  src/a.ts > land.log 2>&1)`;
  const procs = new Map([
    row(SESSION, 1, 'claude', { cwd: repo, start: now - 3_600_000 }),
    row(6001, SESSION, bgWrap(push), { start: now - 20 * 60_000 }),
    row(6002, 6001, bgWrap(push), { start: now - 20 * 60_000 }),
    row(6003, 6002, 'node src/scripts/.kit/main-push.mjs -m chore: x src/a.ts', { start: now - 20 * 60_000 }),
    row(6004, 6003, '/usr/bin/git commit -m chore: x', { start: now - 20 * 60_000 }),
    row(6010, SESSION, 'node node_modules/.bin/vite --port 5199', { start: now - 20 * 60_000 }),
  ]);
  Object.assign(process.env, { WS_AUTOCLEAN_SESSION_PID: String(SESSION), WS_AUTOCLEAN_MAX_WAIT_MIN: '10' });
  const result = plan({ cwd: lane, agent_transcript_path: transcriptOf('push', [push]) }, procs, base);
  assert.deepEqual(result.waiting, []);
  assert.deepEqual(result.kill, [6010]);
});

// 2026-12-16 06:55Z, agent a73fa6fd01c2940ed: Nalati's shared main checkout is a clone nested in
// shard-nalati/tmp/king-full-7/main, and lanes' worktrees sit in its .worktrees/<slug>. laneRoot took the outermost
// match, shard-nalati/tmp/king-full-7, so one lane's stop killed every other lane's compares, builds and commits.
const GIT_ENV = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_')));
const git = (...args) => assert.equal(spawnSync('git', args, { env: GIT_ENV }).status, 0, `git ${args.join(' ')}`);
const outer = join(base, 'shard-outer'), king = join(outer, 'tmp/king'), main = join(king, 'main');
const wtA = join(main, '.worktrees/a'), wtB = join(main, '.worktrees/b');
mkdirSync(main, { recursive: true });
git('init', '-q', outer);
git('init', '-q', main);
git('-C', main, '-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '--allow-empty', '-m', 'init');
git('-C', main, 'worktree', 'add', '-q', '-b', 'a', wtA);
git('-C', main, 'worktree', 'add', '-q', '-b', 'b', wtB);
mkdirSync(join(main, 'src'), { recursive: true });

test('12-16: a nested clone\'s own .worktrees/<slug> is the lane root, not the outer tmp/<x> holding the clone', () => {
  assert.equal(laneRoot(join(wtA, 'src/x.ts'), base), wtA);
  assert.equal(laneRoot(wtB, base), wtB);
  assert.equal(laneRoot(join(main, 'src'), base), king, 'in the nested clone\'s own tree: the outer root, as before');
});

test('12-16: a lane that worked in main/.worktrees/b leaves a process in main/.worktrees/a alive', () => {
  const procs = new Map([
    row(SESSION, 1, 'claude', { cwd: outer, start: now - 3_600_000 }),
    row(8001, SESSION, 'node scripts/compare.mjs', { cwd: wtA, start: now - 60_000 }),
    row(8002, 1, 'git commit -m other lane', { cwd: wtA, start: now - 60_000 }),
    row(8003, SESSION, 'sleep 300', { cwd: main, start: now - 60_000 }),
    row(8010, SESSION, 'node node_modules/.bin/vite --port 5199', { cwd: wtB, start: now - 60_000 }),
  ]);
  Object.assign(process.env, { WS_AUTOCLEAN_SESSION_PID: String(SESSION), WS_AUTOCLEAN_MAX_WAIT_MIN: '10' });
  const result = plan({ cwd: wtB, agent_transcript_path: transcriptOf('nested', [`cd ${wtB} && pnpm dev`]) }, procs, base);
  assert.deepEqual(result.roots, [wtB]);
  assert.deepEqual(result.kill, [8010]);
});
