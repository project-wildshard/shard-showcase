#!/usr/bin/env node
// Makes the first half of the lap: lap frames 0 to 191, and the last 24 frames
// of border-1 again, because the first wall is already in them. Brasscap's take
// runs on to 251: lap-b.mjs makes 192 on from it.
//
//   node src/scripts/mmo-trailer/lap/lap-a.mjs [steps] [options]
//     --takes    record the three heroes (each once more without its hero)
//     --show     print the takes' sheets, and do nothing
//     --restyle  draw their light again with layers/light.json, then join
//     --sheets   write borders/lap-1..3-*.json from the recordings
//     --join     the borders           --clip  the silent film
//     (no step named: all but --restyle)
//     --only lap-2        one border, or with --takes one take (wire, razor, rim)
//     --frames=-24:35     lap frames   --every 1   --sub 12   --out <dir> a try, beside the real ones
//
// One lens for the whole way, in lap frames (0 is film frame 1440): LENS.
// Run it from the top of the repo.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { browser } from '../layers/record.mjs';
import { serve } from '../layers/serve.mjs';
import { take } from './take.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../../../..'), LAP = join(ROOT, 'tmp/mmo-trailer/lap'), SHOTS = join(ROOT, 'tmp/mmo-trailer/shots');
const json = (f) => JSON.parse(readFileSync(f, 'utf8')), src = (f) => readFileSync(join(HERE, 'page', f), 'utf8');
const { values: o } = parseArgs({ options: { takes: { type: 'boolean' }, restyle: { type: 'boolean' }, sheets: { type: 'boolean' }, join: { type: 'boolean' }, clip: { type: 'boolean' }, show: { type: 'boolean' }, only: { type: 'string' }, frames: { type: 'string' }, every: { type: 'string', default: '1' }, sub: { type: 'string', default: '12' }, out: { type: 'string' }, session: { type: 'string', default: 'mt12a' } } });
const all = !(o.takes || o.restyle || o.sheets || o.join || o.clip || o.show);

// the height of the picture is 1.75 m / fill: 3.5 m on foot, 5.2 m for the horse
const LENS = {
  fov: 32, at: 0.465, up: 0.5,
  ahead: [[0, 40], [38, 40], [56, 24], [82, 24], [100, 40], [110, 40], [128, 24], [154, 24], [168, 40], [174, 40], [192, 24], [226, 24], [244, 40]],
  fill: [[0, 0.5], [104, 0.5], [130, 0.3365]], rise: [[0, 0], [104, 0], [130, 0.425]],
};
// metres a second on the film, in lap frames: both sides of a wall go by at one speed
const PACE = [[-24, 7.6], [8, 7.8], [30, 11], [50, 10.5], [64, 9], [80, 9], [100, 11.5], [124, 11.5], [140, 12], [252, 12.4]];
const shift = (keys, by) => (Array.isArray(keys) ? keys.map(([f, v]) => [f - by, v]) : keys);

