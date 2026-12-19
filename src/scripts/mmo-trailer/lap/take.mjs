#!/usr/bin/env node
// Records a take for the lap: layers/record.mjs's recorder, with the lap's own
// lens and clock and one layer more, `depth`. See README.md.
//
//   node src/scripts/mmo-trailer/lap/take.mjs <sheet> [--frames 0-20] [--bare] [--session mt2] [--out dir]
//
// A sheet is borders/<name>.json's "takes" entry: <border>/<take>, e.g. border-1/hunter.
// --bare plays it once more without the hero (the clean picture behind her).
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOMS, browser } from '../layers/record.mjs';
import { serve } from '../layers/serve.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), LAYERS = join(HERE, '../layers'), ROOT = resolve(HERE, '../../../..');
const src = (f) => readFileSync(f, 'utf8');
const wrap = (code, after = '') => '(() => {' + code + '\n' + after + '})();';
/** the recorder's own text with one thing added; a change there that moves it must be seen here */
const graft = (text, find, put) => { if (text.split(find).length !== 2) throw new Error('layers/ has changed: cannot find ' + find); return text.replace(find, () => put); };

const DEPTH = `if ( mmoMode == 5 ) {
    if ( mmoA < 0.35 ) discard;
    highp float v = floor( clamp( log2( 1.0 + 1.0 / gl_FragCoord.w ) / 12.0, 0.0, 1.0 ) * 65535.0 + 0.5 ), hi = floor( v / 256.0 );
    \${out} = vec4( hi / 255.0, ( v - hi * 256.0 ) / 255.0, 0.0, 1.0 );
  }
  else if ( mmoMode == 2 )`;

export async function take(sheet, { bare = false, session = 'mt2', out, frames }) {
  const r = ROOMS[sheet.zone], root = join(ROOT, 'tmp/mmo-trailer/rooms', r.room), kit = join(root, 'tools/media');
  if (!existsSync(join(root, 'dist/index.html'))) throw new Error(`${sheet.zone} is not built: node src/scripts/mmo-trailer/layers/build-rooms.mjs ${sheet.zone}`);
  mkdirSync(out, { recursive: true });
  const adapter = new Function('window', src(join(kit, 'adapter.js')) + '\n;return window.MEDIA_ADAPTER;')({});
  const rooms = src(join(LAYERS, 'page/rooms.js')) + [].concat(sheet.defs ?? []).map((f) => '\n' + src(join(HERE, 'page', f))).join(''), node = {}; // defs: a lane's own takes (one file, or a list), added to the table in the page and here
  new Function('window', rooms)(node);
  const cfg = node.MMO_ZONES[sheet.zone], swaps = cfg.takes[sheet.base]?.swaps;
  const hook = graft(src(join(LAYERS, 'page/hook.js')), 'if ( mmoMode == 2 )', DEPTH);
  const [wide, high] = sheet.size ?? [1920, 1080]; // a sheet may ask for a larger picture: `size`
  const recorder = graft(graft(src(join(LAYERS, 'page/recorder.js')), 'W = 1920, HT = 1080', `W = ${wide}, HT = ${high}`), 'if (want.seen) {', 'if (window.LAP_EXTRA && !MMO.worldMode) LAP_EXTRA({ draw, read, flat, cfg, state, f, cam, picture, send, name });\n      if (want.seen) {');
  const init = `window.__MEDIA_OPTS = ${JSON.stringify(adapter.init || {})};\n${src(join(kit, 'init.js'))}\nwindow.__MMO_SWAPS = ${swaps ? `(${swaps})()` : '[]'};\nwindow.__MMO_NORMAL = ${JSON.stringify(cfg.normal ?? {})};\n${hook}`;
  const site = await serve(join(root, 'dist'), out), b = await browser(session, init);
  try {
    if (sheet.size) await b.P.viewport(wide / 2, high / 2, 2);
    const q = ['media', adapter.query ? adapter.query({ trailer: true, name: 'mmo' }, 'l') : '', cfg.query ?? ''].filter(Boolean).join('&');
    await b.P.open(`${site.url}/?${q}`);
    await b.P.eval([wrap(src(join(kit, 'runner.js'))), src(join(kit, 'adapter.js')),
      ...(adapter.inject || []).map((x) => wrap(src(join(root, x.file)), x.after || '')), src(join(kit, 'trailer/capture.js')), src(join(kit, 'trailer/shots.js')),
      rooms, `window.MMO_ZONES[${JSON.stringify(sheet.zone)}].centre = ${JSON.stringify(r.origin)};`,
      src(join(HERE, 'page/path.js')), `window.LAP_SHEET = ${JSON.stringify(sheet)};`, src(join(HERE, 'page/takes.js')),
      src(join(LAYERS, 'page/light.js')), recorder, '1'].join('\n'));
    const want = bare ? { bare: true } : { played: true, light: true, mask: true, seen: false, raw: true };
    for (const l of bare ? ['bare'] : ['played', 'light', 'mask', 'seen', 'lit', 'normal', 'depth']) rmSync(join(out, l), { recursive: true, force: true });
    const opts = { zone: sheet.zone, take: sheet.take, dir: '.', frames: frames ?? sheet.frames, want, look: JSON.parse(src(join(LAYERS, 'light.json'))), offset: r.origin.map((v, i) => v - r.centre[i]), camera: null };
    const t0 = Date.now(), res = await b.P.eval(`MMO_REC.run(${JSON.stringify(opts)}).catch((e) => ({ error: String(e && e.stack || e) }))`, 1800000);
    if (res.error) throw new Error(res.error + (b.errors.length ? '\npage: ' + b.errors.slice(0, 5).join('\n') : ''));
    console.log(`${sheet.zone} ${sheet.take}${bare ? ' bare' : ''}: ${res.frames} frames, ${((Date.now() - t0) / 1000).toFixed(0)} s ${res.log.join(' ; ')}`);
    if (b.errors.length) console.log('page errors: ' + [...new Set(b.errors)].slice(0, 4).join(' | ').slice(0, 900));
  } finally { await b.close(); site.close(); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf('--' + n); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; }, flag = (n) => { const i = args.indexOf('--' + n); if (i < 0) return false; args.splice(i, 1); return true; };
  const session = opt('session', 'mt2'), out = opt('out', null), frames = Number(opt('frames', 0)) || undefined, bare = flag('bare'), [border, name] = (args[0] ?? '').split('/');
  if (!name) { console.error('usage: take.mjs <border>/<take> [--bare] [--frames n] [--session s] [--out dir]'); process.exit(1); }
  const sheet = JSON.parse(src(join(HERE, 'borders', border + '.json'))).takes[name];
  await take({ ...sheet, take: name }, { bare, session, frames, out: resolve(out ?? join(ROOT, 'tmp/mmo-trailer/lap', border, name)) });
}
