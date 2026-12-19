#!/usr/bin/env node
// Flies a camera file through a room and keeps its 500 m square, with depth.
//
//   node src/scripts/mmo-trailer/grid/record.mjs <path.json | top> <zone ...|all> [--out dir] [--every 1] [--session mt3] [--again]
//
// It is the layer recorder (../layers) with one more pass: depth.png holds the
// distance along the view axis x 12 in red (high byte) and green (low), and the
// square's coverage in blue. With depth the hub can stand village, cloud, haze
// and shadow between and over the squares, and blur them as the lens moves.
// `top` looks straight down on the zone by itself: the hub takes
// its ground and edges from that, and heights.py its road ends.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { browser, ROOMS } from '../layers/record.mjs';
import { serve } from '../layers/serve.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../../../..'), LAYERS = join(HERE, '../layers');
const src = (f) => readFileSync(f, 'utf8'), wrap = (code, after = '') => '(() => {' + code + '\n' + after + '})();';
export const ZONES = JSON.parse(src(join(HERE, 'zones.json')));

/** changes a text in one place, or says that the recorder has moved on */
const swap = (text, from, to) => { if (text.split(from).length !== 2) throw new Error('layers/ has changed, not found once: ' + from); return text.replace(from, () => to); };

function hook() {
  let t = src(join(LAYERS, 'page/hook.js'));
  t = swap(t, 'cut: 8, land: 9 }', 'cut: 8, land: 9, depth: 10 }');
  t = swap(t, '    return;\n  }\n  if ( mmoMode == 2 )', `    if ( mmoMode == 10 ) { if ( mmoA < 0.5 ) discard; highp vec4 q = mmoInv * vec4( gl_FragCoord.xy / mmoRes * 2.0 - 1.0, gl_FragCoord.z * 2.0 - 1.0, 1.0 ); highp float v = clamp( floor( 12.0 / q.w + 0.5 ), 0.0, 65535.0 ), h = floor( v / 256.0 ); \${out} = vec4( h / 255.0, ( v - h * 256.0 ) / 255.0, 0.0, 1.0 ); }
    return;
  }
  if ( mmoMode == 2 )`);
  // numbers must not blend: while depth is drawn, blending is off whatever the game asks for
  return swap(t, '  const apply = (gl, p) => {', `  const { enable, disable } = P;
  P.enable = function (c) { if (c === 3042) { this.__blend = true; if (S.plain) return undefined; } return enable.call(this, c); };
  P.disable = function (c) { if (c === 3042) this.__blend = false; return disable.call(this, c); };
  S.noBlend = (gl, on) => { S.plain = on; if (on) disable.call(gl, 3042); else if (gl.__blend) enable.call(gl, 3042); };
  const apply = (gl, p) => {`);
}
function recorder() {
  let t = src(join(LAYERS, 'page/recorder.js'));
  t = swap(t, "draw(rt, MMO.MODE.land, false); out.mask = read(rt, 'mask');", `draw(rt, MMO.MODE.land, false); const m = read(rt, 'mask'), gl = cfg.renderer().getContext();
        MMO.noBlend(gl, true); draw(flat, MMO.MODE.depth, false); MMO.noBlend(gl, false); const d = out.depth = read(flat, 'depth'); for (let i = 0; i < d.length; i += 4) d[i + 2] = m[i];`);
  return swap(t, "for (const k of ['mask', 'seen',", "for (const k of ['mask', 'seen', 'depth',");
}

// zones.json: road, how high the room's road level is; swaps, changes to its shaders [pattern, text]. Sky Reach: the
// storm round its last island is gone, as it is in the game once its captain is beaten (thin cloud has no depth to keep)

/** was this recorded with the lens asked for now? a path that has changed is flown again */
const sameLens = (a, b) => a.length === b.length && a.every((c, i) => Math.abs(c.fov - b[i].fov) < 1e-3 && c.p.every((v, k) => Math.abs(v - b[i].p[k]) < 0.01) && c.q.every((v, k) => Math.abs(v - b[i].q[k]) < 1e-4));