// start: the lap frame on which the take begins; cross: the lap frame on which its hero is between the walls it comes in by
const TAKES = {
  wire: { in: 'lap-1-cratefall', zone: 'cratefall', start: -24, frames: 126, cross: 0, way: [0.124, 0.992], from: -66, soft: 1, moves: { swing: [[-24, 0.1], [0, 0.1], [18, -0.30], [36, 0.16], [54, -0.34], [68, 0.05], [80, 0]], twist: [[14, 0], [30, -0.5], [48, -0.4], [64, 0]], look: [[16, 0], [27, -0.9], [44, -0.9], [54, -0.2], [64, 0]], nod: [[18, 0], [30, -0.12], [48, -0.12], [64, 0]] } },
  razor: { in: 'lap-2-signal-dunes', zone: 'signal-dunes', start: 46, frames: 126, cross: 72, way: [1, 0], from: [-167, 160], edgeAt: [-148.5, 160], soft: 0.9, moves: { carve: [[72, 0], [88, 0], [100, -2], [116, -1.6], [127, 0.8], [136, 0.2], [146, 0]], tuck: [[72, 0.1], [88, 0.1], [95, 0.45], [104, 0], [118, 0], [126, 0.35], [136, 0.1]], turn: [[88, 0], [102, -0.4], [116, -0.3], [128, 0.1], [140, 0]], look: [[90, 0], [99, -0.9], [115, -0.9], [123, 0], [140, 0]], nod: [[90, 0], [100, -0.1], [115, -0.1], [123, 0]] } },
  rim: { in: 'lap-3-brasscap', zone: 'brasscap', start: 118, frames: 134, cross: 144, way: [-0.788, -0.616], from: [134, 124], bones: ['head', 'chest', 'handL', 'handR', 'flp', 'frp', 'hlp', 'hrp', 'tail3'] },
};
const sheetOf = (name) => {
  const { in: _, start, cross, moves, ...t } = TAKES[name];
  return { ...t, base: name, defs: 'zones-a.js', tall: 1.75, start, cross: cross - start, edge: { at: [0, 0, 0], dir: [0, -1] }, pace: shift(PACE, start), moves: moves && Object.fromEntries(Object.entries(moves).map(([k, v]) => [k, shift(v, start)])), lens: Object.fromEntries(Object.entries(LENS).map(([k, v]) => [k, shift(v, start)])) };
};
const folder = (name) => join(LAP, TAKES[name].in, name);

/** the frames on which a take's hero touches a wall `at` metres in, and has left it: [first, last]. reach: what stands out past the bones, before and behind */
const touch = (dir, way, cross, at, [front, back]) => {
  const F = json(join(dir, 'take.json')).frames, l = Math.hypot(...way), x = (p) => ((p[0] - F[cross].world[0]) * way[0] + (p[2] - F[cross].world[2]) * way[1]) / l, ends = F.map((f) => { const b = [f.world, ...Object.values(f.bones ?? {})].map(x); return [Math.max(...b) + front, Math.min(...b) - back]; });
  const hit = ends.findIndex((e) => e[0] >= at), through = ends.findIndex((e) => e[1] > at);
  if (hit < 1 || through <= hit || through - hit > 14) throw new Error(`${dir}: its hero doesn't cross the wall at ${at} m cleanly (touches on ${hit}, through on ${through})`);
  return [hit, through];
};
const REACH = { hunter: [0.1, 0.15], wire: [0.1, 0.1], razor: [0.1, 0.25], rim: [0.35, 0.2] };

