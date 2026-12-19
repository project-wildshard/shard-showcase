// The Wildshard showcase reel: 60 s of eight game zones, 1920x1080 at 30 fps.
//
//   node src/scripts/showcase-reel/cut.mjs [--rooms <dir>] [--out <dir>]
//     [--only type,sound,mix,picture,master]
//
// edit.json is the whole edit: each shot is a run of recorded frames from a
// room's tmp/trailer30/frames/, on a 128 bpm grid. This reads it and makes, in
// <out> (default tmp/showcase-reel):
//
//   showcase-reel-60s.mp4      the master, ~10 Mbps
//   showcase-reel-60s-web.mp4  the same cut under 24 MB
//   showcase-reel-60s.jpg      its first frame, the cover
//
// The steps, each kept in <out>/work so one can be run again by itself:
//   type     zone names and the end card, drawn in a browser (type.html)
//   sound    the score and each room's effects, from the games' own audio code
//   mix      those and a design layer, to one master track (mix.mjs)
//   picture  a lossless piece per shot
//   master   the joined picture and the sound, encoded
// Needs ffmpeg and agent-browser. Rooms are only read. A frame the edit needs
// and a room does not have stops it before any work, with every missing take named.
import { execFile, execFileSync, spawnSync } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { mix } from './mix.mjs';
import { ab, drive, receive, renderSound } from './sound.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d; };
const ROOMS = resolve(arg('rooms', join(homedir(), 'projects/game-demos')));
const OUT = resolve(arg('out', join(HERE, '../../../tmp/showcase-reel')));
const ONLY = arg('only', '').split(',').filter(Boolean);
const FONTS = resolve(arg('fonts', join(HERE, '../../../../showcase.wildshard.io/src/site/public/fonts')));
const step = (n) => !ONLY.length || ONLY.includes(n);
const WORK = join(OUT, 'work');
const NAME = join(OUT, 'showcase-reel-60s');
for (const d of ['type', 'sound', 'pieces']) mkdirSync(join(WORK, d), { recursive: true });

