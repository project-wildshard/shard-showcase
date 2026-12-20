#!/usr/bin/env node
// Records a shot that goes through several worlds: every room in view under the
// shot's one lens, each with coverage and depth, and its heroes. README.md.
//
//   node src/scripts/mmo-trailer/world/record.mjs <sheet> path           where the heroes go; then the lens
//   node src/scripts/mmo-trailer/world/record.mjs <sheet> sky            the heroes' rooms' own skies, all round
//   node src/scripts/mmo-trailer/world/record.mjs <sheet> rooms|heroes|all [--frames 0-20,40] [--every 4]
//        [--only zone] [--again] [--session mt19] [--out tmp/mmo-trailer/mt19/layers/<sheet>]
//
// <out>/<zone>/ is a room's square without its hero, <out>/<zone>-hero/ is he:
// played/ jpg; depth/ png, red and green: log2( 1 + metres along the view axis )
// / 12 in 16 bits, blue: how much of the pixel it covers. Files have the film's
// frame as their number. <out>/camera.json is the lens, in village space.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { browser, ROOMS } from '../layers/record.mjs';
import { serve } from '../layers/serve.mjs';
import { lens, walk } from './lens.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../../../..'), LAYERS = join(HERE, '../layers');
const src = (f) => readFileSync(f, 'utf8'), wrap = (code, after = '') => '(() => {' + code + '\n' + after + '})();', id = (f) => String(f).padStart(5, '0');
const ZONES = JSON.parse(src(join(HERE, '../grid/zones.json')));
/** changes a text in one place, or says that the recorder has moved on */
const swap = (text, from, to) => { if (text.split(from).length !== 2) throw new Error('layers/ has changed, not found once: ' + from); return text.replace(from, () => to); };

/** a room is recorded a little wider than the film, so that a moving lens finds land at the frame's edge too */
const OVER = 1.07;
const FAR = (cov) => `highp float v = floor( clamp( log2( 1.0 + 1.0 / gl_FragCoord.w ) / 12.0, 0.0, 1.0 ) * 65535.0 + 0.5 ), hi = floor( v / 256.0 ); \${out} = vec4( hi / 255.0, ( v - hi * 256.0 ) / 255.0, ${cov}, 1.0 );`;
function hook() {
  let t = src(join(LAYERS, 'page/hook.js'));
  t = swap(t, 'cut: 8, land: 9 }', 'cut: 8, land: 9, depth: 10, far: 5 }');
  t = swap(t, '    return;\n  }\n  if ( mmoMode == 2 )', `    if ( mmoMode == 10 ) { if ( mmoA < 0.5 ) discard; ${FAR('0.0')} }\n    return;\n  }\n  if ( mmoMode == 5 ) { if ( mmoA < 0.35 ) discard; ${FAR('0.0')} }\n  else if ( mmoMode == 2 )`);
  // numbers must not blend: while depth is drawn, blending is off whatever the game asks for
  return swap(t, '  const apply = (gl, p) => {', `  const { enable, disable } = P;
  P.enable = function (c) { if (c === 3042) { this.__blend = true; if (S.plain) return undefined; } return enable.call(this, c); };
  P.disable = function (c) { if (c === 3042) this.__blend = false; return disable.call(this, c); };
  S.noBlend = (gl, on) => { S.plain = on; if (on) disable.call(gl, 3042); else if (gl.__blend) enable.call(gl, 3042); };
  const apply = (gl, p) => {`);
}
function recorder() {
  let t = src(join(LAYERS, 'page/recorder.js'));
  t = swap(t, 'const q = T.rec; if (!q ||', 'const q = T.rec; if (q && (H.frame - q.f0) % q.every === 0 && R.skip && R.skip(q.n)) { q.n++; state.lens.push(null); state.meta.frames.push({ world: [cfgAt().x, cfgAt().y, cfgAt().z] }); return; } if (!q ||');
  t = swap(t, '  const grab = () => {', '  const cfgAt = () => state.cfg.feet();\n  const grab = () => {');
  t = swap(t, "name = String(i).padStart(5, '0')", "name = String(R.names ? R.names[i] : i).padStart(5, '0')");
  // a room without its hero: he is out of the lens's sight, and in the shadow maps
  t = swap(t, 'if (o.want.bare && T.rec)', "if ((o.want.bare || (window.WORLD && window.WORLD.mode === 'room' && cfg.takes[o.take].setup && window.WORLD.hero)) && T.rec)");
  t = swap(t, "draw(rt, MMO.MODE.land, false); out.mask = read(rt, 'mask');", `draw(rt, MMO.MODE.land, false); const m = read(rt, 'mask'), gl = cfg.renderer().getContext();
        MMO.noBlend(gl, true); draw(flat, MMO.MODE.depth, false); MMO.noBlend(gl, false); const d = out.depth = read(flat, 'depth'); for (let i = 0; i < d.length; i += 4) d[i + 2] = m[i];`);
  t = swap(t, "draw(rt, MMO.MODE.mask, true); out.mask = read(rt, 'mask');", `draw(rt, MMO.MODE.mask, true); const m = read(rt, 'mask'), gl = cfg.renderer().getContext();
      MMO.noBlend(gl, true); draw(flat, MMO.MODE.far, true); MMO.noBlend(gl, false); const d = out.depth = read(flat, 'depth'); for (let i = 0; i < d.length; i += 4) d[i + 2] = m[i];`);
  t = swap(t, 'state.lens.map((l) =>', 'state.lens.filter(Boolean).map((l) =>');
  return swap(t, "for (const k of ['mask', 'seen',", "for (const k of ['depth', 'seen',");
}

