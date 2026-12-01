// The nine-room hype trailer: 45 s, 1920x1080, 30 fps, cut with ffmpeg
// from each clean room's own 30 s trailer (docs/media/trailer/) and, for a
// room with no trailer yet, from its golden stills as sliding panels.
//
//   node src/scripts/hype-trailer/cut.mjs [--rooms <dir>] [--out <dir>]
//
// Three acts: the worlds (a vista per room, 1.2 s each, on Cratefall's
// 150 bpm score), the things to do (per room something to ride, glide or
// sail, then a fight, each with its own sound), then a boss per room on
// Cratefall's beat and a 3x3 grid of every room's title card. A sound
// design layer (booms, risers, whooshes) is made here from noise and
// sines, and the whole is mastered to -12 LUFS.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

const arg = (name, dflt) => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : dflt;
};
const ROOMS = resolve(arg('--rooms', join(homedir(), 'projects/game-demos')));
const OUT = resolve(arg('--out', 'tmp/hype-trailer/out'));
const PIECES = join(OUT, 'pieces');
mkdirSync(PIECES, { recursive: true });

const FPS = 30;
const W = 1920;
const H = 1080;
const LEN = 45;

/** Each room's 30 s landscape trailer, and where its title card starts. */
const TRAILER = {
  cratefall: ['showcase-zone-clean-room', 'cratefall', 26.0],
  nalati: ['nalati-clean-room', 'nalati', 26.0],
  sky: ['sky-reach-clean-room', 'sky-reach', 26.54],
  dunes: ['signal-dunes-clean-room', 'signal-dunes', 25.0],
  pine: ['pine-hollow-clean-room', 'pine-hollow', 25.0],
  dragon: ['nine-dragon-clean-room', 'nine-dragon-stack', 26.43],
  drift: ['driftwood-clean-room', 'driftwood', 26.54],
  moss: ['mossgate-clean-room', 'mossgate', 25.0],
};
const file = (room) => {
  const [dir, name] = TRAILER[room];
  return join(ROOMS, dir, 'docs/media/trailer', `${name}-30s.mp4`);
};
const BRASS = join(ROOMS, 'brasscap-clean-room/docs/media/golden');
const still = (name) => join(BRASS, `${name}.jpg`);
const BRASS_SUB = 'A RAILROAD TOWN AT THE END OF A LONG SUNSET';
const BRASS_END = 'TAKE THE SHERIFF’S DOLLAR.';

// Video: [room, from seconds, frames, what] or ['brass', [stills], frames, what].
// Every `from` sits inside one shot of that room's trailer (its cuts.json).
const VIDEO = [
  // Act 1, the worlds: 36 frames each (10.8 s).
  ['drift', 0.6, 36, 'the sea', { punch: true }],
  ['sky', 11.1, 36, 'Old Mossback and his island'],
  ['dragon', 4.6, 36, 'the night market'],
  ['dunes', 0.8, 36, 'first sight'],
  ['pine', 3.3, 36, 'the Heartpine'],
  ['nalati', 5.6, 36, 'the herd'],
  ['moss', 0.6, 36, 'the hollow at dawn'],
  ['brass', ['widows-needle', 'town-from-above', 'needles'], 36, 'the mesa'],
  ['cratefall', 0.6, 36, 'Brasswick'],
  // Act 2, things to do and then a fight (26.6 s).
  ['pine', 12.6, 36, 'the city in the crowns'],
  ['pine', 18.3, 48, 'the crystal cave'],
  ['nalati', 8.3, 42, 'kokpar on horseback'],
  ['nalati', 12.6, 48, 'horse archery'],
  ['moss', 12.2, 42, 'the millrace'],
  ['moss', 8.4, 48, 'the fire staff'],
  ['dunes', 7.1, 33, 'the sand slide'],
  ['dunes', 13.6, 42, 'the dune fight'],
  ['brass', ['depot', 'hollow', 'saloon'], 90, 'depot, hollow, saloon'],
  ['drift', 5.9, 30, 'the zipline'],
  ['drift', 9.3, 24, 'the manta ride'],
  ['drift', 16.2, 36, 'the sword'],
  ['sky', 4.8, 30, 'the Kite Run'],
  ['sky', 9.1, 30, 'the dive'],
  ['sky', 17.4, 30, 'the Cinder Gull'],
  ['dragon', 6.8, 27, 'the umbrella glide'],
  ['dragon', 13.4, 36, 'the jian'],
  ['dragon', 15.6, 36, 'the fireworks'],
  ['cratefall', 13.3, 42, 'the warden'],
  ['cratefall', 20.8, 48, 'the Crate Titan'],
  // Act 3, a boss per room on Cratefall's 150 bpm beat (3.6 s) ...
  ['sky', 24.3, 12, 'Vane Harrow'],
  ['drift', 24.0, 12, 'the Pearl Warden'],
  ['dragon', 24.9, 12, 'the dragon'],
  ['nalati', 23.8, 12, 'the khan'],
  ['dunes', 22.6, 12, 'Uzur'],
  ['pine', 21.7, 12, 'the king'],
  ['moss', 21.6, 12, 'the Old Hush'],
  ['brass', ['mother-lode', 'perdition', 'storm'], 12, 'the deep'],
  ['cratefall', 23.0, 12, 'the Crate Titan'],
  // ... and all nine title cards (4 s), held to the last frame.
  ['grid', null, 120, 'all nine'],
];

