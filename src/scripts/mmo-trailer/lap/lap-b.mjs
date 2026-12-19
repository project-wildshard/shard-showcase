#!/usr/bin/env node
// Makes the second half of the lap, lap frames 192 to 503 (216 is the border), and the shot after
// it, `breath`: the same rider, 90 frames more. lap-a.mjs makes the first half
// in the same way.
//
//   node src/scripts/mmo-trailer/lap/lap-b.mjs [steps] [options]
//     --takes    record the four heroes (each once more without its hero)
//     --restyle  draw their light again with layers/light.json, then join
//     --sheets   write borders/lap-4..7-*.json from the recordings
//     --join     the borders           --breath  the shot after the lap
//     --clip     the silent film of both
//     (no step named: all but --restyle)
//     --only lap-5        one border, or with --takes one take (leap, reef, wild, charge)
//     --frames 280-300    lap frames   --every 1   --sub 12   --out <dir> a try, beside the real ones
//
// lap-4 begins in Brasscap: `vault` is the gallop lap-a.mjs records, with a leap at its end. Run that first.
// One lens for the whole way, in lap frames (0 is film frame 1440): LENS.
// Run it from the top of the repo.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { browser } from '../layers/record.mjs';
import { serve } from '../layers/serve.mjs';
import { take } from './take.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../../../..'), LAP = join(ROOT, 'tmp/mmo-trailer/lap'), SHOTS = join(ROOT, 'tmp/mmo-trailer/shots');
const text = (f) => readFileSync(f, 'utf8'), json = (f) => JSON.parse(text(f)), src = (f) => text(join(HERE, 'page', f)), id = (n) => String(n).padStart(5, '0');
const { values: o } = parseArgs({ options: { ...Object.fromEntries(['takes', 'restyle', 'sheets', 'join', 'breath', 'clip'].map((k) => [k, { type: 'boolean' }])), only: { type: 'string' }, frames: { type: 'string' }, every: { type: 'string', default: '1' }, sub: { type: 'string', default: '12' }, out: { type: 'string' }, session: { type: 'string', default: 'mt12b' } } });
const all = !(o.takes || o.restyle || o.sheets || o.join || o.breath || o.clip), FIRST = 192, END = 504, BREATH = 90; // lap-a.mjs makes 192-215 too, but without Sky Reach's wall in them: these go over its own

// ------------------------------------------------------------------ the lens
const TALL = 1.75, AT = [216, 288, 360, 432]; // the lap frames on which the traveller is between two walls
/** metres from the bottom of the picture to the top, and from the traveller's feet to the lens */
const HIGH = [[192, 5.2], [203, 5.2], [213, 4.6], [222, 3.5], [235, 3.5], [246, 4.1], [256, 4.1], [274, 5.2], [298, 5.2], [304, 5.6], [316, 6.8], [328, 6.8], [346, 5.2], [442, 5.2], [462, 4.35], [498, 4.35], [526, 4.3], [552, 3.7], [590, 3.35]];
const EYE = [[200, 1.3], [213, 1.95], [221, 1.5], [232, 1.15], [256, 1.1], [274, 0.95], [316, 0.9], [328, 0.9], [340, 0.62], [346, 0.62], [360, 1.15], [370, 1.15], [388, 1.3], [442, 1.3], [462, 1.45], [498, 1.45], [526, 1.4], [552, 1.1], [590, 0.95]];
const FALL = [[212, 0.02], [217, 0.06], [224, 0.42], [231, 0.72], [238, 0.80]]; // the same for `leap` alone: she comes in over our heads where the horse was, and falls through the picture
const LENS = {
  fov: 32, up: 0.5, at: [[504, 0.465], [548, 0.38], [590, 0.36]],
  ahead: [[192, 24], ...AT.flatMap((b, i) => [[b + 10, 24], [b + 28, 40], ...(i < 3 ? [[b + 40, 40], [b + 58, 24]] : [])])],
  fill: HIGH.map(([f, v]) => [f, TALL / v]), rise: EYE.map(([f, v]) => [f, v - TALL / 2]),
};
const shift = (keys, by) => (Array.isArray(keys) ? keys.map(([f, v]) => [f - by, v]) : keys);