/** how far the lens is from a square's box, so that each room is clipped as near as it must be and no nearer */
const gapTo = (p, c) => Math.hypot(Math.max(0, Math.abs(p[0] - c[0]) - 250), Math.max(0, Math.abs(p[2] - c[2]) - 250));

/** one room, one run. list: the film frames to keep; frames: the whole shot's lens, village space */
async function run(sheet, zone, mode, frames, list, { out, session }) {
  const r = ROOMS[zone], root = join(ROOT, 'tmp/mmo-trailer/rooms', r.room), kit = join(root, 'tools/media'), Z = ZONES[zone];
  const sky = mode === 'sky', who = sheet.heroes.find((h) => h.zone === zone), hero = sky ? undefined : who, take = sky ? 'sky' : hero ? 'world' : 'fly';
  const off = r.origin.map((v, i) => v - r.centre[i] + (i === 1 ? Z.road : 0)); // village metres + off = the room's own
  const W = `window.WORLD = ${JSON.stringify({ mode, sheet: { road: sheet.road }, hero, off, sun: who?.sun })};`;
  const table = src(join(LAYERS, 'page/rooms.js')) + '\n' + src(join(HERE, 'page/heroes.js')) + (sheet.page ? '\n' + src(join(HERE, 'page', sheet.page)) : ''), node = {}; new Function('window', W + table)(node);
  const cfg = node.MMO_ZONES[zone], adapter = new Function('window', src(join(kit, 'adapter.js')) + '\n;return window.MEDIA_ADAPTER;')({}), S = cfg.takes[take].swaps;
  const init = `window.__MEDIA_OPTS = ${JSON.stringify(adapter.init || {})};\n${src(join(kit, 'init.js'))}\nwindow.__MMO_SWAPS = [...${S ? `(${S})()` : '[]'}, ...${JSON.stringify(Z.swaps ?? [])}.map(([a, b]) => [new RegExp(a, 'g'), b])];\nwindow.__MMO_NORMAL = ${JSON.stringify(cfg.normal ?? {})};\n${hook()}`;
  const site = await serve(join(root, 'dist'), out), b = await browser(`${session}-${zone}`, init), t0 = Date.now();
  try {
    const q = ['media', adapter.query ? adapter.query({ trailer: true, name: 'mmo' }, 'l') : '', cfg.query ?? ''].filter(Boolean).join('&');
    await b.P.open(`${site.url}/?${q}`);
    await b.P.eval([W, wrap(src(join(kit, 'runner.js'))), src(join(kit, 'adapter.js')),
      ...(adapter.inject || []).map((x) => wrap(src(join(root, x.file)), x.after || '')), src(join(kit, 'trailer/capture.js')), src(join(kit, 'trailer/shots.js')), src(join(HERE, '../lap/page/path.js')),
      table, `window.MMO_ZONES[${JSON.stringify(zone)}].centre = ${JSON.stringify(r.origin)};`, src(join(LAYERS, 'page/light.js')), recorder(), src(join(HERE, 'page/shadow.js')), '1'].join('\n'));
    // a hero's game runs from the first frame of the film and only some of it is kept; a room without one draws just those
    const all = Boolean(hero), n = mode === 'path' ? (hero.until ?? sheet.frames) : all ? Math.max(...list) + 1 : list.length;
    await b.P.eval(`MMO_REC.names = ${JSON.stringify(all ? null : list)}; { const keep = new Set(${JSON.stringify(list)}); MMO_REC.skip = ${all} ? (i) => !keep.has(i) : null; } 1`);
    const near = (p) => mode === 'hero' ? 0.4 : Math.min(40, Math.max(sheet.near?.[zone] ?? 0.12, (gapTo(p, r.centre) - (sheet.reach?.[zone] ?? 0)) * 0.6));
    const cam = mode === 'path' ? null : (all ? frames.slice(0, n) : list.map((f) => frames[f])).map((f) => ({ ...f, fov: mode === 'room' ? Math.atan(Math.tan(f.fov * Math.PI / 360) * OVER) * 360 / Math.PI : f.fov, near: near(f.p), p: f.p.map((v, i) => v + off[i]) }));
    const want = mode === 'path' ? {} : sky ? { played: true } : { played: true, mask: true };
    const res = await b.P.eval(`MMO_REC.run(${JSON.stringify({ zone, take, dir: '.', frames: n, want, offset: off, camera: cam })}).catch((e) => ({ error: String(e && e.stack || e) }))`, 3600000);
    if (res.error) throw new Error(res.error + (b.errors.length ? '\npage: ' + b.errors.slice(0, 5).join('\n') : ''));
    console.log(`${zone} ${mode}: ${mode === 'path' ? n : list.length} frames, ${((Date.now() - t0) / 1000).toFixed(0)} s ${res.log.join(' ; ')}${b.errors.length ? ' page errors: ' + [...new Set(b.errors)].slice(0, 2).join(' | ').slice(0, 300) : ''}`);
    return JSON.parse(src(join(out, 'take.json'))).frames.map((f) => f.world && f.world.map((v, i) => +(v - off[i]).toFixed(4)));
  } finally { await b.close(); site.close(); }
}