// Sound: [room, from seconds, seconds], back to back. Act 2 follows its
// pictures; Brasscap rides on from the dune fight; Cratefall's titan runs
// on into its own beat and title sting under the finale.
const AUDIO = [
  ['cratefall', 2.4, 10.8],
  ['pine', 12.6, 1.2],
  ['pine', 18.3, 1.6],
  ['nalati', 8.3, 1.4],
  ['nalati', 12.6, 1.6],
  ['moss', 12.2, 1.4],
  ['moss', 8.4, 1.6],
  ['dunes', 7.1, 1.1],
  ['dunes', 13.6, 4.4],
  ['drift', 5.9, 1.0],
  ['drift', 9.3, 0.8],
  ['drift', 16.2, 1.2],
  ['sky', 4.8, 1.0],
  ['sky', 9.1, 1.0],
  ['sky', 17.4, 1.0],
  ['dragon', 6.8, 0.9],
  ['dragon', 13.4, 1.2],
  ['dragon', 15.6, 1.2],
  ['cratefall', 19.4, 10.6],
];

// The sound design layer, in seconds on the trailer's clock.
const BOOMS = [
  [0.0, 1.0],
  [10.8, 1.0],
  [37.4, 0.7],
  [41.0, 1.0],
];
const RISERS = [10.8, 37.4]; // each ends on its boom
const WHOOSHES = [13.6, 16.6, 19.6, 22.1, 25.1, 28.1, 31.1, 34.4]; // into each room's turn

const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
const X264 = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p', '-r', `${FPS}`];

const totalFrames = VIDEO.reduce((n, v) => n + v[2], 0);
const totalAudio = AUDIO.reduce((n, a) => n + a[2], 0);
if (totalFrames !== LEN * FPS) throw new Error(`video is ${totalFrames} frames, not ${LEN * FPS}`);
if (Math.abs(totalAudio - LEN) > 1e-6) throw new Error(`sound is ${totalAudio} s, not ${LEN}`);
for (const room of Object.keys(TRAILER)) {
  if (!existsSync(file(room))) throw new Error(`no trailer: ${file(room)}`);
}

/** Three portrait stills side by side, sliding up in turn, each panning slowly. */
function panels(stills, frames, out) {
  const pw = 636;
  const gap = 6;
  const stagger = frames > 24 ? 3 : 1;
  const inputs = stills.flatMap((s) => ['-loop', '1', '-framerate', `${FPS}`, '-t', `${frames / FPS}`, '-i', still(s)]);
  const parts = stills.map((_, i) => {
    const dir = i % 2 ? `(ih-${H})*(1-n/${frames})` : `(ih-${H})*n/${frames}`;
    return `[${i}:v]scale=${pw}:-2,crop=${pw}:${H}:0:'${dir}',setsar=1[p${i}]`;
  });
  let chain = `color=c=black:s=${W}x${H}:r=${FPS}:d=${frames / FPS}[b0]`;
  stills.forEach((_, i) => {
    const x = i * (pw + gap);
    const k = i * stagger;
    const y = `if(lt(n,${k}),${H},if(lt(n,${k + 4}),${H}*(1-(n-${k})/4),0))`;
    chain += `;[b${i}][p${i}]overlay=x=${x}:y='${y}':eval=frame[b${i + 1}]`;
  });
  ff([
    ...inputs,
    '-filter_complex',
    `${parts.join(';')};${chain}`,
    '-map',
    `[b${stills.length}]`,
    '-frames:v',
    `${frames}`,
    ...X264,
    out,
  ]);
}