// ----------------------------------------------------------------- the takes
// start: the lap frame on which the take begins; speed: the game's clock against the film's, in lap frames
const TAKES = {
  vault: { in: 'lap-4-vault', zone: 'brasscap', start: 118, frames: 134, cross: 216, jump: 203 }, // lap-a.mjs's gallop once more, from its own first frame
  leap: { in: 'lap-4-sky-reach', zone: 'sky-reach', start: 192, frames: 120, cross: 216, speed: [[270, 1], [281, 0.42], [295, 0.42], [305, 1]] },
  reef: { in: 'lap-5-driftwood', zone: 'driftwood', start: 264, frames: 120, cross: 288 },
  wild: { in: 'lap-6-nalati', zone: 'nalati', start: 336, frames: 120, cross: 360 },
  charge: { in: 'lap-7-mossgate', zone: 'mossgate', start: 408, frames: END + BREATH + 2 - 408, cross: 432 },
};
new Function(src('path.js'))(); const table = {}; new Function('window', text(join(HERE, '../layers/page/rooms.js')) + '\n' + src('zones-b.js'))(table); // the ways are written where the takes are
const sheetOf = (name) => {
  const { in: _, start, cross, speed, jump, ...t } = TAKES[name], z = table.MMO_ZONES[t.zone].takes[name], rim = name === 'vault' && json(join(HERE, 'borders/lap-3-brasscap.json')).takes.rim;
  const own = name === 'leap' ? { ...LENS, rise: [...FALL, ...EYE.filter(([f]) => f > 238)].map(([f, v]) => [f, v - TALL / 2]) } : LENS;
  return { ...(rim && { from: rim.from, bones: rim.bones, pace: rim.pace.map(([f, v]) => [f + rim.start - start, v]), jump: jump - start }), ...t, base: name, defs: rim ? ['zones-a.js', 'zones-b.js'] : name === 'reef' ? ['skimmer.js', 'zones-b.js'] : 'zones-b.js', way: rim ? rim.way : z.way, soft: z.soft, tall: TALL, start, cross: cross - start, edge: { at: [0, 0, 0], dir: [0, -1] }, ...(speed && { speed: shift(speed, start) }), lens: Object.fromEntries(Object.entries(own).map(([k, v]) => [k, shift(v, start)])) };
};
const folder = (name) => join(LAP, TAKES[name].in, name);

