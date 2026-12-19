// The grid's roads, as the alpha has them, at the trailer's quality: the 62.5 m
// between all squares of the 3 x 3 as solid ground, the 15 m road down the middle
// with its lines, kerbs, turn-ins, roundabouts, lamps and green signs, and the
// lands' sand and dust blown over it. layout.js has the measures.
// options: ends: { 'signal-dunes:s': 0.95 } (how high a square's land is at the
// turn-in of that side, where a hero crosses), near: [x, z] (the middle of the
// side that is seen from close by: small stones lie there), lamps: their light,
// banks: { 'signal-dunes:s': [[along, height], ...] } (the land's true edge there),
// without: [[x, z], ...] (signs and lamps a shot leaves out, as they stand before its hero),
// closed: [[x, z], ...] (the middles of the sides whose kerb runs on past the turn-ins, as the land comes down to it),
// for a view from above (the grid): calm: true (a tree or a rock at a land's edge
// does not lift the ground), steep: true (where there is no land beside it, it
// ends in a plain wall, as the shot puts its own rock before it), meadow: 0..1
// (patches some 10 m wide in the green lands' ground, that a fast lens does not smear away), tint: [r, g, b]
// (over all of the ground, against a strong sky)
import { ground } from '../grid/files.js';
import { ZONES } from '../grid/zones.js';
import { groundOf } from './ground.js';
import { kerbs, lamps, signs, stones } from './furniture.js';

export default {
  async build(scene, ctx) {
    const lands = await Promise.all(ZONES.map((z) => ground(z.zone))), g = groundOf(scene, ctx, lands);
    kerbs(scene, ctx, g); lamps(scene, ctx); signs(scene, ctx); stones(scene, ctx, g); ctx.roadsDice = g.dice; return g;
  },
  update(f, ctx) { ctx.roadsDice(ctx.sample); },
};
