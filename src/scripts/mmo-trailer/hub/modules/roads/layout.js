// Where the roads of the 3 x 3 run and what stands on them, in metres of the
// hub (x east, z south, 0 is road level). The measures are the alpha's (engine:
// src/shared/game/grid/roadLayout.ts, strips.ts): 62.5 m between two squares, a
// 15 m road down the middle, 23.75 m of ground on each side; a roundabout where
// four meet; a turn-in 8 m wide at the middle of every side; a lamp every 50 m
// on both sides; green signs.
import { ZONES } from '../grid/zones.js';

export const PITCH = 562.5, SIDE = 250, GAP = 31.25, ROAD = 7.5, TURN = 4, RING = 15.5, ISLAND = 6, SIGN_AT = ROAD + 2.2, LAMP_AT = ROAD + 1.1;
/** where the flat ends and the ground begins to go up or down to the land beside it */
export const FLAT = 10;
export const NAMES = { 'pine-hollow': 'PINE HOLLOW', cratefall: 'CRATEFALL', 'signal-dunes': 'SIGNAL DUNES', brasscap: 'BRASSCAP', 'sky-reach': 'SKY REACH', driftwood: 'DRIFTWOOD', nalati: 'NALATI', mossgate: 'MOSSGATE', village: 'VILLAGE' };

/** the square at column i, row j (-1..1), or null outside */
export const squareAt = (i, j) => (i === 0 && j === 0 ? { zone: 'village', cell: [0, 0], centre: [0, 0] } : ZONES.find((z) => z.cell[0] === i && z.cell[1] === j) ?? null);
/** how the ground goes from the road (0) to the edge of a square (1): u metres from the road's middle */
export const slope = (u) => { const t = Math.min(1, Math.max(0, (u - FLAT) / (GAP - FLAT))); return t * t * (3 - 2 * t); };

/** axis: the way it runs; at: its middle; low, high: the squares at its smaller and its bigger side */
export const SEGMENTS = [];
for (let k = -2; k < 2; k++) for (let n = -1; n <= 1; n++) {
  SEGMENTS.push({ axis: 'z', at: [(k + 0.5) * PITCH, n * PITCH], low: squareAt(k, n), high: squareAt(k + 1, n) });
  SEGMENTS.push({ axis: 'x', at: [n * PITCH, (k + 0.5) * PITCH], low: squareAt(n, k), high: squareAt(n, k + 1) });
}
/** s metres along it, t across */
export const point = (g, s, t) => (g.axis === 'z' ? [g.at[0] + t, g.at[1] + s] : [g.at[0] + s, g.at[1] + t]);
const heading = (g, dir) => (g.axis === 'z' ? [0, dir] : [dir, 0]);
/** which side (of t) is the right hand of who drives that way */
const rightOf = (g, dir) => (g.axis === 'z' ? -dir : dir);

export const JUNCTIONS = [];
for (let i = -2; i < 2; i++) for (let j = -2; j < 2; j++) {
  const at = [(i + 0.5) * PITCH, (j + 0.5) * PITCH], arms = { e: i < 1 && SEGMENTS.find((g) => g.axis === 'x' && g.at[0] === at[0] + PITCH / 2 && g.at[1] === at[1]), w: i > -2 && SEGMENTS.find((g) => g.axis === 'x' && g.at[0] === at[0] - PITCH / 2 && g.at[1] === at[1]), s: j < 1 && SEGMENTS.find((g) => g.axis === 'z' && g.at[1] === at[1] + PITCH / 2 && g.at[0] === at[0]), n: j > -2 && SEGMENTS.find((g) => g.axis === 'z' && g.at[1] === at[1] - PITCH / 2 && g.at[0] === at[0]) };
  JUNCTIONS.push({ at, arms, round: Object.values(arms).every(Boolean), squares: [[-1, -1, squareAt(i, j)], [1, -1, squareAt(i + 1, j)], [-1, 1, squareAt(i, j + 1)], [1, 1, squareAt(i + 1, j + 1)]] });
}

export const LAMPS = [];
for (const g of SEGMENTS) for (const t of [-1, 1]) if (t < 0 ? g.low : g.high) for (let s = -225; s <= 225; s += 50) LAMPS.push({ at: point(g, s, t * LAMP_AT), reach: g.axis === 'z' ? [-t, 0] : [0, -t] });

/** boards: at, the way the face looks, lines of { arrow, text, metres } */
export const SIGNS = [];
const name = (q) => NAMES[q.zone];
for (const g of SEGMENTS) for (const dir of [1, -1]) {
  const right = rightOf(g, dir), h = heading(g, dir), face = [-h[0], -h[1]], lines = [];
  for (const [q, t] of [[g.low, -1], [g.high, 1]]) if (q) lines.push({ arrow: t === right ? 'right' : 'left', text: name(q), metres: 200 });
  SIGNS.push({ at: point(g, -dir * 200, right * SIGN_AT), face, lines });
  const into = right < 0 ? g.low : g.high; if (into) SIGNS.push({ at: point(g, dir * (TURN + 3), right * SIGN_AT), face, lines: [{ arrow: 'right', text: name(into), metres: null }] });
}
const WAY = { e: [1, 0], w: [-1, 0], n: [0, -1], s: [0, 1] };
for (const J of JUNCTIONS) {
  const there = Object.keys(WAY).filter((k) => J.arms[k]); if (there.length < 3) continue;
  for (const from of there) {
    const g = J.arms[from], h = WAY[from].map((v) => -v), dir = (g.axis === 'z' ? h[1] : h[0]) > 0 ? 1 : -1, lines = [];
    for (const k of there) { if (k === from) continue; const w = WAY[k], turn = h[0] * w[1] - h[1] * w[0], q = [J.arms[k].low, J.arms[k].high].filter(Boolean); if (q.length) lines.push({ arrow: turn === 0 ? 'ahead' : turn > 0 ? 'right' : 'left', text: q.map(name).join(' · '), metres: 380 }); }
    const order = { left: 0, ahead: 1, right: 2 }; lines.sort((a, b) => order[a.arrow] - order[b.arrow]);
    if (lines.length) SIGNS.push({ at: point(g, dir * 150, rightOf(g, dir) * SIGN_AT), face: h.map((v) => -v), lines });
  }
}