// --------------------------------------------------------------- the borders
/** the frames on which a take's hero touches a wall `at` metres in, and has left it. reach: what stands out past the bones, before and behind */
const touch = (dir, way, cross, at, [front, back]) => {
  const F = json(join(dir, 'take.json')).frames, l = Math.hypot(...way), x = (p) => ((p[0] - F[cross].world[0]) * way[0] + (p[2] - F[cross].world[2]) * way[1]) / l, ends = F.map((f) => { const b = [f.world, ...Object.values(f.bones ?? {})].map(x); return [Math.max(...b) + front, Math.min(...b) - back]; });
  return [ends.findIndex((e) => e[0] >= at), ends.findIndex((e) => e[1] > at)];
};
const REACH = { vault: [1.2, 1.1], leap: [0.3, 0.3], reef: [1.3, 1.6], wild: [1.2, 1.1], charge: [0.9, 0.8] };
const SEA = { lift: 1.3, risen: [[300, 0], [312, 1], [336, 1], [344, 0]] }; // under the water a rider in his own colours is nearly as pale as the sand
const MID = 72; // every sheet counts its own frames: the traveller is between the walls on this one
const old = (name, at) => { // a take as the world that is left
  const s = sheetOf(name); return { dir: folder(name), start: s.start, sheet: { ...s, cross: at - s.start } };
};
const BORDERS = {
  'lap-4-sky-reach': { from: 'vault', to: 'leap', at: 216, turn: -1.5, hop: true, air: [[215, 0], [219, 0.8], [226, 1], [234, 0.7], [242, 0]], after: ['air.js'], enter: [191, 199], drawn: [214, 225], range: [192, 251], tints: [[1, 0.6, 0.42], [0.82, 0.72, 1]], power: 0.6, oldWorld: { clear: 30, haze: [0.30, 0.10, 0.14] }, newWorld: { clear: 1e5 },
    spill: [{ wall: 0, from: -12, to: 5, n: 380, tints: [[1, 0.9, 0.72], [1, 1, 1], [1, 0.78, 0.5]], up: [-1.6, 4.2], v: [-15, -7], lift: [0.2, 2.6], side: 1.6, fall: -0.6, drag: 0.8, life: [10, 22], size: [0.7, 1.7], bright: 0.9, trail: 2.4 }] }, // the wind off the rim
  'lap-5-driftwood': { from: 'leap', to: 'reef', at: 288, range: [252, 323], tints: [[0.35, 0.82, 1], [0.2, 0.74, 0.95]], oldWorld: { clear: 5.5, haze: [0.16, 0.13, 0.30] }, newWorld: { clear: 1e5, ...SEA }, fall: 14, turn: -2, drawn: [288, 299], after: ['water.js'], // the old sky is gone by the time the lens is under
    spill: [{ wall: 0, from: -10, to: 6, n: 1500, tints: [[0.75, 0.95, 1], [1, 1, 1], [0.45, 0.85, 1]], up: [-1.6, 2.6], v: [-10, -2], lift: [0.8, 6], side: 2.6, fall: 9, drag: 1, life: [12, 30], size: [3, 9], bright: 2.6, trail: 0.45 }, // the sea comes through first, as spray
      { wall: 1, from: -4, to: 8, n: 1100, tints: [[0.75, 0.95, 1], [1, 1, 1]], up: [-1, 2.6], v: [-6, 3], lift: [0.8, 5.5], side: 2.6, fall: 9, drag: 1, life: [12, 28], size: [3, 8], bright: 2.4, trail: 0.45 }] },
  'lap-6-nalati': { from: 'reef', to: 'wild', at: 360, turn: -1.5, change: 4.5, walls: [-4, 2], range: [324, 395], tints: [[0.72, 0.95, 0.62], [1, 0.9, 0.55]], shutter: 0.3, after: ['water.js'], oldWorld: { clear: 5.5, haze: [0.02, 0.16, 0.36], ...SEA }, newWorld: { clear: 1e5 },
    spill: [{ wall: 1, from: -2, to: 12, n: 1300, tints: [[0.8, 0.96, 1], [1, 1, 1], [0.55, 0.85, 1]], up: [-0.4, 2.6], v: [-1, 8], lift: [0.8, 5], side: 2.8, fall: 9, drag: 1, life: [12, 30], size: [2.6, 7], bright: 2.2, trail: 0.45 }] }, // he lands with the sea still on him
  'lap-7-mossgate': { from: 'wild', to: 'charge', at: 432, turn: -1, range: [396, END - 1], tints: [[1, 0.62, 0.78], [1, 0.82, 0.5]], shutter: 0.3, oldWorld: { clear: 16, haze: [0.13, 0.17, 0.15] }, newWorld: { clear: 1e5 },
    spill: [{ wall: 0, from: -14, to: 6, n: 1000, tints: [[1, 0.42, 0.68], [1, 0.62, 0.82], [1, 0.82, 0.35], [0.75, 0.55, 1]], up: [0, 3.2], v: [-8, -2.5], lift: [0.1, 1.8], side: 2, fall: 0.9, drag: 1, life: [16, 38], size: [3.5, 9], bright: 2, trail: 0.35 }, // petals
      { wall: 1, from: -6, to: 10, n: 700, tints: [[1, 0.42, 0.68], [1, 0.62, 0.82], [1, 0.82, 0.35]], up: [0, 3], v: [-4, 5], lift: [0.2, 2], side: 2, fall: 0.9, drag: 1, life: [16, 34], size: [3.5, 8], bright: 1.8, trail: 0.35 }] },
};
/** how far over the old ground a take's hero is: one lens height over it for both of them, whatever each does */
const hops = (name) => { const s = TAKES[name], eye = globalThis.LAP_PATH.line; return json(join(folder(name), 'camera-border.json')).frames.map((c, i) => (i + s.start < 200 ? 0 : eye(EYE, i + s.start) - c.p[1])); };
const sheet = (name) => {
  const B = BORDERS[name], O = old(B.from, B.at), N = sheetOf(B.to), by = MID - B.at, f = (n) => n + by, own = (w) => (w.risen ? { ...w, risen: shift(w.risen, -by) } : w), on = B.walls ?? [-2, 2]; // where the walls stand, in metres from the middle
  const w = [touch(O.dir, O.sheet.way, O.sheet.cross, on[0], REACH[B.from]).map((n) => f(n + O.start)), touch(folder(B.to), N.way, N.cross, on[1], REACH[B.to]).map((n) => f(n + N.start))], last = w[1][1];
  return {
    about: `${O.sheet.zone} into ${N.zone}: ${MID} is lap frame ${B.at}. Written by lap-b.mjs.`, hit: w[0][0], half: MID, mid: MID + (B.turn ?? 0), through: last, sparkGone: last + 14, shutter: B.shutter ?? 0.5, startsAt: 1440 - by, lit: [[w[0][0], 0], [w[0][0] + 4, 1], [last, 1], [last + 14, 0]], ...(B.fall && { fall: B.fall }),
    ...(B.air && { air: shift(B.air, -by) }),
    takes: { [B.from]: { ...O.sheet, start: f(O.start) }, [B.to]: { ...N, start: f(N.start) }, ...(B.hop && Object.fromEntries([[B.from, { ...O.sheet, start: f(O.start), hop: hops(B.from) }], [B.to, { ...N, start: f(N.start), hop: hops(B.to) }]])) }, camera: [B.from, B.to],
    worlds: [{ take: B.from, body: B.from, as: 'played', ground: false, ...own(B.oldWorld) }, { strip: 'air', body: [B.from, B.to], as: 'light', ground: false, change: B.change ?? 4 }, { take: B.to, body: B.to, as: 'played', ground: false, ...own(B.newWorld) }],
    walls: w.map(([hit, through], i) => ({ at: on[i], hit, through, height: 400, drawn: B.drawn ? B.drawn.map(f) : [last + 1, last + 14], ...(B.enter && { enter: B.enter.map(f) }), tint: B.tints[i], power: B.power ?? 0.85 })),
    sunlight: [0, 0, 0], noBack: [1], ring: 0.2, near: 3, flash: 0.45, spill: B.spill.map(({ wall, from, to, ...s }) => ({ ...s, wall, from: w[wall][0] + from, to: w[wall][1] + to })),
  };
};