/** a border between two takes; by: what is added to a lap frame to get the sheet's */
const border = (about, { old, next, by = 0, at, oldTake, tints, strip, powers = [0.85, 0.85], more = {}, oldWorld, newWorld, spill, dust, glow = 1, contact = 1 }) => {
  const N = sheetOf(next), w = [touch(oldTake.dir, oldTake.way, oldTake.cross, -2, REACH[old]).map((f) => f + oldTake.start + by), touch(folder(next), N.way, N.cross, 2, REACH[next]).map((f) => f + N.start + by)], mid = at + by;
  const walls = w.map(([hit, through], i) => ({ at: i ? 2 : -2, hit, through, height: 400, rise: more.rise ?? [w[0][0] - 26, w[0][0] - 14], drawn: [w[1][1] + 1, w[1][1] + 14], tint: tints[i], power: powers[i] }));
  const born = ({ wall, from, to, ...s }) => ({ ...s, wall: wall + (more.walls?.length ?? 0), from: w[wall][0] + from, to: w[wall][1] + to });
  return {
    about, hit: w[0][0], half: mid, mid, through: w[1][1], sparkGone: w[1][1] + 14, shutter: 0.5, startsAt: 1440 - by,
    lit: [[w[0][0], 0], [w[0][0] + 4, glow], [w[1][0] + 2, glow], [w[1][1] + 8, 0]], contact,
    takes: { [old]: oldTake.sheet, [next]: { ...N, start: N.start + by } }, camera: [old, next],
    worlds: [...(more.worlds ?? []), { take: old, body: old, as: 'played', trace: [[w[0][1] - 1, 1], [w[0][1] + 5, 0]], ...oldWorld }, { strip, body: [old, next], as: 'light', change: 7, ground: strip === 'stone' }, { take: next, body: next, as: 'played', trace: [[w[1][0] - 4, 0], [w[1][1], 1]], ...newWorld }],
    walls: [...(more.walls ?? []), ...walls], sunlight: more.sunlight ?? [0, 0, 0], daylight: more.daylight, noBack: [(more.worlds?.length ?? 0) + 1], noBody: more.noBody, ring: 0.2, near: 3, flash: more.flash, press: more.press, floor: strip === 'air' ? -9 : undefined, dust, spill: spill?.map(born),
  };
};
const mine = (name, at) => { const s = sheetOf(name); return { dir: folder(name), way: s.way, cross: at - s.start, start: s.start, sheet: { ...s, cross: at - s.start } }; };
const RANGE = { 'lap-1-cratefall': [-24, 35], 'lap-2-signal-dunes': [36, 107], 'lap-3-brasscap': [108, 191] }, BY = { 'lap-1-cratefall': 180 };

const SHEETS = {
  'lap-1-cratefall': () => {
    const B = json(join(HERE, 'borders/border-1.json')), hunter = B.takes.hunter, run = { ...hunter, cross: 180 }, F = json(join(LAP, 'border-1/hunter/take.json')).frames, on = ((F[180].world[0] - F[hunter.cross].world[0]) * hunter.way[0] + (F[180].world[2] - F[hunter.cross].world[2]) * hunter.way[1]) / Math.hypot(...hunter.way);
    return border('Pine Hollow into Cratefall, on border-1\'s own numbers (180 is lap frame 0). Written by lap-a.mjs.', {
      old: 'hunter', next: 'wire', by: 180, at: 0, strip: 'stone', tints: [[0.2, 0.55, 1], [0.16, 0.6, 1]], powers: [0.5, 0.5], glow: 0.45,
      oldTake: { dir: join(LAP, 'border-1/hunter'), way: hunter.way, cross: 180, start: -180, sheet: run },
      // border-1's own wall is still sinking behind her, `on` metres back
      more: { worlds: [B.worlds[0]].map(({ before: _, ...w }) => w), walls: [{ ...B.walls[0], at: B.walls[0].at - on, hit: B.hit, through: B.through }], sunlight: B.sunlight, daylight: 1, press: [[156, 0], [160, 1], [171, 1], [176, 0]], noBody: [0], rise: [156, 166] },
      oldWorld: { ...B.worlds[1], risen: 1 }, newWorld: { ground: false, clear: 1e5, lift: 1.45, risen: 1 },
      spill: [{ wall: 1, kind: 'sparks', from: -6, to: 10, n: 420 }],
    });
  },
  'lap-2-signal-dunes': () => border('Cratefall into Signal Dunes, in lap frames. Written by lap-a.mjs.', {
    old: 'wire', next: 'razor', at: 72, strip: 'air', tints: [[1, 0.62, 0.28], [1, 0.7, 0.4]], powers: [0.4, 0.45], contact: 0.4, glow: 0.55, oldTake: mine('wire', 72),
    oldWorld: { ground: false, clear: 60, haze: [0.03, 0.05, 0.1], lift: 1.45, risen: 1 }, newWorld: { ground: false, clear: 1e5 },
    spill: [{ wall: 0, kind: 'sand', from: -12, to: 4, n: 650 }, { wall: 1, kind: 'sand', from: -10, to: 6, n: 900 }, { wall: 1, kind: 'dust', tints: [[1, 0.66, 0.36]], from: -14, to: 4, n: 60 }],
  }),
  'lap-3-brasscap': () => border('Signal Dunes into Brasscap, in lap frames. Written by lap-a.mjs.', {
    old: 'razor', next: 'rim', at: 144, strip: 'air', tints: [[1, 0.42, 0.22], [1, 0.36, 0.2]], powers: [0.6, 0.6], contact: 0.15, glow: 0.55, oldTake: mine('razor', 144),
    oldWorld: { ground: false, clear: 90, haze: [0.75, 0.62, 0.55] }, newWorld: { ground: false, clear: 1e5 },
    spill: [{ wall: 0, kind: 'embers', from: -12, to: 6, n: 700 }, { wall: 1, kind: 'embers', from: -10, to: 8, n: 700 }],
    more: { flash: 0.4 }, dust: { tint: [0.5, 0.13, 0.045], amount: 0.14, reach: 5, high: 3.5, speed: 5 },
  }),
};

