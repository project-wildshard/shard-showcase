// The MMO trailer's cutter: timeline.json and edit.json in, the 90.0 s film out (1920x1080, 30 fps).
//
//   node src/scripts/mmo-trailer/cut/cut.mjs [--only picture,sound,mix,encode]
//     [--shots border-1,grid]   redraw only these shots (and the frames a border's wall reaches past them)
//     [--still 45,1368]         draw these film frames into <out>/stills, and stop
//     [--versions voice-a,voice-b,text-only] [--no-captions]
//     [--kit pine,moss]         render these games' effects again (all of them when there are none yet)
//     [--parts title,home]      play only these parts of the score again (score.py lists them)
//     [--from <dir>]            take the shots' folders from here instead of tmp/mmo-trailer/shots
//     [--rooms <dir>] [--out <dir>] [--name animatic]
//
// A shot's real frames go in tmp/mmo-trailer/shots/<shot>/ (00000.jpg or .png, as many as there are);
// whatever is missing is filled by the stand-in edit.json names. Dropping in a folder and running this
// again is all a new take needs. It writes, in <out> (default tmp/mmo-trailer/mt4):
//
//   <name>-<version>.mp4          under 24 MB, the copy to send and to put on a page
//   <name>-<version>-master.mp4   ~10 Mbps
//   <name>.jpg                    the poster: the first frame
//
// Steps, each kept in <out>/work so it can be run again alone: picture (page.html and scenes.js draw every frame in
// one browser), sound (the score, played by score.py and band.py; the games' own effects, one by one, by sound.mjs;
// and world.py, which puts them and what it makes itself on the frames in frames.json), mix (mix.py and mix.json, then
// one gain to -14 LUFS), encode. A frame moved or a level changed needs only `--only sound,mix --parts none`: 25 s.
// The elder's lines are made apart, by voice/voice.sh. check.py measures the result.
// Needs ffmpeg and agent-browser. Rooms are only read.
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ab, drive, receive, renderKit } from './sound.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../../../..');
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d; };
const list = (n, d = '') => arg(n, d).split(',').filter(Boolean);
const ROOMS = resolve(arg('rooms', join(homedir(), 'projects/game-demos')));
const OUT = resolve(arg('out', join(ROOT, 'tmp/mmo-trailer/mt4'))), WORK = join(OUT, 'work'), NAME = arg('name', 'animatic');
const FONTS = resolve(arg('fonts', join(ROOT, '../showcase.wildshard.io/src/site/public/fonts')));
const VERSIONS = list('versions', 'voice-a,voice-b,text-only'), STILL = list('still').map(Number), ONLY = list('only');
const step = (n) => (STILL.length ? n === 'picture' : !ONLY.length || ONLY.includes(n));
for (const d of ['frames', 'score', 'world']) mkdirSync(join(WORK, d), { recursive: true });

