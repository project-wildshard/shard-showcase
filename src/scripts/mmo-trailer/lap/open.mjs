#!/usr/bin/env node
// Makes the cold open, film frames 0 to 89: a rider cut in half by a wall of
// light, the dunes and a body of light behind it, Brasscap and a gunslinger
// before it. Frame 0 is the cover of the video.
//
//   node src/scripts/mmo-trailer/lap/open.mjs [steps] [options]
//     --rider    record him in Brasscap       --dunes  record the empty dunes
//     --join     the frames, into tmp/mmo-trailer/shots/open
//     --clip     tmp/mmo-trailer/mt12a/open.mp4, silent
//     (no step named: all of them)
//     --frames 0:20   --out <dir> a try, beside the real ones
//     --sheet <file>  another sheet than borders/open.json   --work <dir> its takes
//
// The sheet is in film frames. `pace` is how fast the game runs against the
// film; `sub` how many pictures make one frame, over half of it, so that what
// is fast is blurred by its own movement. See page/zones-open.js for the rest.
// Run it from the top of the repo.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { browser } from '../layers/record.mjs';
import { serve } from '../layers/serve.mjs';
import { take } from './take.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../../../..'), src = (f) => readFileSync(join(HERE, 'page', f), 'utf8');
const { values: o } = parseArgs({ options: { rider: { type: 'boolean' }, dunes: { type: 'boolean' }, join: { type: 'boolean' }, clip: { type: 'boolean' }, frames: { type: 'string' }, out: { type: 'string' }, sheet: { type: 'string' }, work: { type: 'string' }, session: { type: 'string', default: 'mt12a' } } });
const all = !(o.rider || o.dunes || o.join || o.clip), S = JSON.parse(readFileSync(o.sheet ?? join(HERE, 'borders/open.json'), 'utf8')), work = resolve(o.work ?? join(ROOT, 'tmp/mmo-trailer/lap/open')), out = resolve(o.out ?? join(ROOT, 'tmp/mmo-trailer/shots/open'));

const path = {}; new Function('globalThis', src('path.js'))(path); const { line } = path.LAP_PATH;
/** when each picture is taken: its film frame, and the game's clock then (seconds) */
const film = [], clock = []; { let t = 0, at = 0; const on = (to) => { const n = 16, d = (to - at) / n; for (let k = 0; k < n; k++) t += line(S.pace, at + (k + 0.5) * d) * d / 30; at = to; };
  for (let f = 0; f < S.frames; f++) { const n = Math.max(1, Math.round(line(S.sub ?? 1, f))); for (let j = 0; j < n; j++) { on(f + j / n / 2); film.push(+at.toFixed(5)); clock.push(+t.toFixed(6)); } } }
clock.slice(1).forEach((t, i) => { if (t - clock[i] < 0.001) throw new Error(`film ${film[i]}: ${((t - clock[i]) * 1000).toFixed(2)} ms from one picture to the next, and the game's clock has no step under 1: a smaller \`sub\``); });
// the recorder's clock ticks twice for each picture
const speed = clock.slice(1).flatMap((t, i) => { const v = +((t - clock[i]) * 30).toFixed(6); return [[i + 0.5, v], [i + 1, v]]; });
const common = { base: 'cover', take: 'cover', defs: 'zones-open.js', size: S.size, frames: film.length, film, speed: speed.length ? speed : 0.1, cam: S.cam }, rider = join(work, 'rider'), dunes = join(work, 'dunes');

if (all || o.rider) await take({ ...common, zone: 'brasscap', tall: 2.6, way: S.way, spot: S.spot, ...S.rider }, { session: o.session, out: rider });
if (all || o.dunes) await take({ ...common, zone: 'signal-dunes', way: [1, 0], ...S.dunes }, { session: o.session, out: dunes, bare: true });
if (all || o.join) {
  const [a, b] = (o.frames ?? `0:${S.frames - 1}`).split(':').map(Number), site = await serve(ROOT, out), p = await browser(o.session + '-join'), t0 = Date.now();
  if (!o.frames) rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
  try {
    await p.P.open(`${site.url}/__mmo/blank`); await p.P.eval([src('path.js'), src('zones-open.js'), readFileSync(join(HERE, '../layers/page/light.js'), 'utf8'), src('open.js')].join('\n') + '\n1');
    const run = async (code) => { const r = await p.P.eval(`(async () => { try { await ${code}; return {}; } catch (e) { return { error: String(e && e.stack || e) }; } })()`, 300000); if (r.error) throw new Error(r.error); };
    await run(`OPEN.setup(${JSON.stringify({ ...S, film, clock, look: JSON.parse(readFileSync(join(HERE, '../layers/light.json'), 'utf8')) })}, ${JSON.stringify({ rider: '/' + relative(ROOT, rider), dunes: '/' + relative(ROOT, dunes) })})`);
    for (let f = a; f <= (b ?? a); f++) await run(`OPEN.frame(${f}, '${String(f).padStart(5, '0')}.jpg')`);
    console.log(`open: ${(b ?? a) - a + 1} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s: ${out}`);
  } finally { await p.close(); site.close(); }
}
if (all || o.clip) {
  const to = join(ROOT, 'tmp/mmo-trailer/mt12a'); mkdirSync(to, { recursive: true });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '30', '-i', join(out, '%05d.jpg'), '-c:v', 'libx264', '-crf', '14', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', join(to, 'open.mp4')]);
}