/** Brasscap's title card, drawn like the others: a frame, a heavy title. */
function brassCard(out) {
  const font = '/System/Library/Fonts/Supplemental/Arial Black.ttf';
  const thin = '/System/Library/Fonts/Supplemental/Arial Bold.ttf';
  execFileSync('magick', [
    still('town-from-above'),
    '-resize',
    '640x',
    '-gravity',
    'center',
    '-crop',
    '640x360+0+0',
    '+repage',
    '-fill',
    '#0006',
    '-draw',
    'rectangle 0,0 640,360',
    '-font',
    font,
    '-pointsize',
    '54',
    '-kerning',
    '2',
    '-fill',
    '#0008',
    '-annotate',
    '+2-28',
    'BRASSCAP',
    '-fill',
    'white',
    '-annotate',
    '+0-30',
    'BRASSCAP',
    '-pointsize',
    '30',
    '-fill',
    '#0008',
    '-annotate',
    '+2+22',
    'MESA',
    '-fill',
    'white',
    '-annotate',
    '+0+20',
    'MESA',
    '-font',
    thin,
    '-pointsize',
    '11',
    '-fill',
    'white',
    '-annotate',
    '+0+62',
    BRASS_SUB,
    '-fill',
    '#f3c46b',
    '-annotate',
    '+0+82',
    BRASS_END,
    out,
  ]);
}

/** All nine title cards in a 3x3 grid with thin gutters, popping in one by one. */
function grid(frames, out) {
  const order = ['cratefall', 'nalati', 'sky', 'dunes', 'pine', 'dragon', 'drift', 'moss'];
  const card = join(PIECES, 'brass-card.png');
  brassCard(card);
  const inputs = order.flatMap((r) => ['-ss', `${TRAILER[r][2]}`, '-t', `${frames / FPS}`, '-i', file(r)]);
  inputs.push('-loop', '1', '-framerate', `${FPS}`, '-t', `${frames / FPS}`, '-i', card);
  const cw = W / 3;
  const ch = H / 3;
  const g = 3; // half a gutter
  const cells = [...order, 'brass'].map((_, i) => {
    const k = i * 3;
    return (
      `[${i}:v]fps=${FPS},scale=${cw - 2 * g}:${ch - 2 * g},setsar=1,pad=${cw}:${ch}:${g}:${g}:black,` +
      `tpad=start=${k}:start_mode=add:color=black:stop=${frames}:stop_mode=clone,trim=end_frame=${frames}[c${i}]`
    );
  });
  const layout = Array.from({ length: 9 }, (_, i) => `${(i % 3) * cw}_${Math.floor(i / 3) * ch}`).join('|');
  const stack = `${cells.map((_, i) => `[c${i}]`).join('')}xstack=inputs=9:layout=${layout}[g]`;
  ff([...inputs, '-filter_complex', `${cells.join(';')};${stack}`, '-map', '[g]', '-frames:v', `${frames}`, ...X264, out]);
}

/** One shot from a room's trailer; `punch` opens it with a fast push-in. */
function shot(room, from, frames, opts, out) {
  // A light grade so every room reads rich next to the others.
  const base = `fps=${FPS},scale=${W}:${H},setsar=1,eq=contrast=1.05:saturation=1.15`;
  const vf = opts?.punch
    ? `${base},zoompan=z='1.14-0.14*min(on/14\\,1)':d=1:x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':s=${W}x${H}:fps=${FPS}`
    : base;
  ff(['-ss', `${from}`, '-i', file(room), '-an', '-vf', vf, '-frames:v', `${frames}`, ...X264, out]);
}

const pieces = VIDEO.map(([room, from, frames, , opts], i) => {
  const out = join(PIECES, `${String(i).padStart(2, '0')}-${room}.mp4`);
  if (room === 'grid') grid(frames, out);
  else if (room === 'brass') panels(from, frames, out);
  else shot(room, from, frames, opts, out);
  return out;
});
const list = join(PIECES, 'list.txt');
writeFileSync(list, pieces.map((p) => `file '${p}'`).join('\n') + '\n');
const video = join(PIECES, 'video.mp4');
ff(['-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', video]);