export async function fly(zone, frames, { out, session, every = 1 }) {
  const r = ROOMS[zone], root = join(ROOT, 'tmp/mmo-trailer/rooms', r.room), kit = join(root, 'tools/media'), take = 'fly';
  const adapter = new Function('window', src(join(kit, 'adapter.js')) + '\n;return window.MEDIA_ADAPTER;')({}), rooms = src(join(LAYERS, 'page/rooms.js')), node = {};
  new Function('window', rooms)(node);
  const cfg = node.MMO_ZONES[zone], Z = ZONES[zone];
  const init = `window.__MEDIA_OPTS = ${JSON.stringify(adapter.init || {})};\n${src(join(kit, 'init.js'))}\nwindow.__MMO_SWAPS = [...${cfg.takes.fly.swaps ? `(${cfg.takes.fly.swaps})()` : '[]'}, ...${JSON.stringify(Z.swaps ?? [])}.map(([a, b]) => [new RegExp(a, 'g'), b])];\nwindow.__MMO_NORMAL = ${JSON.stringify(cfg.normal ?? {})};\n${hook()}`;
  const offset = r.origin.map((v, i) => v - r.centre[i] + (i === 1 ? Z.road : 0)); // village metres + offset = the room's own
  mkdirSync(out, { recursive: true });
  for (const l of readdirSync(out)) rmSync(join(out, l), { recursive: true, force: true });
  const site = await serve(join(root, 'dist'), out), b = await browser(session, init), t0 = Date.now();
  try {
    const q = ['media', adapter.query ? adapter.query({ trailer: true, name: 'mmo' }, 'l') : '', cfg.query ?? ''].filter(Boolean).join('&');
    await b.P.open(`${site.url}/?${q}`);
    await b.P.eval([wrap(src(join(kit, 'runner.js'))), src(join(kit, 'adapter.js')),
      ...(adapter.inject || []).map((x) => wrap(src(join(root, x.file)), x.after || '')), src(join(kit, 'trailer/capture.js')), src(join(kit, 'trailer/shots.js')),
      rooms, `window.MMO_ZONES[${JSON.stringify(zone)}].centre = ${JSON.stringify(r.origin)}; delete window.MMO_ZONES[${JSON.stringify(zone)}].takes.fly.clip.near;`, src(join(LAYERS, 'page/light.js')), recorder(), Z.page ? `(${Z.page})();` : '', '1'].join('\n'));
    // the recorder clips 40 m before the lens, fit for far off: here that comes nearer as the lens comes down
    const opts = { zone, take, dir: '.', frames: frames.length, want: { played: true, mask: true }, offset, camera: frames.map((f) => ({ ...f, near: Math.min(40, Math.max(2, f.p[1] / 40)), p: f.p.map((v, i) => v + offset[i]) })) };
    const res = await b.P.eval(`MMO_REC.run(${JSON.stringify(opts)}).catch((e) => ({ error: String(e && e.stack || e) }))`, 3600000);
    if (res.error) throw new Error(res.error + (b.errors.length ? '\npage: ' + b.errors.slice(0, 5).join('\n') : ''));
    writeFileSync(join(out, 'step.json'), JSON.stringify({ every }));
    const n = ['played', 'depth'].map((d) => readdirSync(join(out, d)).length);
    if (n.some((k) => k !== frames.length)) throw new Error(`${zone}: wrote ${n} of ${frames.length} frames`);
    console.log(`${zone}: ${frames.length} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s ${res.log.join(' ; ')}${b.errors.length ? ' page errors: ' + [...new Set(b.errors)].slice(0, 2).join(' | ').slice(0, 300) : ''}`);
  } finally { await b.close(); site.close(); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf('--' + n); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; };
  const flag = (n) => { const i = args.indexOf('--' + n); if (i >= 0) args.splice(i, 1); return i >= 0; };
  const session = opt('session', 'mt3'), again = flag('again'), every = Number(opt('every', 1)), outAt = opt('out', null), [path, ...list] = args;
  if (!path || !list.length) { console.error('usage: record.mjs <path.json | top> <zone ...|all> [--out dir] [--every n] [--session name] [--again]'); process.exit(1); }
  const name = path === 'top' ? 'top' : path.replace(/.*\//, '').replace(/\.json$/, ''), base = resolve(outAt ?? join(ROOT, 'tmp/mmo-trailer/mt3/layers', name));
  let bad = 0;
  for (const zone of list[0] === 'all' ? Object.keys(ZONES) : list) {
    const out = join(base, zone), [x, , z] = ROOMS[zone].centre, h = Math.SQRT1_2;
    const frames = path === 'top' ? [{ p: [x, 3000, z], q: [-h, 0, 0, h], fov: 2 * Math.atan(270 / 3000) * 180 / Math.PI }] : JSON.parse(src(resolve(path))).frames.filter((_, i) => i % every === 0);
    if (!again && existsSync(join(out, 'step.json')) && readdirSync(join(out, 'depth')).length === frames.length && sameLens(JSON.parse(src(join(out, 'camera.json'))).frames, frames)) { console.log(`${zone}: already there`); continue; }
    for (let k = 1; ; k++) { try { await fly(zone, frames, { out, session: `${session}-${zone}`, every }); break; } catch (e) { console.error(`${zone}, try ${k}: ${e.message ?? e}`); if (k === 2) { bad++; break; } } }
  }
  process.exit(bad ? 1 : 0);
}
