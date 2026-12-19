#!/usr/bin/env node
// Flies the flyover's lens through the eight games and keeps picture and depth.
//
//   node src/scripts/mmo-trailer/flyover/record.mjs fly <zone ...|all> [--every 1] [--again] [--out dir]
//   node src/scripts/mmo-trailer/flyover/record.mjs scan <zone ...>     its shape from 26 sides, for clear.py
//
// The work is done by ../grid/record.mjs; light.mjs says what time of day it is
// in each room on each frame, and how near the game keeps its detail.
import { execFileSync } from 'node:child_process';
import { existsSync, linkSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fly, ZONES } from '../grid/record.mjs';
import { ROOMS } from '../layers/record.mjs';
import { Matrix4, Quaternion, Vector3 } from 'three';
import { flight } from './path.js';
import { room } from './light.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../../../..'), OVER = 1.06;
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf('--' + n); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; }, flag = (n) => { const i = args.indexOf('--' + n); if (i >= 0) args.splice(i, 1); return i >= 0; };
const every = Number(opt('every', 1)), again = flag('again'), session = opt('session', 'flyover'), base = resolve(opt('out', join(ROOT, 'tmp/mmo-trailer/flyover/layers', every > 1 ? 'draft' : 'fly'))), [what, ...list] = args;
if (!['fly', 'scan'].includes(what) || !list.length) { console.error('usage: record.mjs fly|scan <zone ...|all> [--every n] [--again] [--out dir]'); process.exit(1); }

/** round a square, to the middle: 26 places */
function around([cx, , cz]) {
  const out = []; for (const [tilt, n, d, y] of [[60, 5, 620, 60], [25, 8, 640, 90], [2, 8, 640, 110], [-25, 5, 640, 120]]) for (let k = 0; k < n; k++) {
    const a = (k + tilt / 100) / n * Math.PI * 2, e = tilt * Math.PI / 180, at = new Vector3(cx, y, cz), p = new Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(d).add(at);
    out.push({ p: p.toArray(), q: new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(p, at, new Vector3(0, 1, 0))).toArray(), fov: 48 });
  } return out;
}
const wider = (f) => ({ p: f.p, q: f.q, fov: Math.atan(Math.tan(f.fov * Math.PI / 360) * OVER) * 360 / Math.PI });
/** can anything of a square be in the picture? */
function seen({ p, q, fov }, [cx, , cz]) {
  const back = new Quaternion(...q).invert(), eye = new Vector3(...p), t = Math.tan(fov * Math.PI / 360) * 1.08, v = new Vector3();
  for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) for (let k = 0; k <= 8; k++) { v.set(cx - 250 + i * 25, -150 + k * 72, cz - 250 + j * 25).sub(eye).applyQuaternion(back); if (v.z < -1 && Math.abs(v.y) < -v.z * t && Math.abs(v.x) < -v.z * t * 16 / 9) return true; }
  return false;
}
/** the frames that were not drawn get an empty picture, so that every frame of the film has its file */
function spread(out, index, count, all) {
  for (const [dir, ext, make] of [['played', 'jpg', ['-q:v', '2']], ['depth', 'png', ['-pix_fmt', 'rgba']]]) {
    const name = (i) => join(out, dir, String(i).padStart(5, '0') + '.' + ext), none = join(out, 'none.' + ext), has = new Set(index);
    for (let k = index.length - 1; k >= 0; k--) if (index[k] !== k) renameSync(name(k), name(index[k])); // last first: none is in another's way
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=black@0:s=1920x1080,format=rgba', '-frames:v', '1', ...make, none]);
    for (let i = 0; i < count; i++) if (!has.has(i)) linkSync(none, name(i));
  }
  const file = join(out, 'camera.json'), cam = JSON.parse(readFileSync(file, 'utf8')), full = all.slice(); index.forEach((i, k) => { full[i] = cam.frames[k]; }); writeFileSync(file, JSON.stringify({ ...cam, frames: full }));
}
let bad = 0;
for (const zone of list[0] === 'all' ? Object.keys(ZONES) : list) {
  const M = ROOMS[zone], out = what === 'scan' ? resolve(base, '../scan', zone) : join(base, zone), kept = { ...ZONES[zone] }, all = what === 'scan' ? around(M.centre) : flight().filter((_, i) => i % every === 0).map(wider), on = all.map((f) => what === 'scan' || seen(f, M.centre));
  const index = all.map((_, i) => i).filter((i) => on.slice(Math.max(0, i - 2), i + 3).some(Boolean)), frames = index.map((i) => all[i]), off = M.origin.map((v, i) => v - M.centre[i] + (i === 1 ? kept.road : 0));
  const said = join(out, 'asked.json'), R = room(zone, index.map((i) => i * every), frames, what, off, M.centre), asked = JSON.stringify([frames, R.page, R.swaps]);
  if (!again && existsSync(said) && readFileSync(said, 'utf8') === asked) { console.log(`${zone}: already there`); continue; }
  ZONES[zone] = { ...kept, swaps: [...(kept.swaps ?? []), ...(R.swaps ?? [])], page: R.page };
  for (let k = 1; k <= 2; k++) { try { await fly(zone, frames, { out, session: `${session}-${zone}`, every }); spread(out, index, all.length, all); writeFileSync(said, asked); break; } catch (e) { console.error(`${zone}, try ${k}: ${e.message ?? e}`); if (k === 2) bad++; } }
}
process.exit(bad ? 1 : 0);
