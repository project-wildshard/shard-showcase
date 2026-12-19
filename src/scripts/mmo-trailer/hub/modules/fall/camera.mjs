#!/usr/bin/env node
// Writes the lenses the fall's land is flown with, one file for each zone, for
// ../../../grid/record.mjs. All stand where the fall's own lens stands, but each
// looks straight at its square and fills the picture with it, as long as that is
// narrower than the fall's own view: so a square 250 pixels wide in the shot is
// recorded 1,000 pixels wide, and fine things do not break up into dots.
//
//   node src/scripts/mmo-trailer/hub/modules/fall/camera.mjs <folder>
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Matrix4, Quaternion, Vector3 } from 'three';
import { ZONES } from '../grid/zones.js';
import { wide } from './score.js';

const out = process.argv[2];
if (!out) { console.error('usage: camera.mjs <folder>'); process.exit(1); }
mkdirSync(out, { recursive: true });

/** straight at a square: the angle that holds all of it, from under its cliffs to its highest peak */
function at(view, [cx, cz]) {
  const p = new Vector3(...view.p), up = new Vector3(0, 1, 0).applyQuaternion(new Quaternion(...view.q)), q = new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(p, new Vector3(cx, 20, cz), up)), back = q.clone().invert();
  let t = 0; for (const x of [-268, 268]) for (const y of [-150, 270]) for (const z of [-268, 268]) { const v = new Vector3(cx + x, y, cz + z).sub(p).applyQuaternion(back); t = v.z > -20 ? 99 : Math.max(t, Math.abs(v.y / v.z), Math.abs(v.x / v.z) * 9 / 16); }
  const fov = 2 * Math.atan(t * 1.02) * 180 / Math.PI;
  return fov < view.fov ? { p: view.p, q: q.toArray(), fov } : view;
}
for (const Z of ZONES) {
  const frames = [...Array(144)].map((_, f) => at(wide(f), Z.centre));
  writeFileSync(join(out, Z.zone + '.json'), JSON.stringify({ fps: 30, frames }));
  console.log(Z.zone, [0, 57, 79, 100, 110, 120, 126].map((f) => `${f}: ${frames[f].fov.toFixed(1)}`).join('  '));
}
