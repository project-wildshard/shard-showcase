// Where the ground with the roads (../roads) ends and the cloud begins: broken
// rock round the whole 3 x 3, round the empty air of Sky Reach and along
// Brasscap's canyon; and a rock face wherever a land stands higher than the
// ground between the squares. In place of rim.js, for a shot with roads.
import * as THREE from 'three';
import { Mesher, hex, surface } from '../../core/mesh.js';
import { cell, clamp, noise2, smooth } from '../../core/rng.js';
import { chipped, cliff, outline, wisps } from './rim.js';
import { point, SEGMENTS } from '../roads/layout.js';
import { HALF, PITCH, ZONES } from './zones.js';

const TALL = ['nalati', 'mossgate']; // their hills run out over the edge
const FROM = 17, GAP = PITCH - HALF * 2; // metres from the road's middle, where our ground lies over the roads' own

/** how far out from the road's middle the land goes, s metres along the edge */
const reach = (s, seed) => { const big = cell(Math.floor((s + 5 * noise2(s * 0.05, seed)) / 23), seed), mid = cell(Math.floor((s + noise2(s * 0.3, seed)) / 7.3), seed + 1); return 25 + 7.5 * big ** 1.4 + 3 * mid + 1.2 * noise2(s * 0.6, seed + 2); };

/** the same for the outside of the whole: here bitten in to the road's shoulder, there a tongue of land running out */
const ragged = (s, seed) => { const a = noise2(s * 0.0085, seed), b = noise2(s * 0.031, seed + 4), tongue = smooth(0.12, 0.75, a + 0.55 * b), notch = smooth(0.1, 0.6, -a + 0.5 * noise2(s * 0.045, seed + 8)); return clamp(27 + 44 * tongue - 7 * notch + (reach(s, seed) - 29) * 0.8, 24.5, 76); };
/** a closed way round a square of half size h about c, u metres off its line (sign: outward or inward), as [x, z, along] */
function round(c, h, sign, seed, gates, far = reach) {
  const out = []; for (let k = 0; k < 4; k++) {
    const R = (s) => { let u = far(s + k * 5000, seed); if (gates) u += (GAP / 2 + 1 - u) * smooth(16, 9, Math.abs(s)); return u; }, ends = h + sign * 26;
    for (let s = -ends; s <= ends; s += 2) { const u = h + sign * R(s), [x, z] = [[s, -u], [u, s], [-s, u], [-u, -s]][k]; out.push([c[0] + x, c[1] + z, [[s, -1], [1, s], [-s, 1], [-1, -s]][k]]); }
  }
  return out;
}

/** the flat of it: from under the roads' ground out to the broken edge; what runs out far hangs a little */
function flat(m, pts, inner, closed, colour) {
  const rows = [0, 0.16, 0.4, 0.7, 1], R = pts.map(([x, z], k) => { const [a, b] = inner(x, z, k), L = Math.hypot(x - a, z - b), sag = 0.17 * Math.max(0, L - 14); return rows.map((t, j) => { const px = a + (x - a) * t, pz = b + (z - b) * t, n = noise2(px * 0.13, pz * 0.13), y = [-1.1, 0.02, 0.12 + 0.18 * n, 0.05 + 0.25 * n, -0.35 + 0.3 * noise2(px * 0.4, pz * 0.4)][j]; const low = y - sag * t * t; pts[k][3] = low; return m.v(px, low, pz, colour(px, pz, t), null, 3); }); });
  const n = pts.length; for (let k = 0; k < (closed ? n : n - 1); k++) { const a = R[k], b = R[(k + 1) % n]; for (let j = 1; j < rows.length; j++) { m.tri(a[j], a[j - 1], b[j - 1]); m.tri(a[j], b[j - 1], b[j]); } }
}

