// play (frames 1836-1962 of the trailer, 126 frames): three games as a player sees them,
// each with its own camera and its own interface, cut on the beat (edit.json).
//
//   node src/scripts/mmo-trailer/play/cut.mjs [--record]   (--record: play the three takes again first)
//
// The takes are written as the shot's frames untouched: nothing is drawn, graded or
// scaled here. Also writes the silent clip, the board and the marks (dodge, hit, land)
// in shot and film frames for the sound.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, '../../../..');
const WORK = join(ROOT, 'tmp/mmo-trailer/mt18'), OUT = join(ROOT, 'tmp/mmo-trailer/shots/play');
const { film, clips } = JSON.parse(readFileSync(join(HERE, 'edit.json'), 'utf8'));
const name = (n) => String(n).padStart(5, '0') + '.jpg';

if (process.argv.includes('--record')) for (const c of clips) {
  execFileSync('node', [join(HERE, 'record.mjs'), c.zone, c.take, '--frames', String(c.in + c.frames + 4)], { cwd: ROOT, stdio: 'inherit' });
}
mkdirSync(OUT, { recursive: true });
const marks = []; let n = 0;
for (const c of clips) {
  const from = join(WORK, 'takes', c.zone, c.take), take = JSON.parse(readFileSync(join(from, 'take.json'), 'utf8'));
  for (const [what, f] of take.marks) if (f >= c.in && f < c.in + c.frames) marks.push({ zone: c.zone, what, shot: n + f - c.in, film: film + n + f - c.in });
  for (let i = 0; i < c.frames; i++, n++) {
    const src = join(from, name(c.in + i));
    if (!existsSync(src)) throw new Error(`no frame ${src}: run with --record`);
    copyFileSync(src, join(OUT, name(n)));
  }
}
writeFileSync(join(WORK, 'marks.json'), JSON.stringify(marks, null, 1));
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '30', '-i', join(OUT, '%05d.jpg'), '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', join(WORK, 'play.mp4')]);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', join(OUT, '%05d.jpg'), '-vf', "select='not(mod(n,6))+eq(n,23)+eq(n,122)+eq(n,125)',scale=480:-1,tile=6x4", '-frames:v', '1', '-q:v', '3', join(WORK, 'board.jpg')]);
console.log(`${n} frames in ${OUT}`);
for (const m of marks) console.log(`${m.film}  ${m.shot}  ${m.zone}  ${m.what}`);
