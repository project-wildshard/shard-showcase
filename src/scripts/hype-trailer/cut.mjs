// The nine-room hype trailer: 45 s, 1920x1080, 30 fps, cut with ffmpeg
// from each clean room's own 30 s trailer (docs/media/trailer/) and, for a
// room with no trailer yet, from its golden stills as sliding panels.
//
//   node src/scripts/hype-trailer/cut.mjs [--rooms <dir>] [--out <dir>]
//
// Three acts: nine vistas (1.2 s each, three beats of one score), nine
// action beats (each with its own room's sound), then a flash montage on
// Cratefall's beat grid and a 3x3 grid of every room's title card.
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
const BRASS_CARD = {
  title: 'BRASSCAP MESA',
  sub: 'A RAILROAD TOWN AT THE END OF A LONG SUNSET',
  end: 'TAKE THE SHERIFF’S DOLLAR.',
};

// Video: [room, from seconds, frames] or ['brass', [three stills], frames].
const VIDEO = [
  // Act 1: nine worlds, 36 frames each (10.8 s).
  ['sky', 0.6, 36],
  ['drift', 0.6, 36],
  ['dragon', 0.5, 36],
  ['dunes', 0.8, 36],
  ['pine', 3.3, 36],
  ['nalati', 5.8, 36],
  ['moss', 0.6, 36],
  ['brass', ['widows-needle', 'town-from-above', 'needles'], 36],
  ['cratefall', 0.6, 36],
  // Act 2: the action, about 3 s each (26.6 s).
  ['pine', 21.0, 84],
  ['nalati', 10.0, 90],
  ['moss', 20.0, 90],
  ['dunes', 13.5, 75],
  ['brass', ['depot', 'hollow', 'saloon'], 90],
  ['drift', 23.4, 90],
  ['sky', 21.1, 90],
  ['dragon', 13.35, 99],
  ['cratefall', 19.4, 90],
  // Act 3: a flash per room on Cratefall's 150 bpm beat (3.6 s) ...
  ['sky', 9.6, 12],
  ['drift', 22.0, 12],
  ['dragon', 24.4, 12],
  ['nalati', 24.0, 12],
  ['dunes', 23.2, 12],
  ['pine', 18.4, 12],
  ['moss', 6.6, 12],
  ['brass', ['mother-lode', 'perdition', 'storm'], 12],
  ['cratefall', 23.0, 12],
  // ... and all nine title cards (4 s).
  ['grid', null, 120],
];

// Sound: [room, from seconds, seconds]; the pieces run back to back.
const AUDIO = [
  ['cratefall', 2.4, 10.8], // its 150 bpm score from the first downbeat
  ['pine', 21.0, 2.8],
  ['nalati', 10.0, 3.0],
  ['moss', 20.0, 3.0],
  ['dunes', 13.5, 5.5], // runs on under Brasscap: the desert's sound
  ['drift', 23.4, 3.0],
  ['sky', 21.1, 3.0],
  ['dragon', 13.35, 3.3],
  ['cratefall', 19.4, 10.6], // the titan, its flash beats and its card
];

const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
const X264 = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p', '-r', `${FPS}`];

const totalFrames = VIDEO.reduce((n, v) => n + v[2], 0);
const totalAudio = AUDIO.reduce((n, a) => n + a[2], 0);
if (totalFrames !== 45 * FPS) throw new Error(`video is ${totalFrames} frames, not ${45 * FPS}`);
if (Math.abs(totalAudio - 45) > 1e-6) throw new Error(`sound is ${totalAudio} s, not 45`);
for (const room of Object.keys(TRAILER)) {
  if (!existsSync(file(room))) throw new Error(`no trailer: ${file(room)}`);
}

/** Three portrait stills side by side, sliding in, each panning slowly. */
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
    // Slide each panel up into place over 4 frames from its start.
    const y = `if(lt(n,${k}),${H},if(lt(n,${k + 4}),${H}*(1-(n-${k})/4),0))`;
    chain += `;[b${i}][p${i}]overlay=x=${x}:y='${y}':eval=frame[b${i + 1}]`;
  });
  ff([...inputs, '-filter_complex', `${parts.join(';')};${chain}`, '-map', `[b${stills.length}]`,
    '-frames:v', `${frames}`, ...X264, out]);
}