export function edges(root, ctx, lands) {
  const r = ctx.rng('grid-edge'), bits = new Mesher(), rock = new Mesher(), top = new Mesher(), grit = [0.15, 0.135, 0.112];
  const ground = (tone) => (x, z, t) => { const n = 0.75 + 0.35 * noise2(x * 0.09, z * 0.09) + 0.25 * noise2(x * 0.5, z * 0.5), k = smooth(0.15, 0.6, t + 0.35 * noise2(x * 0.05, z * 0.05)); return grit.map((v, j) => (v + (tone[j] - v) * k) * n); };
  const put = (pts, look, closed, inner, tone) => { flat(top, pts, inner, closed, ground(tone)); cliff(rock, 0, pts.map((p) => [p[0], p[1], p[3]]), { centre: [0, 0], closed, ...look }); };

  // all round, past the outer road
  const R = PITCH * 1.5, clampTo = (h, x, z) => [Math.max(-h, Math.min(h, x)), Math.max(-h, Math.min(h, z))];
  put(round([0, 0], R, 1, 5, false, ragged), { rock: [0x8f8270, 0x5b5044], seed: 11 }, true, (x, z) => clampTo(R + FROM, x, z), hex(0x6f7040));
  // Sky Reach: its land hangs in the air, so the road runs round a hole; the way in stays
  const S = ZONES.find((Z) => Z.zone === 'sky-reach').centre, h = PITCH / 2, into = (x, z) => { const a = x - S[0], b = z - S[1], d = h - FROM, w = Math.max(Math.abs(a), Math.abs(b)); return Math.abs(Math.abs(a) - Math.abs(b)) < 26 && Math.min(Math.abs(a), Math.abs(b)) > h - 50 ? [S[0] + Math.sign(a) * d, S[1] + Math.sign(b) * d] : Math.abs(a) === w ? [S[0] + Math.sign(a) * d, z] : [x, S[1] + Math.sign(b) * d]; };
  put(round(S, h, -1, 23, true).reverse(), { rock: [0x9a7457, 0x5f4433], seed: 37 }, true, into, hex(0x8a6a44));
  // Brasscap's canyon comes out under the road
  const i = ZONES.findIndex((Z) => Z.zone === 'brasscap'), B = ZONES[i], AT = [(t, d) => [t, -d], (t, d) => [d, t], (t, d) => [t, d], (t, d) => [-d, t]];
  AT.forEach((at, side) => {
    const none = (t) => { const y = lands[i].low(...at(t, HALF - 1.5), 2); return Number.isNaN(y) || y < -26; }, move = (p) => [B.centre[0] + p[0], B.centre[1] + p[1]];
    for (let t = -248; t < 248; t += 2) {
      if (!none(t)) continue; const a = t; let b = t; while (b < 248 && [0, 2, 4, 6, 8, 10].some((d) => none(b + d))) b += 2; t = b; if (b - a < 12) continue;
      const run = [], under = []; for (let s = a - 16; s <= b + 16; s += 2) { run.push(move(at(s, h - reach(s, 41 + side)))); under.push(move(at(s, h - FROM))); }
      if (side < 2) { run.reverse(); under.reverse(); } // counter-clockwise: the rock looks in
      put(run, { rock: B.rock, seed: 53 + side }, false, (x, z, k) => under[k], hex(0xa04a2a));
    }
  });

  ZONES.forEach((Z, i) => { if (TALL.includes(Z.zone)) cliff(rock, i, outline(i, lands[i], 0), { over: 9 }); });
  const add = (g, name, rough) => { const m = new THREE.Mesh(g, surface(ctx, 'stone', { rough })); m.name = name; m.receiveShadow = true; m.frustumCulled = false; root.add(m); };
  add(chipped(rock), 'edge-rock', 0.94); add(top.geometry({ normals: 'smooth' }), 'edge-ground', 0.95);
  // pieces broken off, in swarms, hanging where the land ran on; their tops are still turf
  const side = (s, t, o) => [[t, -o], [o, t], [-t, o], [-o, -t]][s], swarms = Array.from({ length: 22 }, (_, k) => [k % 4, r.range(-R, R), r.range(0.5, 1)]);
  for (let n = 0; n < 260; n++) {
    const [s, t, big] = swarms[n % swarms.length], off = 30 + 62 * r() ** 1.3, [x, z] = side(s, t + r.range(-70, 70) * big, R + off), size = (1 + 11 * r() ** 3 * big) * (1 - off / 150), y = -1 - 0.22 * (off - 30) * r.range(0.3, 1.4) - 4 * r(), from = bits.x.length;
    bits.stone(x, y - size * 0.7, z, size * r.range(0.9, 1.5), size * r.range(0.8, 1.3), size * r.range(0.8, 1.2), hex(0x8f8270, r.range(0.75, 1.1)), { seed: n, detail: 2, sharp: 1 });
    for (let q = from; q < bits.x.length; q++) if (bits.p[q * 3 + 1] > y - size * 0.1) { bits.p[q * 3 + 1] = y + (bits.p[q * 3 + 1] - y) * 0.12; const c = hex(0x70743a, 0.75 + 0.4 * cell(q, 3)); for (let j = 0; j < 3; j++) bits.c[q * 3 + j] = c[j]; }
  }
  add(chipped(bits), 'edge-bits', 0.95);
  // cloud leans on the outside, and here and there comes over the edge
  wisps(root, r, (k) => { if (k % 5 === 0) { const [s, t] = swarms[(k / 5) % 9], [x, z] = side(s, t + 260 * (cell(s, k % 9) - 0.5) + r.range(-45, 45), R + r.range(20, 62)); return [x, z, r.range(-16, 2), r.range(16, 34)]; } return side(k % 4, r.range(-R - 50, R + 50), R + r.range(62, 135)); });
  verge(ctx);
}