const link = (to, at) => { rmSync(at, { recursive: true, force: true }); symlinkSync(relative(dirname(at), to), at); };
/** one recording serves two borders: the second has its pictures by links, and the lens counted from its own wall */
const share = (from, to, way, cross) => {
  mkdirSync(to, { recursive: true }); for (const l of readdirSync(from)) if (l !== 'camera-border.json') link(join(from, l), join(to, l));
  const L = json(join(from, 'camera-border.json')), F = json(join(from, 'take.json')).frames, l = Math.hypot(...way), A = F[L.cross].world, B = F[cross].world;
  const d = [(B[0] - A[0]) * way[0] / l + (B[2] - A[2]) * way[1] / l, -(B[0] - A[0]) * way[1] / l + (B[2] - A[2]) * way[0] / l], [x, z] = L.dir, on = [x * d[0] - z * d[1], z * d[0] + x * d[1]]; // how far on, and how far aside
  writeFileSync(join(to, 'camera-border.json'), JSON.stringify({ ...L, cross, frames: L.frames.map((c) => ({ ...c, p: [c.p[0] - on[0], c.p[1], c.p[2] - on[1]] })) }));
};
/** a page with the rig in it, for as long as `work` needs it */
const page = async (put, scripts, work) => {
  mkdirSync(put, { recursive: true }); const site = await serve(ROOT, put), p = await browser(o.session + '-join');
  try {
    await p.P.open(`${site.url}/__mmo/blank`); await p.P.eval(scripts.join('\n') + '\n1');
    await work(async (code) => { const r = await p.P.eval(`(async () => { try { return { ok: ${code} }; } catch (e) { return { error: String(e && e.stack || e) }; } })()`, 300000); if (r.error) throw new Error(r.error); return r.ok; });
  } finally { await p.close(); site.close(); }
};