const edit = JSON.parse(readFileSync(join(HERE, 'edit.json'), 'utf8'));
const FPS = edit.fps, SPB = 60 / edit.bpm, TOTAL = Math.round(edit.beats * SPB * FPS);
const frame = (beat) => Math.round(beat * SPB * FPS);
const take = (zone, name) => join(ROOMS, edit.rooms[zone], 'tmp/trailer30/frames', `t30-${name}-l`);
const jpg = (n) => `${String(n).padStart(5, '0')}.jpg`;
const ff = (a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' });

// --- the shots on the frame grid. `late` moves a cut off its beat by that many frames so the blow
// stays on it: 2 for one that comes early in its take, -3 to see the swing before it lands --------
const shots = [];
let beat = 0;
for (const s of edit.shots) { shots.push({ ...s, beat, from: frame(beat) + (s.late ?? 0) }); beat += s.beats; }
const CARD = frame(beat);
shots.forEach((s, i) => { s.n = (shots[i + 1]?.from ?? CARD) - s.from; });
const card = { ...edit.card, n: TOTAL - CARD };
if (beat !== card.beat) throw new Error(`the shots end on beat ${beat}, the card starts on ${card.beat}`);

// --- every frame the edit needs, before any work -------------------------------------------------
const missing = [];
const need = (zone, name, a, n) => {
  const gone = [];
  for (let i = a; i < a + n; i++) if (!existsSync(join(take(zone, name), jpg(i)))) gone.push(i);
  if (gone.length) missing.push(`${zone}/${name}: no frames ${gone[0]}-${gone.at(-1)} in ${take(zone, name)}`);
};
for (const s of shots) need(s.zone, s.take, s.in, s.n);
for (const s of card.shards) { s.count = Math.ceil((card.n - 1) * s.speed) + 2; need(s.zone, s.take, s.in, s.count); }
const last = shots.at(-1);
card.underN = Math.min(card.n, 30);
need(last.zone, last.take, last.in + last.n, card.underN);
if (missing.length) {
  console.error(`showcase-reel: the edit needs recorded frames that are not there.\n  ${missing.join('\n  ')}\nRecord the take again in its room (tools/media/trailer/shoot.mjs), or change edit.json.`);
  process.exit(1);
}

// --- type ------------------------------------------------------------------------------------------
async function type() {
  const dir = join(WORK, 'type');
  rmSync(dir, { recursive: true, force: true }); mkdirSync(dir);
  const server = createServer((req, res) => {
    if (req.method === 'POST') return receive(req, res, dir);
    const [, kind, zone, name, f] = req.url.split('/');
    const file = kind === 'frames' ? join(take(zone, name), f) : kind === 'fonts' ? join(FONTS, zone) : join(HERE, 'type.html');
    if (!existsSync(file)) { res.statusCode = 404; return res.end(); }
    res.setHeader('content-type', kind === 'frames' ? 'image/jpeg' : kind === 'fonts' ? 'font/woff2' : 'text/html');
    return createReadStream(file).pipe(res);
  });
  await new Promise((ok) => { server.listen(0, '127.0.0.1', ok); });
  const url = `http://127.0.0.1:${server.address().port}/`;
  const urls = (zone, name, a, n) => Array.from({ length: n }, (_, i) => `/frames/${zone}/${name}/${jpg(a + i)}`);
  try {
    for (const s of shots) if (s.name) await drive(url, 'label', `window.label(${JSON.stringify(s.name)}, 'name-${s.zone}.png')`);
    const c = { ...card, under: urls(last.zone, last.take, last.in + last.n, card.underN), shards: card.shards.map((s) => ({ ...s, frames: urls(s.zone, s.take, s.in, s.count) })) };
    console.log('card', JSON.stringify(await drive(url, 'card', `window.card(${JSON.stringify(c)}, ${SPB}, ${FPS})`)));
  } finally { server.close(); server.closeAllConnections(); try { await ab('close'); } catch { /* already gone */ } }
}

// --- picture ---------------------------------------------------------------------------------------
const YUV = 'scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709:flags=lanczos,format=yuv420p,setsar=1';
const RAW = ['-c:v', 'libx264', '-preset', 'ultrafast', '-qp', '4', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709'];
function piece(s, i) {
  const v = [];
  if (s.grade) v.push(s.grade);
  const hits = (s.hits ?? []).map(([h, g]) => [frame(s.beat + h) - s.from, g]).filter(([f]) => f >= 0);
  if (hits.length) {
    // a blow pushes in and shakes, and is gone in a third of a second; the shake stays inside the push
    const push = hits.map(([f, g]) => `if(gte(on,${f}),${(0.055 * g).toFixed(4)}*exp(-(on-${f})/4.5),0)`).join('+');
    v.push('scale=3840:2160:flags=bicubic', `zoompan=z='1.0005+${push}':x='(iw-iw/zoom)/2*(1+0.75*sin(on*2.6))':y='(ih-ih/zoom)/2*(1+0.75*cos(on*3.3))':d=1:s=1920x1080:fps=${FPS}`);
  }
  v.push(YUV);
  const a = ['-framerate', String(FPS), '-start_number', String(s.in), '-i', join(take(s.zone, s.take), '%05d.jpg')];
  let graph = `[0:v]${v.join(',')}[p]`;
  if (s.name) {
    a.push('-loop', '1', '-framerate', String(FPS), '-i', join(WORK, 'type', `name-${s.zone}.png`));
    const end = ((s.n - 5) / FPS).toFixed(3);
    graph = `[0:v]${v.join(',')}[q];[1:v]format=rgba,fade=t=in:st=0.07:d=0.2:alpha=1,fade=t=out:st=${end}:d=0.16:alpha=1[l];[q][l]overlay=x='-46*pow(1-min(1,t/0.3),3)':y=0:shortest=1,format=yuv420p[p]`;
  }
  return ['-v', 'error', '-y', ...a, '-filter_complex', graph, '-map', '[p]', '-frames:v', String(s.n), ...RAW, join(WORK, 'pieces', `${String(i).padStart(2, '0')}.mp4`)];
}
async function picture() {
  const run = promisify(execFile);
  const jobs = shots.map((s, i) => piece(s, i));
  jobs.push(['-v', 'error', '-y', '-framerate', String(FPS), '-i', join(WORK, 'type/card-%05d.jpg'), '-vf', YUV, '-frames:v', String(card.n), ...RAW, join(WORK, 'pieces/card.mp4')]);
  const worker = async () => { for (let j = jobs.shift(); j; j = jobs.shift()) await run('ffmpeg', j); };
  await Promise.all([worker(), worker()]); // two encodes at a time: the Mac is shared
  const names = [...shots.map((_, i) => `${String(i).padStart(2, '0')}.mp4`), 'card.mp4'];
  writeFileSync(join(WORK, 'pieces/list.txt'), names.map((n) => `file '${n}'\n`).join(''));
}

// --- sound: one gain to the web's -14 LUFS, then a limiter with room for the AAC encoder's overshoot.
// Not loudnorm: it rides the level, and would flatten the breath and the build. The eq brings the
// balance to that of the rooms' own approved trailers: less at 75 Hz, more where a phone can play ----
const volume = (file, extra = []) => {
  const t = spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...extra, '-i', file, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const tail = t.slice(t.lastIndexOf('Summary:'));
  return { lufs: Number(/I:\s+(-?[\d.]+) LUFS/.exec(tail)[1]), peak: Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(tail)[1]), range: Number(/LRA:\s+(-?[\d.]+) LU/.exec(tail)[1]) };
};
function sound() {
  const raw = join(WORK, 'mix.f32'), F32 = ['-f', 'f32le', '-ar', '48000', '-ac', '2'], wav = join(WORK, 'mix.wav');
  console.log('mix', 'score/effects/design:', mix(edit, join(WORK, 'sound'), raw).balance.join(', '));
  let gain = -14 - volume(raw, F32).lufs, is;
  for (let i = 0; i < 6; i++) {
    ff([...F32, '-i', raw, '-af', `highpass=f=28,${edit.mix.eq},volume=${gain.toFixed(2)}dB,acompressor=threshold=-15dB:ratio=2:attack=12:release=180:knee=6dB,aresample=192000,alimiter=limit=${edit.mix.ceiling}dB:attack=2:release=60:level=false,aresample=48000`, '-c:a', 'pcm_s24le', wav]);
    is = volume(wav);
    if (Math.abs(is.lufs + 14) < 0.1) break;
    gain += (-14 - is.lufs) * 1.15;
  }
  console.log('master track', JSON.stringify(is));
}

// --- master ----------------------------------------------------------------------------------------
function encode(out, rate, max, audio, preset) {
  const log = join(WORK, 'x264');
  const v = ['-f', 'concat', '-safe', '0', '-i', join(WORK, 'pieces/list.txt')];
  const x = ['-c:v', 'libx264', '-preset', preset, '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-b:v', rate, '-maxrate', max, '-bufsize', max, '-g', '60', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-passlogfile', log];
  ff([...v, ...x, '-pass', '1', '-an', '-f', 'null', '-']);
  ff([...v, '-i', join(WORK, 'mix.wav'), '-map', '0:v', '-map', '1:a', ...x, '-pass', '2', '-c:a', 'aac', '-b:a', audio, '-t', String(TOTAL / FPS), '-movflags', '+faststart', out]);
}
function master() {
  encode(`${NAME}.mp4`, '10M', '13M', '256k', 'slow');
  encode(`${NAME}-web.mp4`, '2950k', '5M', '160k', 'slower');
  ff(['-i', `${NAME}.mp4`, '-frames:v', '1', '-q:v', '2', `${NAME}.jpg`]);
  for (const f of [`${NAME}.mp4`, `${NAME}-web.mp4`, `${NAME}.jpg`]) console.log(`${f}  ${(statSync(f).size / 1e6).toFixed(1)} MB`);
  console.log('sound', JSON.stringify(volume(`${NAME}.mp4`)));
}

const CUTS = [...shots.slice(1).map((s) => s.from), CARD].map((f) => (f / FPS).toFixed(3));
if (step('type')) await type();
if (step('sound')) await renderSound(edit, ROOMS, join(WORK, 'sound'), (arg('stems', '')).split(',').filter(Boolean));
if (step('mix')) sound();
if (step('picture')) await picture();
if (step('master')) master();
console.log(`card ${(CARD / FPS).toFixed(3)}\ncuts ${CUTS.join(',')}`);
