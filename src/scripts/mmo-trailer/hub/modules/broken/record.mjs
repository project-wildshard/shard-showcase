#!/usr/bin/env node
// Flies the lens of `walk-in` through the two rooms that stand behind the torn
// village, each from where that room's square is moved to (./score.js).
//
//   node src/scripts/mmo-trailer/hub/render.mjs walk-in --write-camera tmp/mmo-trailer/mt7/walk-in.camera.json --session <name>
//   node src/scripts/mmo-trailer/hub/modules/broken/record.mjs tmp/mmo-trailer/mt7/walk-in.camera.json tmp/mmo-trailer/mt7/layers/walk-in [--every n] [--session name]
//
// Again after every change of the lens or of LANDS.
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fly } from '../../../grid/record.mjs';
import { ROOMS } from '../../../layers/record.mjs';
import { LANDS } from './score.js';

const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : args.splice(i, 2)[1]; };
const every = Number(opt('every', 1)), session = opt('session', 'mt7'), [path, out] = args, frames = JSON.parse(readFileSync(resolve(path), 'utf8')).frames.filter((_, i) => i % every === 0);
for (const { zone, at, lift } of LANDS) {
  const [x, , z] = ROOMS[zone].centre, move = [x - at[0], -lift, z - at[1]];
  await fly(zone, frames.map((f) => ({ ...f, p: f.p.map((v, i) => v + move[i]) })), { out: join(resolve(out), zone), session: `${session}-${zone}`, every });
}