// --------------------------------------------------------------------- work
if (all || o.takes) for (const name of Object.keys(TAKES)) if (!o.only || o.only === name) for (const bare of [false, true]) await take({ ...sheetOf(name), take: name }, { bare, session: o.session, out: folder(name) });
if ((all || o.takes) && (!o.only || o.only === 'reef')) execFileSync('python3', [join(HERE, 'sea.py'), folder('reef')], { stdio: 'inherit' });
if (o.restyle) for (const name of Object.keys(TAKES)) execFileSync('node', [join(HERE, '../layers/record.mjs'), '--restyle', folder(name), '--session', o.session], { stdio: 'inherit' });
if (all || o.sheets || o.takes) for (const name of Object.keys(BORDERS)) {
  try { writeFileSync(join(HERE, 'borders', name + '.json'), JSON.stringify(sheet(name), (_, v) => (typeof v === 'number' ? +v.toFixed(4) : v), 1).replace(/\[\s+(-?[\d.]+(?:,\s+-?[\d.]+)*)\s+\]/g, (_, v) => `[${v.replace(/\s+/g, ' ')}]`) + '\n'); } catch (e) { if (e.code !== 'ENOENT') throw e; console.log(`${name}: not recorded yet (${relative(ROOT, e.path)})`); }
}
/** frames `list` of a border, under the lap's own numbers less `less` */
const joined = async (name, list, out, less = 0, after = []) => {
  const B = BORDERS[name], by = MID - B.at, work = join(LAP, name), put = join(work, 'joined'), S = json(join(HERE, 'borders', name + '.json')), O = old(B.from, B.at), t0 = Date.now(), chain = {};
  share(O.dir, join(work, B.from), O.sheet.way, O.sheet.cross); new Function('globalThis', src('chain.js') + '\n' + src('form.js'))(chain);
  await page(put, [src('path.js'), src('glsl.js'), src('chain.js'), src('form.js'), chain.LAP_CHAIN.border(src('border.js')), ...after.map(src)], async (run) => {
    await run(`await LAP.setup(${JSON.stringify(S)}, ${JSON.stringify(relative(ROOT, work))}, ${Number(o.sub)})`);
    for (const f of list) await run(`await LAP.frame(${f + by})`);
  });
  mkdirSync(out, { recursive: true }); for (const f of list) copyFileSync(join(put, id(f + by) + '.jpg'), join(out, id(f - less) + '.jpg'));
  console.log(`${name}: ${list.length} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s: ${out}`);
};
const [a, b = a] = (o.frames ?? `${FIRST}-${END + BREATH}`).split('-').map(Number);
const frames = (lo, hi) => { const l = []; for (let f = Math.max(a, lo); f <= Math.min(b, hi); f += Number(o.every)) l.push(f); return l; };
if (all || o.join || o.restyle) for (const [name, B] of Object.entries(BORDERS)) { const list = frames(...B.range); if (list.length && (!o.only || name.startsWith(o.only))) await joined(name, list, resolve(o.out ?? join(SHOTS, 'lap')), 0, B.after); }
if (all || o.breath || o.restyle) { const list = frames(END, END + BREATH - 1); if (list.length) await joined('lap-7-mossgate', list, resolve(o.out ?? join(SHOTS, 'breath')), END, ['breath.js']); }
if (all || o.clip || o.restyle) {
  const film = join(ROOT, 'tmp/mmo-trailer/mt12b/lap-b.mp4'), list = join(ROOT, 'tmp/mmo-trailer/mt12b/lap-b.txt'); mkdirSync(dirname(film), { recursive: true });
  const all = [...Array.from({ length: END - FIRST }, (_, i) => join(SHOTS, 'lap', id(FIRST + i) + '.jpg')), ...Array.from({ length: BREATH }, (_, i) => join(SHOTS, 'breath', id(i) + '.jpg'))];
  writeFileSync(list, all.map((f) => `file '${f}'\nduration ${1 / 30}`).join('\n'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-r', '30', '-i', list, '-c:v', 'libx264', '-crf', '14', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', film]); console.log(film);
}
