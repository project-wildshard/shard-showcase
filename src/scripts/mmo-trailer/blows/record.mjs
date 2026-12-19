#!/usr/bin/env node
// Records the takes of the five fights (takes/<zone>.js) with the layer recorder.
//
//   node src/scripts/mmo-trailer/blows/record.mjs <zone ...|all> [options]
//     --layers played           what to keep (default played,light,mask: all from one play)
//     --frames 80               recorded frames: 6 before the fight, its 72, 2 after
//     --session mt14            the browser session
//     --file f.js             another take to play in the zone's place, for looking round a room
//     --out dir                 default tmp/mmo-trailer/mt14/takes
//
// A take is written inside its room's own trailer shots: the room's shots.js is
// read again with the take at its end, so the take can use that file's private
// staging verbs (fight, cue, arena, ...) without a change to the room.
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openRoom, ROOMS } from '../layers/record.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../../../..');
const src = (...p) => readFileSync(join(...p), 'utf8');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; };
const layers = opt('layers', 'played,light,mask').split(','), frames = Number(opt('frames', 80)), session = opt('session', 'mt14');
const base = resolve(opt('out', join(ROOT, 'tmp/mmo-trailer/mt14/takes')));
const file = opt('file', '');
const zones = args[0] === 'all' ? JSON.parse(src(HERE, 'edit.json')).fights.map((f) => f.zone) : args;
if (!zones.length) { console.error('usage: record.mjs <zone ...|all> [--layers played] [--frames 80]'); process.exit(1); }

for (const zone of zones) {
  const out = join(base, zone), take = src(file || join(HERE, 'takes', zone + '.js')), want = Object.fromEntries(layers.map((l) => [l, true]));
  mkdirSync(out, { recursive: true });
  for (const l of ['played', 'light', 'mask', 'seen', 'lit', 'normal']) rmSync(join(out, l), { recursive: true, force: true });
  // a take borrows the shader text changes of one of the recorder's own takes: "// swaps: <take>"
  const room = await openRoom(zone, { session, out, take: take.match(/^\/\/ swaps: (\S+)/m)?.[1] ?? 'blow' });
  try {
    const t0 = Date.now();
    await room.load();
    const shots = src(ROOT, 'tmp/mmo-trailer/rooms', ROOMS[zone].room, 'tools/media/trailer/shots.js'), end = shots.lastIndexOf('})();');
    await room.P.eval(`${src(HERE, 'kit.js')}\n${shots.slice(0, end)}\n;{ const ZONE = window.MMO_ZONES[${JSON.stringify(zone)}], B = window.BLOW, HIT = B.HIT;\n${take}\n}\n${shots.slice(end)}\n1`);
    const o = { zone, take: 'blow', dir: '.', frames, want, look: JSON.parse(src(HERE, '../layers/light.json')), offset: room.offset, camera: null };
    // an error in a take stops the game's clock, and the recording would wait for ever
    let watch; const stuck = new Promise((_, no) => { let n = 0; watch = setInterval(() => { if (room.errors.some((e) => /Error/.test(e)) && ++n > 15) no(new Error('page: ' + [...new Set(room.errors)].slice(0, 5).join('\n'))); }, 2000); });
    const r = await Promise.race([stuck, room.P.eval(`MMO_REC.run(${JSON.stringify(o)}).catch((e) => ({ error: String(e && e.stack || e) }))`, 900000)]).finally(() => clearInterval(watch));
    if (r.error) throw new Error(r.error + (room.errors.length ? '\npage: ' + room.errors.slice(0, 5).join('\n') : ''));
    console.log(`${zone}: ${r.frames} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s ${r.log.join(' ; ').slice(0, 1500)}`);
    if (room.errors.length) console.log(`page errors (${room.errors.length}): ${[...new Set(room.errors)].slice(0, 4).join(' | ').slice(0, 900)}`);
  } finally { await room.close(zone === zones.at(-1) && opt('keep', '') === ''); }
}
