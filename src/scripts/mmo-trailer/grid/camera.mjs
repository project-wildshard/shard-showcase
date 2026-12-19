#!/usr/bin/env node
// Writes the lens of a shot (grid or card) as a camera file for record.mjs,
// straight from the path: the hub cannot, as it needs the recordings to start.
//
//   node src/scripts/mmo-trailer/grid/camera.mjs <grid|card> <out.json>
import { writeFileSync } from 'node:fs';
import * as paths from '../hub/modules/grid/path.js';

const [shot, out] = process.argv.slice(2);
if (!['grid', 'card'].includes(shot) || !out) { console.error('usage: camera.mjs <grid|card> <out.json>'); process.exit(1); }
const frames = paths[shot]();
writeFileSync(out, JSON.stringify({ fps: 30, frames }));
console.log(`${shot}: ${frames.length} frames to ${out}`);