const time = JSON.parse(readFileSync(join(HERE, '../timeline.json'), 'utf8')), edit = JSON.parse(readFileSync(join(HERE, 'edit.json'), 'utf8'));
const FPS = time.fps, TOTAL = time.frames, SHOTS = resolve(ROOT, arg('from', edit.shotsDir));
const takeDir = (take) => { const [zone, name] = take.split('/'); return join(ROOMS, edit.rooms[zone], 'tmp/trailer30/frames', `t30-${name}-l`); };
const PY = join(homedir(), 'ml/speech/drama-3/.venv/bin/python'), py = (file, ...a) => execFileSync(PY, ['-B', join(HERE, file), ...a], { stdio: 'inherit' });
const ff = (a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' });

// --- what there is to show, checked before any work --------------------------------------------------
const faces = [['pine/heartpine', 70], ['crate/coil', 30], ['dunes/sight', 40], ['brass/butte', 40], ['moss/ridge', 60], ['sky/reach', 50], ['drift/zone', 60], ['nalati/valley', 40], ['moss/hollow', 60]];
const takes = {}, problems = [];
for (const t of new Set([...Object.values(edit.shots).flatMap((s) => s.stand.map(([, x]) => x.take)), ...edit.borders.list.map((b) => b.move.take), ...faces.map(([t]) => t), 'brass/gallop', 'dunes/sight', 'sky/reach'])) {
  if (!t) continue;
  takes[t] = existsSync(takeDir(t)) ? readdirSync(takeDir(t)).filter((f) => /^\d{5}\.jpg$/.test(f)).length : 0;
  if (!takes[t]) problems.push(`no recorded frames for ${t} in ${takeDir(t)}`);
}
const real = {};
for (const s of time.shots) {
  if (!edit.shots[s.name]) problems.push(`edit.json says nothing about the shot ${s.name}`);
  const dir = join(SHOTS, s.name); if (!existsSync(dir)) continue;
  const names = readdirSync(dir).filter((f) => /^\d{5}\.(jpg|png)$/.test(f)).sort(), at = edit.shots[s.name]?.at ?? 0;
  names.forEach((f, i) => { if (Number(f.slice(0, 5)) !== i) problems.push(`${dir}: ${f} is out of order, expected number ${i}`); });
  if (names.length) real[s.name] = { at, count: names.length, dir, names };
}
if (problems.length && step('picture')) { console.error(`mmo-trailer/cut:\n  ${[...new Set(problems)].slice(0, 20).join('\n  ')}`); process.exit(1); }
if (step('picture')) for (const s of time.shots) { const r = real[s.name], n = s.end - s.start; console.log(`${(s.start / FPS).toFixed(1).padStart(5)} s  ${s.name.padEnd(9)} ${r ? `${Math.min(r.count, n - r.at)} of ${n} frames from ${r.dir}` : 'stand-in'}`); }

// --- picture: every frame drawn in the browser ----------------------------------------------------------
async function picture() {
  const dir = STILL.length ? join(OUT, 'stills') : join(WORK, 'frames'); mkdirSync(dir, { recursive: true });
  const plan = JSON.stringify({ edit, time, takes, faces, rider: edit.rider, captions: !process.argv.includes('--no-captions'), real: Object.fromEntries(Object.entries(real).map(([k, r]) => [k, { at: r.at, count: r.count }])) });
  const three = join(ROOMS, edit.rooms.sky, 'node_modules/three/build'), TYPES = { js: 'text/javascript', jpg: 'image/jpeg', png: 'image/png', woff2: 'font/woff2', html: 'text/html' };
  const server = createServer((req, res) => {
    if (req.method === 'POST') return receive(req, res, dir);
    const [, kind, a, b, c] = req.url.split('?')[0].split('/');
    if (kind === 'plan.json') return res.end(plan);
    const file = { '': join(HERE, 'page.html'), 'scenes.js': join(HERE, 'scenes.js'), three: join(three, a ?? ''), fonts: join(FONTS, a ?? ''), take: c && join(takeDir(`${a}/${b}`), `${c.padStart(5, '0')}.jpg`), shot: real[a] && join(real[a].dir, real[a].names[Number(b)] ?? 'none') }[kind];
    if (!file || !existsSync(file)) { res.statusCode = 404; return res.end(); }
    res.setHeader('content-type', TYPES[file.split('.').pop()] ?? 'text/plain');
    return createReadStream(file).pipe(res);
  });
  await new Promise((ok) => { server.listen(0, '127.0.0.1', ok); });
  const pick = list('shots'), ranges = STILL.length ? STILL.map((f) => [f, f + 1]) : pick.length ? time.shots.filter((s) => pick.includes(s.name)).map((s) => [Math.max(0, s.start - 16), Math.min(TOTAL, s.end + 16)]) : [[0, TOTAL]];
  const t0 = Date.now(), url = `http://127.0.0.1:${server.address().port}/`;
  // in pieces, so a fault names the place and the page never grows old
  const pieces = ranges.flatMap(([a, z]) => Array.from({ length: Math.ceil((z - a) / 300) }, (_, i) => [a + i * 300, Math.min(z, a + i * 300 + 300)]));
  const fresh = (a, z) => Array.from({ length: z - a }, (_, i) => join(dir, `${String(a + i).padStart(5, '0')}.jpg`));
  try { for (const [a, z] of pieces) { if (!STILL.length) for (const f of fresh(a, z)) rmSync(f, { force: true });
    await drive(url, 'film', `window.film(${a}, ${z})`, STILL.length && a !== pieces[0][0]);
    const gone = STILL.length ? [] : fresh(a, z).filter((f) => !existsSync(f)); if (gone.length) throw new Error(`${gone.length} of ${z - a} frames were not drawn, from ${gone[0]}`);
    if (!STILL.length) console.log(`drawn ${a}-${z}  ${((Date.now() - t0) / 1000).toFixed(0)} s`); } } finally { server.close(); server.closeAllConnections(); try { await ab('close'); } catch { /* already gone */ } }
}

// --- sound: the mix per version, one gain to -14 LUFS, then a limiter with room for AAC's overshoot --------------
const volume = (file, extra = []) => {
  const t = spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...extra, '-i', file, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' }).stderr, tail = t.slice(t.lastIndexOf('Summary:'));
  return { lufs: Number(/I:\s+(-?[\d.]+) LUFS/.exec(tail)[1]), peak: Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(tail)[1]), range: Number(/LRA:\s+(-?[\d.]+) LU/.exec(tail)[1]) };
};
function sound(version) {
  const raw = join(WORK, `mix-${version}.f32`), wav = join(WORK, `mix-${version}.wav`), F32 = ['-f', 'f32le', '-ar', '48000', '-ac', '2'];
  const who = /^voice-(.)$/.exec(version)?.[1];
  py('mix.py', WORK, version, ...(who ? [join(OUT, 'voice', who)] : [])); console.log(`${version}:`);
  const tone = readFileSync(join(HERE, 'mix.json'), 'utf8'), { eq, ceiling } = JSON.parse(tone).master;
  let gain = -14 - volume(raw, F32).lufs, is;
  for (let i = 0; i < 6; i++) {
    ff([...F32, '-i', raw, '-af', `highpass=f=28,${eq},volume=${gain.toFixed(2)}dB,aresample=192000,alimiter=limit=${ceiling}dB:attack=2:release=60:level=false,aresample=48000`, '-c:a', 'pcm_s24le', wav]);
    is = volume(wav); if (Math.abs(is.lufs + 14) < 0.1) break;
    gain += (-14 - is.lufs) * 1.15;
  }
  console.log(`  master track ${JSON.stringify(is)}, ${gain.toFixed(1)} dB of gain`);
}

