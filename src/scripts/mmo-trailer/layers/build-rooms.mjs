#!/usr/bin/env node
// Exports each room's pinned commit (rooms.json) into tmp/mmo-trailer/rooms/<room>,
// links the clean room's node_modules and builds it. A copy that is already
// built is left alone: other lanes record from it too. The clean rooms
// themselves are only read.
//
//   node src/scripts/mmo-trailer/layers/build-rooms.mjs [zone ...]
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../../../..');
const DEMOS = process.env.GAME_DEMOS || join(homedir(), 'projects/game-demos');
const ROOMS = JSON.parse(readFileSync(join(HERE, 'rooms.json'), 'utf8'));
const only = process.argv.slice(2);

let failed = 0;
for (const [zone, r] of Object.entries(ROOMS)) {
  if (only.length && !only.includes(zone)) continue;
  const from = join(DEMOS, r.room), to = join(ROOT, 'tmp/mmo-trailer/rooms', r.room);
  if (existsSync(join(to, 'dist/index.html'))) { console.log(`${zone}: built already`); continue; }
  mkdirSync(to, { recursive: true });
  const tar = execFileSync('git', ['-C', from, 'archive', r.commit], { maxBuffer: 2 ** 32 - 1 });
  execFileSync('tar', ['-x', '-C', to], { input: tar });
  if (!existsSync(join(to, 'node_modules'))) symlinkSync(join(from, 'node_modules'), join(to, 'node_modules'));
  // a room may bake files first (Brasscap's terrain is not in git)
  if (JSON.parse(readFileSync(join(to, 'package.json'), 'utf8')).scripts?.prebuild) execFileSync('npm', ['run', 'prebuild'], { cwd: to, stdio: 'ignore' });
  const b = spawnSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build'], { cwd: to, encoding: 'utf8', maxBuffer: 1 << 26 });
  writeFileSync(join(to, 'build.log'), (b.stdout || '') + (b.stderr || ''));
  if (b.status !== 0) failed++;
  console.log(`${zone}: ${r.room}@${r.commit} ${b.status === 0 ? 'built' : 'FAILED, see ' + join(to, 'build.log')}`);
}
process.exit(failed ? 1 : 0);