const link = (to, at) => { rmSync(at, { recursive: true, force: true }); symlinkSync(relative(dirname(at), to), at); };
/** one recording serves two borders: the second has its pictures by links, and the lens counted from its own wall */
const share = (name, border, start, cross) => {
  const from = name === 'hunter' ? join(LAP, 'border-1/hunter') : folder(name), to = join(LAP, border, name); mkdirSync(to, { recursive: true });
  for (const l of readdirSync(from)) if (l !== 'camera-border.json') link(join(from, l), join(to, l));
  const L = json(join(from, 'camera-border.json')), F = json(join(from, 'take.json')).frames, way = name === 'hunter' ? json(join(HERE, 'borders/border-1.json')).takes.hunter.way : TAKES[name].way, l = Math.hypot(...way);
  const A = F[L.cross].world, B = F[cross].world, d = [(B[0] - A[0]) * way[0] / l + (B[2] - A[2]) * way[1] / l, -(B[0] - A[0]) * way[1] / l + (B[2] - A[2]) * way[0] / l]; // how far on, and how far aside, the new place is
  const [x, z] = L.dir, on = [x * d[0] - z * d[1], z * d[0] + x * d[1]];
  writeFileSync(join(to, 'camera-border.json'), JSON.stringify({ ...L, cross, frames: L.frames.map((c) => ({ ...c, p: [c.p[0] - on[0], c.p[1], c.p[2] - on[1]] })) }));
};