/** Brasscap's title card, drawn like the others: a frame, a heavy title. */
function brassCard(out) {
  const font = '/System/Library/Fonts/Supplemental/Arial Black.ttf';
  const thin = '/System/Library/Fonts/Supplemental/Arial Bold.ttf';
  execFileSync('magick', [still('town-from-above'), '-resize', '640x', '-gravity', 'center', '-crop', '640x360+0+0',
    '+repage', '-fill', '#0006', '-draw', 'rectangle 0,0 640,360',
    '-font', font, '-pointsize', '54', '-kerning', '2', '-fill', '#0008', '-annotate', '+2-28', 'BRASSCAP',
    '-fill', 'white', '-annotate', '+0-30', 'BRASSCAP',
    '-pointsize', '30', '-fill', '#0008', '-annotate', '+2+22', 'MESA', '-fill', 'white', '-annotate', '+0+20', 'MESA',
    '-font', thin, '-pointsize', '11', '-kerning', '2', '-fill', 'white', '-annotate', '+0+62', BRASS_CARD.sub,
    '-fill', '#f3c46b', '-annotate', '+0+82', BRASS_CARD.end, out]);
}

/** All nine title cards in a 3x3 grid, popping in one by one. */
function grid(frames, out) {
  const order = ['cratefall', 'nalati', 'sky', 'dunes', 'pine', 'dragon', 'drift', 'moss'];
  const card = join(PIECES, 'brass-card.png');
  brassCard(card);
  const inputs = order.flatMap((r) => ['-ss', `${TRAILER[r][2]}`, '-t', `${frames / FPS}`, '-i', file(r)]);
  inputs.push('-loop', '1', '-framerate', `${FPS}`, '-t', `${frames / FPS}`, '-i', card);
  const cw = W / 3;
  const ch = H / 3;
  const cells = [...order, 'brass'].map((_, i) => {
    const k = i * 3; // each cell waits 3 frames more than the last
    return `[${i}:v]fps=${FPS},scale=${cw}:${ch},setsar=1,tpad=start=${k}:start_mode=add:color=black:stop=${frames}:stop_mode=clone,trim=end_frame=${frames}[c${i}]`;
  });
  const layout = Array.from({ length: 9 }, (_, i) => `${(i % 3) * cw}_${Math.floor(i / 3) * ch}`).join('|');
  const stack = `${cells.map((_, i) => `[c${i}]`).join('')}xstack=inputs=9:layout=${layout}[g]`;
  ff([...inputs, '-filter_complex', `${cells.join(';')};${stack}`, '-map', '[g]', '-frames:v', `${frames}`, ...X264, out]);
}

const pieces = VIDEO.map(([room, from, frames], i) => {
  const out = join(PIECES, `${String(i).padStart(2, '0')}-${room}.mp4`);
  if (room === 'grid') grid(frames, out);
  else if (room === 'brass') panels(from, frames, out);
  else {
    ff(['-ss', `${from}`, '-i', file(room), '-an', '-vf', `fps=${FPS},scale=${W}:${H},setsar=1`,
      '-frames:v', `${frames}`, ...X264, out]);
  }
  return out;
});
const list = join(PIECES, 'list.txt');
writeFileSync(list, pieces.map((p) => `file '${p}'`).join('\n') + '\n');
const video = join(PIECES, 'video.mp4');
ff(['-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', video]);

/** A piece's integrated loudness in LUFS, so each can be matched. */
function lufs(room, from, dur) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-ss', `${from}`, '-t', `${dur}`, '-i', file(room), '-vn',
    '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' });
  const m = [...r.stderr.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop();
  if (!m) throw new Error(`no loudness for ${room} at ${from}`);
  return Number(m[1]);
}

// Sound: trim each piece, match it to -15 LUFS (the rooms mix their
// trailers at different levels), a 20 ms fade at both ends so no cut
// clicks, join them, then bring the whole to -14 LUFS under a limiter.
const ains = AUDIO.flatMap(([room]) => ['-i', file(room)]);
const afl = AUDIO.map(([room, from, dur], i) => {
  const gain = Math.min(10, -15 - lufs(room, from, dur)).toFixed(1);
  const fo = (dur - 0.02).toFixed(3);
  return `[${i}:a]atrim=start=${from}:duration=${dur},asetpts=PTS-STARTPTS,aresample=48000,volume=${gain}dB,afade=t=in:d=0.02,afade=t=out:st=${fo}:d=0.02[a${i}]`;
});
const acat = `${AUDIO.map((_, i) => `[a${i}]`).join('')}concat=n=${AUDIO.length}:v=0:a=1,alimiter=limit=0.7:level=false,loudnorm=I=-14:TP=-2:LRA=11,aresample=48000,afade=t=out:st=44.3:d=0.7[aout]`;
const audio = join(PIECES, 'audio.m4a');
ff([...ains, '-filter_complex', `${afl.join(';')};${acat}`, '-map', '[aout]', '-t', '45', '-c:a', 'aac', '-b:a', '256k', audio]);

const final = join(OUT, 'nine-rooms-45s.mp4');
ff(['-i', video, '-i', audio, '-map', '0:v', '-map', '1:a', '-vf', `fade=t=out:st=44.3:d=0.7`, ...X264,
  '-c:a', 'copy', '-movflags', '+faststart', '-t', '45', final]);
console.log(final);