/** where a hero goes whom the hub draws: the spirit, on the sheet's own line (run) and ground */
const drawn = (sheet, h) => Array.from({ length: sheet.frames }, (_, f) => { const x = globalThis.LAP_PATH.line(h.run.x, f), z = globalThis.LAP_PATH.line(h.run.z, f); return [x, sheet.ground(x, z), z]; });

/** the traveller as the spirit: his path with the stride of a runner, for hub/modules/runner */
function stride(sheet, paths) {
  const one = JSON.parse(src(join(HERE, 'stride.json'))).frames, feet = walk(sheet, paths);
  // in step with the one he comes from (change.step: his left foot is foremost on frame `left`, a stride is `frames` long, `off`: where his hips are from his path), and up into a saddle (change.lift, metres), or down out of one (step.arc: [[frames from the change, height], ...])
  const C = sheet.change, { left = 3, frames: long = 12.5, off = [0, 0, 0], lean = 0, arc } = C.step ?? {}, n = one.length;
  // the way he runs at the change, degrees from south to the east; `off` is to his left, up, ahead
  const to = feet[C.frame + 2], at0 = feet[C.frame - 2], way = Math.atan2(to[0] - at0[0], to[2] - at0[2]), yaw = Math.abs(way) < 0.02 ? 0 : way * 180 / Math.PI, sy = Math.sin(yaw / 180 * Math.PI), cy = Math.cos(yaw / 180 * Math.PI);
  // leaning: all that is above the hips turns forward about them
  const legs = /^(root|hips|thigh|knee|shin|foot|toe)/, s = Math.sin(lean), c = Math.cos(lean), bend = (j, hips) => [0, 3, 6, 9].flatMap((k) => { const o = k ? [0, 0, 0] : hips, y = j[k + 1] - o[1], z = j[k + 2] - o[2]; return [j[k], o[1] + y * c - z * s, o[2] + z * c + y * s]; });
  const joints = (f) => { const p = (((3 + (f - left) * 12.5 / long) % n) + n) % n, i = Math.floor(p), a = one[i], b = one[(i + 1) % n], k = p - i; const J = Object.fromEntries(Object.keys(a).map((j) => [j, a[j].map((v, m) => v + (b[j][m] - v) * k)])); if (lean) for (const j of Object.keys(J)) if (!legs.test(j)) J[j] = bend(J[j], J.hips); return J; };
  const up = (f) => { if (arc) return globalThis.LAP_PATH.line(arc, f - C.frame); const t = Math.max(0, Math.min(1, (f - C.frame - 3) / 4)); return (C.lift ?? 0) * t * t * (3 - 2 * t); };
  return { yaw, frames: feet.slice(0, C.frame + 24).map((at, f) => ({ at: [at[0] + off[0] * cy + off[2] * sy, at[1] + off[1] + up(f), at[2] + off[2] * cy - off[0] * sy], joints: joints(f) })) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf('--' + n); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; }, flag = (n) => { const i = args.indexOf('--' + n); if (i >= 0) args.splice(i, 1); return i >= 0; };
  const session = opt('session', 'mt19'), only = opt('only', null), every = Number(opt('every', 1)), pick = opt('frames', null), outAt = opt('out', null), again = flag('again'), [name, what] = args;
  if (!name || !['path', 'lens', 'sky', 'rooms', 'heroes', 'all'].includes(what)) { console.error('usage: record.mjs <sheet> path|lens|sky|rooms|heroes|all [--frames 0-20,40] [--every n] [--only zone] [--again]'); process.exit(1); }
  const sheet = (await import(join(HERE, 'sheets', name + '.mjs'))).default, base = resolve(outAt ?? join(ROOT, 'tmp/mmo-trailer/mt19/layers', name)), file = join(base, 'path.json');
  mkdirSync(base, { recursive: true });
  const paths = existsSync(file) ? JSON.parse(src(file)) : [];
  if (what === 'path') for (const [i, h] of sheet.heroes.entries()) if (!only || only === h.zone) { paths[i] = h.spirit ? drawn(sheet, h) : await run(sheet, h.zone, 'path', null, [], { out: join(base, 'path-' + h.zone), session }); writeFileSync(file, JSON.stringify(paths)); }
  if (what === 'sky') {
    // twelve pictures, 60 degrees apart, at two heights; sky.py lays them out as one
    const D = Math.PI / 360, all = [20, 64].flatMap((up) => [0, 60, 120, 180, 240, 300].map((az) => { const y = -az * D, x = up * D; return { p: [sheet.change.at[0], 1600, sheet.change.at[1]], q: [Math.cos(y) * Math.sin(x), Math.sin(y) * Math.cos(x), -Math.sin(y) * Math.sin(x), Math.cos(y) * Math.cos(x)], fov: 60 }; }));
    for (const h of sheet.heroes) if (!h.spirit && (!only || only === h.zone)) { const dir = join(base, 'sky-' + h.zone); await run(sheet, h.zone, 'sky', all, all.map((_, i) => i), { out: dir, session }); execFileSync('python3', [join(HERE, 'sky.py'), dir], { stdio: 'inherit' }); }
    process.exit(0);
  }
  const frames = lens(sheet, paths); writeFileSync(join(base, 'camera.json'), JSON.stringify({ fps: 30, width: 1920, height: 1080, over: OVER, frames, walk: paths, stride: stride(sheet, paths) }));
  const want = new Set(); if (pick) for (const p of pick.split(',')) { const [a, b = a] = p.split('-').map(Number); for (let f = a; f <= b; f += every) want.add(f); } else for (let f = 0; f < sheet.frames; f += every) want.add(f);
  /** frames that have no picture yet, or (--again) all of them */
  const todo = (dir, ...spans) => [...want].filter((f) => spans.some(([a, b]) => f >= a && f <= b) && (again || !existsSync(join(dir, 'depth', id(f) + '.png')))).sort((x, y) => x - y);
  if (['rooms', 'all'].includes(what)) for (const [zone, span] of Object.entries(sheet.rooms)) { if (only && only !== zone) continue; const dir = join(base, zone), list = todo(dir, ...(Array.isArray(span[0]) ? span : [span])); if (list.length) await run(sheet, zone, 'room', frames, list, { out: dir, session }); }
  if (['heroes', 'all'].includes(what)) for (const h of sheet.heroes) { if (only && only !== h.zone) continue; const dir = join(base, h.zone + '-hero'), list = todo(dir, [(h.frame ?? 0) - 12, h.until ?? sheet.frames - 1]); if (list.length) await run(sheet, h.zone, 'hero', frames, list, { out: dir, session }); }
  void readdirSync; void rmSync;
}