// --- encode: the picture once for each size, then each version's sound laid on it (Apple's AAC: ffmpeg's own overshoots on a blow)
const run = (a) => new Promise((ok, no) => { spawn('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: ['ignore', 'inherit', 'inherit'] }).on('exit', (c) => (c ? no(new Error(`ffmpeg ${c}: ${a.join(' ')}`)) : ok())); });
async function encode() {
  const got = readdirSync(join(WORK, 'frames')).filter((f) => /^\d{5}\.jpg$/.test(f)).length; if (got !== TOTAL) throw new Error(`${got} frames drawn, the film needs ${TOTAL}: run the picture step`);
  const src = ['-framerate', String(FPS), '-i', join(WORK, 'frames/%05d.jpg'), '-vf', 'scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709:flags=lanczos,format=yuv420p,setsar=1'];
  const x = (rate, max, preset) => ['-c:v', 'libx264', '-preset', preset, '-profile:v', 'high', '-b:v', rate, '-maxrate', max, '-bufsize', max, '-g', '60', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709'];
  if (!process.argv.includes('--sound-only')) {
    const two = async (out, rate, max, preset) => { const log = join(WORK, `x264-${out}`); await run([...src, ...x(rate, max, preset), '-passlogfile', log, '-pass', '1', '-an', '-f', 'null', '-']); await run([...src, ...x(rate, max, preset), '-passlogfile', log, '-pass', '2', '-an', join(WORK, out)]); };
    await Promise.all([two('master.mp4', '10M', '14M', 'medium'), two('web.mp4', '1830k', '4600k', 'slow')]); // two encodes: the Mac is shared
    ff(['-i', join(WORK, 'frames/00000.jpg'), '-q:v', '2', join(OUT, `${NAME}.jpg`)]);
  }
  for (const v of VERSIONS) for (const [video, rate, end] of [['master.mp4', '256k', '-master'], ['web.mp4', '256k', '']]) {
    const out = join(OUT, `${NAME}-${v}${end}.mp4`);
    ff(['-i', join(WORK, video), '-i', join(WORK, `mix-${v}.wav`), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac_at', '-b:a', rate, '-t', String(TOTAL / FPS), '-movflags', '+faststart', out]);
    const mb = statSync(out).size / 1e6, is = volume(out); console.log(`${out}  ${mb.toFixed(1)} MB  ${JSON.stringify(is)}`); if (is.peak > -1) throw new Error(`${out} peaks at ${is.peak} dBTP: lower master.ceiling in mix.json`); if (!end && mb > 24) throw new Error(`${out} is over 24 MB`);
  }
}

if (STILL.length) rmSync(join(OUT, 'stills'), { recursive: true, force: true });
if (step('picture')) await picture();
if (step('sound')) {
  const kit = join(WORK, 'kit'), again = list('kit'), parts = list('parts');
  if (again.length || !existsSync(join(kit, 'done'))) { await renderKit(edit.rooms, ROOMS, kit, again); writeFileSync(join(kit, 'done'), ''); }
  if (parts[0] !== 'none') py('score.py', join(WORK, 'score'), ...parts);
  py('world.py', kit, join(WORK, 'world'));
}
if (step('mix')) for (const v of VERSIONS) sound(v);
if (step('encode')) await encode();
writeFileSync(join(WORK, 'cuts.txt'), `${time.shots.slice(1).map((s) => (s.start / FPS).toFixed(3)).join(',')}\n`);