if (o.show) console.log(JSON.stringify(Object.fromEntries(Object.keys(TAKES).map((n) => [n, sheetOf(n)]))));
if (all || o.takes) for (const name of Object.keys(TAKES)) if (!o.only || o.only === name) for (const bare of [false, true]) await take({ ...sheetOf(name), take: name }, { bare, session: o.session, out: folder(name) });
if (o.restyle) for (const name of Object.keys(TAKES)) execFileSync('node', [join(HERE, '../layers/record.mjs'), '--restyle', folder(name), '--session', o.session], { stdio: 'inherit' });
const names = Object.keys(SHEETS).filter((n) => !o.only || n.startsWith(o.only) || TAKES[o.only]?.in === n);
if (all || o.sheets || o.takes) for (const name of Object.keys(SHEETS)) {
  try { const S = SHEETS[name](); writeFileSync(join(HERE, 'borders', name + '.json'), JSON.stringify(S, (_, v) => (typeof v === 'number' ? +v.toFixed(4) : v), 1).replace(/\[\s+(-?[\d.]+(?:,\s+-?[\d.]+)*)\s+\]/g, (_, v) => `[${v.replace(/\s+/g, ' ')}]`) + '\n'); } catch (e) { if (e.code !== 'ENOENT') throw e; console.log(`${name}: not recorded yet (${relative(ROOT, e.path)})`); }
}
if (all || o.join || o.restyle) {
  const [a, b] = (o.frames ?? '-24:191').split(':').map(Number);
  for (const name of names) {
    const S = json(join(HERE, 'borders', name + '.json')), by = BY[name] ?? 0, work = join(LAP, name), put = resolve(o.out ?? join(LAP, name, 'joined'));
    mkdirSync(put, { recursive: true });
    if (name === 'lap-1-cratefall') {
      share('hunter', name, -180, 180);
      for (const l of ['near', 'near-depth']) { const to = join(work, l), e = l === 'near' ? 'jpg' : 'png'; rmSync(to, { recursive: true, force: true }); mkdirSync(to); for (let f = 156; f <= 216; f++) symlinkSync(relative(to, join(LAP, 'border-1', l, `${String(Math.min(f, 179)).padStart(5, '0')}.${e}`)), join(to, `${String(f).padStart(5, '0')}.${e}`)); }
    }
    if (name === 'lap-2-signal-dunes') share('wire', name, 0, 72 - TAKES.wire.start);
    if (name === 'lap-3-brasscap') share('razor', name, 0, 144 - TAKES.razor.start);
    const list = []; for (let f = Math.max(a, RANGE[name][0]); f <= Math.min(b ?? a, RANGE[name][1]); f += Number(o.every)) list.push(f + by);
    if (!list.length) continue;
    const site = await serve(ROOT, put), p = await browser(o.session + '-join'), t0 = Date.now();
    try {
      await p.P.open(`${site.url}/__mmo/blank`);
      const chain = {}; new Function('globalThis', src('chain.js') + '\n' + src('form.js'))(chain);
      await p.P.eval([src('path.js'), src('glsl.js'), src('chain.js'), src('form.js'), chain.LAP_CHAIN.border(src('border.js'))].join('\n') + '\n1');
      const run = async (code) => { const r = await p.P.eval(`(async () => { try { return { ok: ${code} }; } catch (e) { return { error: String(e && e.stack || e) }; } })()`, 300000); if (r.error) throw new Error(r.error); return r.ok; };
      await run(`await LAP.setup(${JSON.stringify(S)}, ${JSON.stringify(relative(ROOT, work))}, ${Number(o.sub)})`);
      for (const f of list) await run(`await LAP.frame(${f})`);
      console.log(`${name}: ${list.length} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s: ${put}`);
    } finally { await p.close(); site.close(); }
  }
}
if (all || o.restyle || o.clip) { // the frames go to their places in the film: border-1's last 24 beside it, the lap's own from 0
  const pad = (n) => String(n).padStart(5, '0') + '.jpg', own = (d) => { rmSync(join(SHOTS, d), { recursive: true, force: true }); mkdirSync(join(SHOTS, d), { recursive: true }); return join(SHOTS, d); }, tail = own('border-1-tail'), lap = join(SHOTS, 'lap'), film = join(ROOT, 'tmp/mmo-trailer/mt12a'), list = [];
  mkdirSync(lap, { recursive: true }); mkdirSync(film, { recursive: true }); // (the lap's folder is shared with its second half)
  for (const [name, [a, b]] of Object.entries(RANGE)) for (let f = a; f <= b; f++) { const from = join(LAP, name, 'joined', pad(f + (BY[name] ?? 0))), to = f < 0 ? join(tail, pad(f + 180)) : join(lap, pad(f)); copyFileSync(from, to); list.push(`file '${from}'\nduration 0.0333333333`); }
  for (let f = 192; f <= 216 && existsSync(join(lap, pad(f))); f++) list.push(`file '${join(lap, pad(f))}'\nduration 0.0333333333`); // lap-b.mjs makes these, with Sky Reach's wall in them: only the film takes them
  writeFileSync(join(film, 'lap-a.txt'), list.join('\n') + '\n');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-r', '30', '-i', join(film, 'lap-a.txt'), '-r', '30', '-c:v', 'libx264', '-crf', '14', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', join(film, 'lap-a.mp4')]); console.log(join(film, 'lap-a.mp4'));
}
