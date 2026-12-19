#!/usr/bin/env node
// Records a moment of real play in a room: the game's own camera, its own
// interface, its own controls pressed frame by frame. Unlike the layer recorder
// and the blows, which copy the game's canvas, this takes the whole page, for the
// interface is page markup laid over the canvas.
//
//   node src/scripts/mmo-trailer/play/record.mjs <zone> <take id> [options]
//     --frames 42       frames kept (30 a second; the game steps at 60)
//     --lead 0          frames played and thrown away after `act` starts
//     --every 1         keep one frame in so many, for looking round
//     --css 960x540     the window the game sees; the picture is always 1920 wide, so a
//                       smaller window makes a larger interface. A take may name its own (css)
//     --scale 1         of 1920x1080, for try-outs
//     --file f.js       another list of takes than takes/<zone>.js
//     --out dir         default tmp/mmo-trailer/mt18/takes/<zone>/<take id>
//     --session mt18    the browser session
//     --keep 1          leave the browser open
//     --list ids        several takes of the file, one after the other (comma)
//
// A take is an item of the room's own media kit (tools/media: shots.js, clips.js),
// in their scope, so it has their staging helpers:
//   { id, hour, weather, css, view, setup(M, A), act(M, A), each(M, A) }
// setup stages and is not seen; act presses the controls while the frames are kept.
// `M.log(name)` writes the recorded frame of something into take.json, for the sound.
//
// The room is the pinned build in tmp/mmo-trailer/rooms (layers/build-rooms.mjs),
// served as it lies there: nothing is written into it and Vite never runs.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { browser, ROOMS } from '../layers/record.mjs';
import { serve } from '../layers/serve.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../../../..');
const src = (...p) => readFileSync(join(...p), 'utf8');
const wrap = (code, after = '') => `(() => {${code}\n${after}})();`;
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; };
const frames = Number(opt('frames', 42)), lead = Number(opt('lead', 0)), every = Number(opt('every', 1)), scale = Number(opt('scale', 1));
const css = opt('css', ''), file = opt('file', ''), session = opt('session', 'mt18'), keep = opt('keep', ''), list = opt('list', '');
const [zone, one] = args, ids = list ? list.split(',') : [one], outs = opt('out', '');
if (!ROOMS[zone] || !ids[0]) { console.error('usage: record.mjs <zone> <take id> [--frames 42] [--lead 0] [--css 960x540] [--scale 1]'); process.exit(1); }

// what each room is asked for: its best look, nothing of its own dev pages on screen
const QUERY = { cratefall: 'dev&nosw&q=high', 'signal-dunes': 'fresh&tier=desktop&res=1', nalati: 'q=high&shots' };
const root = join(ROOT, 'tmp/mmo-trailer/rooms', ROOMS[zone].room), kit = join(root, 'tools/media');
const adapter = new Function('window', src(kit, 'adapter.js') + '\n;return window.MEDIA_ADAPTER;')({});
const takes = src(file || join(HERE, 'takes', zone + '.js'));
const inject = [wrap(src(kit, 'runner.js')), src(kit, 'adapter.js'), ...(adapter.inject || []).map((x) => wrap(src(root, x.file), x.after || '')),
  wrap(`${src(kit, 'shots.js')}\n${src(kit, 'clips.js')}\n${takes}`, 'MEDIA.shots = []; MEDIA.clips = PLAY;'),
  `MEDIA.marks = []; MEDIA.log = (what) => { MEDIA.marks.push([what, Math.max(0, Math.ceil((__media.frame - MEDIA.f0) / 2) - 1) - ${lead}]); };`, '1'].join('\n');

const site = await serve(join(root, 'dist'), join(ROOT, 'tmp/mmo-trailer/mt18'));
const b = await browser(session, `window.__MEDIA_OPTS = ${JSON.stringify(adapter.init || {})};\n${src(kit, 'init.js')}`);
const { P, errors } = b;
try {
  for (const id of ids) {
    const t0 = Date.now(), out = resolve(outs || join(ROOT, 'tmp/mmo-trailer/mt18/takes', zone), outs ? '' : id);
    const item = await (async () => { const f = new Function('window', 'MEDIA', `const CPI = Math.PI;\n${takes}\nreturn PLAY;`); try { return f({}, {}).find((t) => t.id === id); } catch { return {}; } })() ?? {};
    const [w, h] = (css || item.css || '960x540').split('x').map(Number), view = item.view ?? 'd';
    rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
    await P.viewport(w, h, 1920 / w);
    await P.open(`${site.url}/?media&${QUERY[zone]}`);
    await P.eval(inject);
    const st = await P.eval(`MEDIA.start(${JSON.stringify(id)}, ${JSON.stringify(view)}, { fast: true, real: 3 }), MEDIA.done`, 300000);
    if (st !== 'done') throw new Error(`${id}: ${st} ${await P.eval('MEDIA.error')}\n${errors.slice(0, 4).join('\n')}`);
    await P.eval('MEDIA.f0 = __media.frame; MEDIA.act(); 1');
    if (lead) await P.eval(`MEDIA.step(${lead * 2})`);
    let n = 0;
    for (let i = 0; i < frames; i++) {
      await P.eval('MEDIA.step(2)');
      if (i % every === 0) writeFileSync(join(out, String(n++).padStart(5, '0') + '.jpg'), await P.shot(w, h, scale, 96));
    }
    const [marks, notes] = await P.eval('[MEDIA.marks, MEDIA.notes]');
    writeFileSync(join(out, 'take.json'), JSON.stringify({ zone, id, css: [w, h], lead, frames: n, marks, notes }, null, 1));
    console.log(`${zone} ${id}: ${n} frames, ${((Date.now() - t0) / 1000).toFixed(0)} s  ${marks.map((m) => m.join('@')).join(' ')}  ${notes.join('; ').slice(0, 900)}`);
    if (errors.length) console.log('page errors: ' + [...new Set(errors.splice(0))].slice(0, 4).join(' | ').slice(0, 700));
  }
} finally { await b.close(!keep); site.close(); }
