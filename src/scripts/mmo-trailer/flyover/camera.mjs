#!/usr/bin/env node
// Writes the flight as a camera file, with room to spare round the picture.
//   node src/scripts/mmo-trailer/flyover/camera.mjs <out.json>
import { writeFileSync } from 'node:fs';
import { flight } from './path.js';

const frames = flight(), turn = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a.q.reduce((s, v, i) => s + v * b.q[i], 0)))) * 180 / Math.PI * 30;
writeFileSync(process.argv[2], JSON.stringify({ fps: 30, width: 1920, height: 1080, frames }));
let most = [0, 0], jerk = [0, 0]; for (let f = 1; f < frames.length; f++) { const t = turn(frames[f], frames[f - 1]); if (t > most[0]) most = [t, f]; if (f > 1) { const j = Math.abs(t - turn(frames[f - 1], frames[f - 2])) * 30; if (j > jerk[0]) jerk = [j, f]; } }
console.log(`${frames.length} frames; turns at most ${most[0].toFixed(0)} degrees a second (frame ${most[1]}), changes that by at most ${jerk[0].toFixed(0)} a second (frame ${jerk[1]})`);
