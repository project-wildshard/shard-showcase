// The eight squares round the village: where they are, how each is graded and
// what its broken edge is made of.
import { cell, noise2, smooth } from '../../core/rng.js';

export const PITCH = 562.5, HALF = 250;
// gain, gamma (under 1 lifts the dark), saturation, tint: the small grade that lets eight pictures stand side by side.
// turf: its ground, for the land bridges; gates: road ends whose height the top view cannot see; roof: higher than this is a tree
// open: from where to where, along its south side, a canyon runs out and there is no edge
// cap: our rock starts no higher than this, under the room's own
// stand: what is higher than this at the edge is not bitten
// ghost: the room has an invisible thing that covers; black: higher than this, pure black is that too
// leaf: the green of trees the room draws too pale, and from how high up; rock: the cliff under its edge; worn: how deep, in metres, the edge is bitten; deep: how far down the cliff goes
export const ZONES = [
  { zone: 'pine-hollow', cell: [0, -1], gain: 1.75, gamma: 1.2, sat: 1.3, tint: [0.74, 1.04, 0.84], rock: [0x5f5a4a, 0x3f3c30], worn: 0, turf: 0x6e6a2e, roof: 24, black: 48, leaf: [0.11, 0.50, 0.19, 16], gates: { w: -11, e: -11 } },
  { zone: 'cratefall', cell: [-1, -1], ghost: true, black: 30, gain: 1.45, gamma: 1.3, sat: 1.4, tint: [0.70, 0.95, 1.42], rock: [0x8f8f88, 0x5d6066], worn: 9, stand: 3, turf: 0x7c8264 },
  { zone: 'signal-dunes', cell: [-1, 0], gain: 0.95, gamma: 1, sat: 1.06, tint: [1, 1, 1], rock: [0xb08a62, 0x7d5d45], worn: 9, stand: 12, cap: 12, turf: 0xc79a66 },
  { zone: 'brasscap', cell: [-1, 1], gain: 1.35, gamma: 0.8, sat: 1, tint: [1, 1, 1], rock: [0x9a4f30, 0x642e1e], worn: 9, stand: 12, cap: 5, open: [-8, 222], turf: 0x9a4526 },
  { zone: 'sky-reach', cell: [0, 1], gain: 1.1, gamma: 0.95, sat: 1.05, tint: [1, 1, 1], rock: null, worn: 0, turf: 0xb0703c, gates: { w: 0, e: 0 } },
  { zone: 'driftwood', cell: [1, 1], gain: 1, gamma: 1, sat: 0.8, tint: [1, 1, 1], rock: [0x8c7a62, 0x5a4c40], water: true, worn: 4, turf: 0xd8c08a },
  { zone: 'nalati', cell: [1, 0], gain: 1, gamma: 1, sat: 0.9, tint: [1, 1, 1], rock: [0x8d8268, 0x5d5646], worn: 9, turf: 0x7f9a34 },
  { zone: 'mossgate', cell: [1, -1], gain: 0.9, gamma: 1.05, sat: 0.8, tint: [0.97, 1, 1.02], rock: [0xa09a84, 0x6c6a5c], worn: 8, turf: 0xa8ac4a },
].map((z) => ({ ...z, centre: [z.cell[0] * PITCH, z.cell[1] * PITCH] }));

/** how far the land is bitten in on one side (0 n, 1 e, 2 s, 3 w), t metres along it; nothing where the road leaves */
export function bite(i, side, t) {
  const Z = ZONES[i]; if (!Z.worn) return 0;
  const s = i * 13.7 + side * 97.3, big = Math.floor((t + 4 * noise2(t * 0.06, s)) / 19), mid = Math.floor((t + noise2(t * 0.3, s)) / 6.1);
  const d = Z.water ? Z.worn * (0.5 + 0.5 * noise2(t * 0.045, s)) : Z.worn * (0.1 + cell(big, s) ** 1.5 + 0.4 * cell(mid, s + 1) + 0.12 * noise2(t * 0.7, s + 2));
  return Math.max(0.6, d * smooth(7, 20, Math.abs(t)));
}
