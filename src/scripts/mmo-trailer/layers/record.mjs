#!/usr/bin/env node
// Records a take in a room, layer by layer (README.md has the whole story).
//
//   node src/scripts/mmo-trailer/layers/record.mjs <zone> <take> [options]
//     --secs 1          seconds of film (30 frames each)
//     --runs 2          play it this many times; from the second on only "played" is kept, as run2/, run3/
//     --layers played,light,mask,seen,raw,bare     (default played,light,mask,seen,raw)
//     --camera f.json   fly the room's lens along a camera file in village space; the zone's offset is added here
//     --out dir         default tmp/mmo-trailer/mt1/<zone>/<take>
//     --session name    the browser session, default mt1
//   node .../record.mjs --restyle <take folder>    redraws light/ from lit/, normal/ and mask/ with light.json
//
// The zones are in rooms.json, their heroes and takes in page/rooms.js. The
// room is built by build-rooms.mjs into tmp/mmo-trailer/rooms and only read.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from './serve.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../../../..');
export const ROOMS = JSON.parse(readFileSync(join(HERE, 'rooms.json'), 'utf8'));
const src = (f) => readFileSync(f, 'utf8');
const wrap = (code, after = '') => '(() => {' + code + '\n' + after + '})();';

/** a page of the session's browser, at 1920 x 1080 canvas pixels */
export async function browser(session, init = '') {
  const { browserUrlAsync, closeSession, connect, ab } = await import(join(ROOT, 'tmp/mmo-trailer/rooms', ROOMS['pine-hollow'].room, 'tools/media/cdp.mjs'));
  const P = await connect(await browserUrlAsync(session));
  if (init) await P.initScript(init);
  await P.viewport(960, 540, 2);
  const errors = [];
  P.on((m) => { if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map((a) => a.value ?? a.description).join(' ')); });
  // the session's daemon closes a browser nobody talks to through it
  const ping = setInterval(() => { ab(session, 'get', 'url').catch(() => {}); }, 60000);
  // a tab behind another one gets no frames, and the browser has a start page of its own: ours stays in front
  const front = setInterval(() => { P.send('Page.bringToFront').catch(() => {}); }, 5000);
  return { P, errors, close: async (end = true) => { clearInterval(ping); clearInterval(front); P.close(); if (end) await closeSession(session); } };
}

/** opens a zone's room with everything injected; resolves to the page, ready for MMO_REC.run */
export async function openRoom(zone, { session = 'mt1', out, take }) {
  const r = ROOMS[zone];
  if (!r) throw new Error(`no zone ${zone}: ${Object.keys(ROOMS).join(', ')}`);
  const root = join(ROOT, 'tmp/mmo-trailer/rooms', r.room), kit = join(root, 'tools/media');
  if (!existsSync(join(root, 'dist/index.html'))) throw new Error(`${zone} is not built: node src/scripts/mmo-trailer/layers/build-rooms.mjs ${zone}`);
  const adapter = new Function('window', src(join(kit, 'adapter.js')) + '\n;return window.MEDIA_ADAPTER;')({});
  const rooms = src(join(HERE, 'page/rooms.js'));
  const node = {}; new Function('window', rooms)(node);
  const cfg = node.MMO_ZONES[zone], swaps = cfg.takes[take]?.swaps;
  const init = `window.__MEDIA_OPTS = ${JSON.stringify(adapter.init || {})};\n${src(join(kit, 'init.js'))}\nwindow.__MMO_SWAPS = ${swaps ? `(${swaps})()` : '[]'};\nwindow.__MMO_NORMAL = ${JSON.stringify(cfg.normal ?? {})};\n${src(join(HERE, 'page/hook.js'))}`;
  const site = await serve(join(root, 'dist'), out);
  const b = await browser(session, init);
  const centre = r.centre, offset = r.origin.map((v, i) => v - centre[i]); // village metres + offset = the room's own
  const load = async () => {
    const q = ['media', adapter.query ? adapter.query({ trailer: true, name: 'mmo' }, 'l') : '', cfg.query ?? ''].filter(Boolean).join('&');
    await b.P.open(`${site.url}/?${q}`);
    await b.P.eval([wrap(src(join(kit, 'runner.js'))), src(join(kit, 'adapter.js')),
      ...(adapter.inject || []).map((x) => wrap(src(join(root, x.file)), x.after || '')), src(join(kit, 'trailer/capture.js')), src(join(kit, 'trailer/shots.js')),
      rooms, `window.MMO_ZONES[${JSON.stringify(zone)}].centre = ${JSON.stringify(r.origin)};`, src(join(HERE, 'page/light.js')), src(join(HERE, 'page/recorder.js')), '1'].join('\n'));
  };
  return { ...b, site, load, offset, cfg, close: async (end) => { await b.close(end); site.close(); } };
}

