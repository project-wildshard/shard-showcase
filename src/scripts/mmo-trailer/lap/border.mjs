#!/usr/bin/env node
// Makes a border from its sheet, borders/<name>.json. See README.md.
//
//   node src/scripts/mmo-trailer/lap/border.mjs <border> [steps] [options]
//     steps: --takes  record the takes (and each once more without its hero)
//            --before the body the runner has before the change, from the hub (sheet: `before`)
//            --near   our own land under the same lens: picture and depth, from the hub
//            --join   the border itself                     (no step named: all three, then the clip)
//            --clip   a silent film of the frames
//     --frames 0-179  --every 1   which frames to join       --samples 48  the hub's
//     --work dir     where the layers are, if not tmp/mmo-trailer/lap/<border>
//     --out dir       default tmp/mmo-trailer/shots/<border>  --session name
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { browser } from '../layers/record.mjs';
import { serve } from '../layers/serve.mjs';
import { stride } from './stride.mjs';
import { take } from './take.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../../../..');
const { values: o, positionals: [name] } = parseArgs({ allowPositionals: true, options: {
  takes: { type: 'boolean' }, near: { type: 'boolean' }, before: { type: 'boolean' }, work: { type: 'string' }, join: { type: 'boolean' }, clip: { type: 'boolean' },
  frames: { type: 'string' }, every: { type: 'string', default: '1' }, samples: { type: 'string', default: '48' }, sub: { type: 'string', default: '12' }, out: { type: 'string' }, session: { type: 'string', default: 'mt2' }, film: { type: 'string' },
} });
if (!name) { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 14).join('\n')); process.exit(1); }
const sheet = JSON.parse(readFileSync(join(HERE, 'borders', name + '.json'), 'utf8')), work = resolve(o.work ?? join(ROOT, 'tmp/mmo-trailer/lap', name)), all = !(o.takes || o.near || o.before || o.join || o.clip);
const out = resolve(o.out ?? join(ROOT, 'tmp/mmo-trailer/shots', name)), [a, b = a] = (o.frames ?? `0-${sheet.frames - 1}`).split('-').map(Number), list = []; for (let f = a; f <= b; f += Number(o.every)) list.push(f);

if (all || o.takes) for (const [k, t] of Object.entries(sheet.takes)) for (const bare of [false, true]) await take({ ...t, take: k }, { bare, session: o.session, out: join(work, k) });
const lens = join(work, [].concat(sheet.camera)[0], 'camera-border.json');
if ((all || o.before) && sheet.before) { // the lens and the stride go to the hub in one file
  const t = [].concat(sheet.camera)[0], file = join(work, 'stride.json'), json = (f) => JSON.parse(readFileSync(f, 'utf8')), L = json(lens), end = Math.min(b, sheet.before.to);
  writeFileSync(file, JSON.stringify({ ...L, stride: stride(json(join(work, t, 'take.json')), sheet.takes[t].way, L) }));
  if (a <= end) execFileSync('node', [join(HERE, '../hub/render.mjs'), sheet.before.shot, '--no-sky', '--camera', file, '--frames', `${a}-${end}`, '--every', o.every, '--samples', o.samples, '--session', o.session + '-hub', '--quiet', '--out', join(work, 'before')], { stdio: 'inherit' });
}
if ((all || o.near) && sheet.near) {
  const hub = (...x) => execFileSync('node', [join(HERE, '../hub/render.mjs'), sheet.near.shot, '--camera', lens, '--frames', `${a}-${b}`, '--every', o.every, '--session', o.session + '-hub', '--quiet', ...x], { stdio: 'inherit' });
  hub('--pass', 'depth', '--out', join(work, 'near-depth')); hub('--samples', o.samples, '--out', join(work, 'near'));
}
if (all || o.join) {
  mkdirSync(out, { recursive: true });
  const site = await serve(ROOT, out), p = await browser(o.session), src = (f) => readFileSync(join(HERE, 'page', f), 'utf8'), t0 = Date.now();
  try {
    await p.P.open(`${site.url}/__mmo/blank`);
    await p.P.eval(['path.js', 'glsl.js', 'border.js'].map(src).join('\n') + '\n1');
    const run = async (code) => { const r = await p.P.eval(`(async () => { try { return { ok: ${code} }; } catch (e) { return { error: String(e && e.stack || e) }; } })()`, 300000); if (r.error) throw new Error(r.error); return r.ok; };
    await run(`await LAP.setup(${JSON.stringify(sheet)}, ${JSON.stringify(relative(ROOT, work))}, ${Number(o.sub)})`);
    for (const f of list) await run(`await LAP.frame(${f})`);
    console.log(`${list.length} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s: ${out}`);
  } finally { await p.close(); site.close(); }
}
if (all || o.clip) {
  const film = resolve(o.film ?? join(ROOT, 'tmp/mmo-trailer/mt2', name + '.mp4')); mkdirSync(dirname(film), { recursive: true });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '30', '-i', join(out, '%05d.jpg'), '-c:v', 'libx264', '-crf', '14', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', film]); console.log(film);
}
if (!existsSync(work)) console.error('nothing recorded yet: run with --takes first');