/** A piece's integrated loudness in LUFS, so each can be matched. */
function lufs(room, from, dur) {
  const r = spawnSync(
    'ffmpeg',
    ['-hide_banner', '-ss', `${from}`, '-t', `${dur}`, '-i', file(room), '-vn', '-af', 'ebur128', '-f', 'null', '-'],
    { encoding: 'utf8' },
  );
  const m = [...r.stderr.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop();
  if (!m) throw new Error(`no loudness for ${room} at ${from}`);
  return Number(m[1]);
}

// The score: trim each piece, match it to -16 LUFS (the rooms mix their
// trailers at different levels), 15 ms fades so no cut clicks, joined.
const music = join(PIECES, 'music.wav');
{
  const ins = AUDIO.flatMap(([room]) => ['-i', file(room)]);
  const fl = AUDIO.map(([room, from, dur], i) => {
    const gain = Math.min(10, -16 - lufs(room, from, dur)).toFixed(1);
    const fo = (dur - 0.015).toFixed(3);
    return `[${i}:a]atrim=start=${from}:duration=${dur},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=${gain}dB,afade=t=in:d=0.015,afade=t=out:st=${fo}:d=0.015[a${i}]`;
  });
  const cat = `${AUDIO.map((_, i) => `[a${i}]`).join('')}concat=n=${AUDIO.length}:v=0:a=1[m]`;
  ff([...ins, '-filter_complex', `${fl.join(';')};${cat}`, '-map', '[m]', '-t', `${LEN}`, '-c:a', 'pcm_s24le', music]);
}

// The sound design: a sub boom with a noise crack, a two-second riser (a
// rising sine and swelling noise) into each boom, and a short air whoosh
// into each room's turn in Act 2.
const fx = join(PIECES, 'fx.wav');
{
  const src = [];
  const at = (expr, start) => `${expr},adelay=${Math.round(start * 1000)}:all=1`;
  BOOMS.forEach(([t, g]) => {
    const e = `${g}*(0.75*sin(2*PI*(36*t+110*(1-exp(-11*t))/11))*exp(-2.2*t)+0.4*(random(0)*2-1)*exp(-35*t))`;
    src.push(at(`aevalsrc=exprs='${e}|${e}':s=48000:d=2.2,lowpass=f=5000`, t));
  });
  RISERS.forEach((t) => {
    const e = `0.22*pow(t/2,2.2)*sin(2*PI*(160*t+330*t*t))`;
    src.push(at(`aevalsrc=exprs='${e}|${e}':s=48000:d=2`, t - 2));
    src.push(
      at(
        `anoisesrc=d=2:c=pink:a=0.5:r=48000,highpass=f=700,afade=t=in:d=1.95:curve=exp,afade=t=out:st=1.95:d=0.05,aformat=channel_layouts=stereo`,
        t - 2,
      ),
    );
  });
  WHOOSHES.forEach((t, i) => {
    src.push(
      at(
        `anoisesrc=d=0.45:c=pink:a=0.35:r=48000:seed=${i + 7},highpass=f=350,lowpass=f=7000,afade=t=in:d=0.38:curve=exp,afade=t=out:st=0.38:d=0.07,aformat=channel_layouts=stereo`,
        t - 0.45,
      ),
    );
  });
  const graph = src.map((s, i) => `${s}[s${i}]`).join(';');
  const mix = `${src.map((_, i) => `[s${i}]`).join('')}amix=inputs=${src.length}:normalize=0:duration=longest,apad=whole_dur=${LEN},atrim=end=${LEN}[f]`;
  ff(['-filter_complex', `${graph};${mix}`, '-map', '[f]', '-c:a', 'pcm_s24le', fx]);
}

// The master: score and design together, glued with a compressor, a
// little low end and width, a limiter, then -12 LUFS at -2 dBTP.
const audio = join(PIECES, 'audio.m4a');
ff([
  '-i',
  music,
  '-i',
  fx,
  '-filter_complex',
  `[0:a][1:a]amix=inputs=2:normalize=0:duration=first,acompressor=threshold=0.125:ratio=3:attack=8:release=160:makeup=1.6,bass=g=2.5:f=80,extrastereo=m=1.2,alimiter=limit=0.7:level=false,loudnorm=I=-12:TP=-2:LRA=9,aresample=48000,afade=t=out:st=${LEN - 0.25}:d=0.25[a]`,
  '-map',
  '[a]',
  '-t',
  `${LEN}`,
  '-c:a',
  'aac',
  '-b:a',
  '256k',
  audio,
]);

const final = join(OUT, 'nine-rooms-45s.mp4');
ff(['-i', video, '-i', audio, '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', '-t', `${LEN}`, final]);
writeFileSync(
  join(OUT, 'edit.json'),
  JSON.stringify(
    VIDEO.map(([room, , frames, what]) => [room, frames, what]),
    null,
    0,
  ),
);
console.log(final);