/** a camera file's frames in the room's own axes */
export const toRoom = (file, offset) => JSON.parse(src(file)).frames.map((f) => ({ ...f, p: f.p.map((v, i) => v + offset[i]) }));

export async function record(zone, take, { secs = 1, runs = 1, layers = ['played', 'light', 'mask', 'seen', 'raw'], camera = null, out, session, side }) {
  mkdirSync(out, { recursive: true });
  const room = await openRoom(zone, { session, out, take });
  const results = [];
  try {
    for (let k = 1; k <= runs; k++) {
      const dir = k === 1 ? '.' : `run${k}`, want = Object.fromEntries((k === 1 ? layers : ['played']).map((l) => [l, true]));
      if (k === 1 && !layers.includes('bare')) for (const f of readdirSync(out)) if (/^run\d+$/.test(f)) rmSync(join(out, f), { recursive: true, force: true });
      for (const l of layers.includes('bare') ? ['bare'] : ['played', 'light', 'mask', 'seen', 'lit', 'normal']) rmSync(join(out, dir, l), { recursive: true, force: true });
      const t0 = Date.now();
      await room.load();
      const opts = { zone, take, dir, frames: Math.round(secs * 30), want, side, look: JSON.parse(src(join(HERE, 'light.json'))), offset: room.offset, camera: camera ? toRoom(camera, room.offset) : null };
      const r = await room.P.eval(`MMO_REC.run(${JSON.stringify(opts)}).catch((e) => ({ error: String(e && e.stack || e) }))`, 900000);
      if (r.error) throw new Error(r.error + (room.errors.length ? '\npage: ' + room.errors.slice(0, 5).join('\n') : ''));
      r.total = (Date.now() - t0) / 1000;
      results.push(r);
      console.log(`${zone} ${take} run ${k}: ${r.frames} frames, ${r.seconds.toFixed(1)} s recording, ${r.total.toFixed(1)} s with loading; ready at ${r.ready} ${r.log.join(' ; ')}`);
    }
    if (room.errors.length) console.log(`page errors (${room.errors.length}): ${[...new Set(room.errors)].slice(0, 4).join(' | ').slice(0, 900)}`);
  } finally { await room.close(); }
  return results;
}

async function restyle(dir, session) {
  const site = await serve(dir, dir), b = await browser(session);
  try {
    await b.P.open(`${site.url}/__mmo/blank`);
    await b.P.eval(src(join(HERE, 'page/light.js')) + '\n1');
    const meta = JSON.parse(src(join(dir, 'take.json'))), n = readdirSync(join(dir, 'lit')).length;
    await b.P.eval(`(async () => {
      const draw = MMO_LIGHT(1920, 1080, ${src(join(HERE, 'light.json'))}), F = ${JSON.stringify(meta.frames.map(({ chest, feet, head }) => ({ chest, tall: Math.max(60, Math.abs(feet[1] - head[1]) * 1080) })))};
      const pic = async (l, i) => createImageBitmap(await (await fetch('/__mmo/out/' + l + '/' + String(i).padStart(5, '0') + '.png')).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
      for (let i = 0; i < ${n}; i++) {
        const p = await Promise.all(['lit', 'normal', 'mask'].map((l) => pic(l, i)));
        const cv = draw(p, { ...F[i], image: true });
        await fetch('/__mmo/put?path=light/' + String(i).padStart(5, '0') + '.png', { method: 'POST', body: await new Promise((ok) => cv.toBlob(ok, 'image/png')) });
      }
    })()`, 900000);
    console.log(`${relative(ROOT, dir)}: ${n} frames restyled`);
  } finally { await b.close(); site.close(); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = (n, d) => { const i = args.indexOf('--' + n); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; };
  const session = opt('session', 'mt1'), again = opt('restyle', '');
  if (again) await restyle(resolve(again), session);
  else {
    const o = { secs: Number(opt('secs', 1)), runs: Number(opt('runs', 1)), layers: opt('layers', 'played,light,mask,seen,raw').split(','), camera: opt('camera', null), side: JSON.parse(opt('side', 'null')), session };
    const out = opt('out', null), [zone, take] = args;
    if (!zone || !take) { console.error('usage: record.mjs <zone> <take> [--secs 1] [--runs 2] [--layers played,light,mask] [--camera file.json] [--out dir]'); process.exit(1); }
    await record(zone, take, { ...o, out: resolve(out ?? join(ROOT, 'tmp/mmo-trailer/mt1', zone, take)) });
  }
}
