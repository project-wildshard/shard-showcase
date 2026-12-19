#!/usr/bin/env node
// The spirit between two heroes takes their own bodies' poses: hers, then, over
// the frames of the change, his. Reads the bones a sheet's page file wrote
// while the paths were played (path-<zone>/bones.json) and puts the poses into
// camera.json as the stride that ../hub/modules/runner reads.
//   node src/scripts/mmo-trailer/world/bodies.mjs <sheet> <layers folder>
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [name, dir] = process.argv.slice(2), base = resolve(dir), file = join(base, 'camera.json'), read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const sheet = (await import(join(dirname(fileURLToPath(import.meta.url)), 'sheets', name + '.mjs'))).default, C = sheet.change, over = C.over ?? [-2, 6];
/** the runner's joint: the bone of these rigs that stands there (the second, where a rig has no such bone) */
const BONES = { hips: ['hips'], chest: ['chest', 'spine'], head: ['head'], ...Object.fromEntries(['L', 'R'].flatMap((s) => [['upper' + s, ['arm' + s]], ['elbow' + s, ['fore' + s]], ['hand' + s, ['hand' + s]], ['thigh' + s, ['leg' + s]], ['knee' + s, ['shin' + s]], ['foot' + s, ['foot' + s]]])) };
const [a, b] = sheet.heroes.map((h) => read(join(base, `path-${h.zone}`, 'bones.json'))), from = a[C.frame - 2].at, to = a[C.frame + 2].at, yaw = C.yaw ?? Math.atan2(to[0] - from[0], to[2] - from[2]) * 180 / Math.PI, s = Math.sin(yaw * Math.PI / 180), c = Math.cos(yaw * Math.PI / 180);
const turn = (v) => [v[0] * c - v[2] * s, v[1], v[0] * s + v[2] * c], norm = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); }, dot = (p, q) => p.reduce((n, v, i) => n + v * q[i], 0), cross = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
const pose = (set, f, size) => { const F = set[Math.max(0, Math.min(set.length - 1, f))]; return Object.fromEntries(Object.entries(BONES).map(([j, names]) => { const v = F.joints[names.find((n) => F.joints[n])]; return [j, [turn(v.slice(0, 3)).map((x) => x * size), ...[3, 6, 9].map((i) => turn(v.slice(i, i + 3)))]]; })); };
const joints = (f) => {
  const t = Math.max(0, Math.min(1, (f - C.frame - over[0]) / (over[1] - over[0]))), k = t * t * (3 - 2 * t), [p, q] = [pose(a, f, sheet.heroes[0].size ?? 1), pose(b, f, sheet.heroes[1].size ?? 1)];
  return Object.fromEntries(Object.keys(p).map((j) => { const m = p[j].map((v, i) => v.map((x, n) => x + (q[j][i][n] - x) * k)), x = norm(m[1]), y = norm(m[2].map((v, i) => v - x[i] * dot(m[2], x))); return [j, [...m[0], ...x, ...y, ...cross(x, y)].map((v) => +v.toFixed(4))]; }));
};
const cam = read(file); cam.stride = { yaw, frames: Array.from({ length: C.frame + 24 }, (_, f) => ({ at: cam.walk[f < C.frame ? 0 : 1][f], joints: joints(f) })) }; writeFileSync(file, JSON.stringify(cam));
console.log(`spirit: ${cam.stride.frames.length} poses, running ${yaw.toFixed(1)} degrees`);