/** trees and bushes on the ground by the roads, where the land beside it is green: the village's own kinds. After `trees` and `roads`; any shot may call it */
export function verge(ctx) {
  const r = ctx.rng('grid-verge'), trees = ctx.parts.trees?.list, ground = ctx.parts.roads; if (!trees || !ground) return; const of = (kind) => trees.filter((t) => t.g.userData.tree === kind), kinds = { bush: of('bush'), oak: of('oak'), linden: of('linden') }, taken = [];
  for (const g of SEGMENTS) for (const t of [-1, 1]) {
    const q = t < 0 ? g.low : g.high; if (!['nalati', 'mossgate', 'village'].includes(q?.zone)) continue;
    for (let n = 0, c = 0; n < 46; n++) {
      if (n % 6 === 0) c = r.range(-235, 235); const s = c + r.range(-19, 19), u = r.range(15, q.zone === 'village' ? 27 : 30), [x, z] = point(g, s, t * u); if (Math.abs(s) < 14 || Math.abs(s) > 244 || taken.some((p) => Math.hypot(p[0] - x, p[1] - z) < 3.4)) continue; taken.push([x, z]);
      const kind = u > 20 && r() < 0.34 ? (r() < 0.5 ? 'oak' : 'linden') : 'bush', like = r.pick ? r.pick(kinds[kind]) : kinds[kind][r.int(0, kinds[kind].length - 1)]; if (!like) continue;
      const G = new THREE.Group(), wood = new THREE.Mesh(like.shape[2].wood, like.wood.material), leaves = new THREE.Mesh(like.shape[2].leaf, like.leaves.material); G.position.set(x, ground.heightOn(g, s, t * u) - 0.1, z); G.rotation.y = r() * 6.28; G.scale.setScalar(kind === 'bush' ? r.range(1, 2) : r.range(0.55, 0.9));
      G.userData.tree = kind; wood.castShadow = leaves.castShadow = true; G.add(wood, leaves); like.g.parent.add(G); trees.push({ g: G, wood, leaves, shape: like.shape, small: kind === 'bush', at: G.position });
    }
  }
}
