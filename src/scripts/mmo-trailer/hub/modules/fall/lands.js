// The broken grid, as it looks from very high up: nine squares of land, each
// its own country, torn along the edges. Placed as timeline.json places them.
import * as THREE from 'three';

const N = 420, SIZE = 500, HALF = SIZE / 2, STEP = SIZE / N;
const hex = (h) => [h >> 16 & 255, h >> 8 & 255, h & 255].map((v) => (v / 255) ** 2.2);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

/** each land: (x, z) in -250..250 gives [height, colour, 1 if there is ground] */
function countries({ fbm, noise2, clamp, smooth, rng }) {
  const tuft = (x, z, s, seed, keep) => { // round crowns on a jittered grid: [height, shade]
    const cx = Math.floor(x / s), cz = Math.floor(z / s); let best = 0, tone = 0;
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
      const i = cx + a, j = cz + b, h = Math.abs(Math.sin(i * 127.1 + j * 311.7 + seed) * 43758.5453) % 1, k = Math.abs(Math.sin(i * 269.5 + j * 183.3 + seed) * 43758.5453) % 1;
      const px = (i + 0.2 + 0.6 * h) * s, pz = (j + 0.2 + 0.6 * k) * s; if (keep && !keep(px, pz, h)) continue;
      const r = s * (0.34 + 0.3 * k), d = Math.hypot(x - px, z - pz); if (d < r) { const y = Math.sqrt(1 - (d / r) ** 2) * r * 1.5; if (y > best) { best = y; tone = h; } }
    }
    return [best, tone];
  };
  const road = (x, z, w = 3.2) => Math.min(Math.abs(x + 4 * Math.sin(z / 60)), Math.abs(z + 4 * Math.sin(x / 70))) < w;
  const boxes = (seed, count, spread, size, high) => { const r = rng(seed), list = [...Array(count)].map(() => ({ x: r.range(-spread, spread), z: r.range(-spread, spread), w: r.range(...size), d: r.range(...size), h: r.range(...high), a: r.range(0, 3.14), t: r() })); return (x, z) => { for (const b of list) { const c = Math.cos(b.a), s = Math.sin(b.a), u = (x - b.x) * c + (z - b.z) * s, v = -(x - b.x) * s + (z - b.z) * c; if (Math.abs(u) < b.w && Math.abs(v) < b.d) return [b.h * (1 - 0.6 * Math.abs(v) / b.d), b.t, u, v]; } return null; }; };
  const homes = boxes('homes', 26, 62, [4, 7], [7, 11]), halls = boxes('halls', 24, 190, [9, 26], [12, 34]), huts = boxes('huts', 16, 190, [4, 7], [6, 9]);

  return {
    village(x, z) {
      let h = fbm(x / 90, z / 90, 4) * 7, c = mix(hex(0x6f9a3a), hex(0x8fb048), fbm(x / 40 + 9, z / 40, 3) * 0.5 + 0.5); const d = Math.hypot(x, z);
      const fx = Math.floor((x + 600) / 62), fz = Math.floor((z + 600) / 46), f = Math.abs(Math.sin(fx * 12.9 + fz * 78.2) * 43758.5) % 1, ex = Math.abs(((x + 600) / 62) % 1 - 0.5), ez = Math.abs(((z + 600) / 46) % 1 - 0.5);
      if (d > 80 && d < 215 && f > 0.34 && ex < 0.46 && ez < 0.45) { const row = Math.sin((f > 0.6 ? x : z) * 1.5) * 0.5 + 0.5; c = f > 0.72 ? mix(hex(0xe2b548), hex(0xc99a36), row) : f > 0.5 ? mix(hex(0x9c7a4a), hex(0x7f9c3e), row) : mix(hex(0xd8cf6a), hex(0xb9b650), row); h = h * 0.6 + row * 0.6; }
      const [t, s] = tuft(x, z, 11, 3, (a, b, k) => fbm(a / 60, b / 60, 3) > 0.05 && k > 0.3 && Math.hypot(a, b) > 60); if (t) { h += t; c = mix(hex(0x3d6a28), hex(0x5d8a34), s); }
      if (road(x, z, 3.4) || Math.abs(d - 15) < 3) { c = hex(0xcdb58a); h = fbm(x / 90, z / 90, 4) * 5; } if (d < 12) { c = hex(0xb9b4a4); h = 1; }
      const b = d > 18 && !road(x, z, 8) && homes(x, z); if (b) { h += b[0]; c = mix(hex(0xb98d4c), hex(0xd2a65e), b[1]); }
      return [h, c, 1];
    },
    'pine-hollow'(x, z) {
      let h = fbm(x / 110, z / 110, 4) * 16, c = hex(0x33452c); const d = Math.hypot(x - 20, z + 30), glade = Math.hypot(x + 70, z - 80);
      const [t, s] = tuft(x, z, 8.5, 7, (a, b) => Math.hypot(a + 70, b - 80) > 34 && !road(a, b, 6)); if (t) { h += t * 1.5; c = mix(hex(0x16301f), hex(0x35553a), s * 0.8 + fbm(x / 70, z / 70, 3) * 0.3); }
      if (d < 46) { const y = Math.sqrt(1 - (d / 46) ** 2); h += 70 * y + fbm(x / 7, z / 7, 2) * 8; c = mix(hex(0x274a2a), hex(0x5c7f43), clamp(fbm(x / 9, z / 9, 3) + 0.4)); } else if (glade < 34) c = mix(hex(0x6b7a3f), hex(0x55602f), glade / 34); if (road(x, z) && d > 46) c = hex(0x6d5c40);
      return [h, c, 1];
    },
    cratefall(x, z) {
      const q = fbm(x / 80 + 5, z / 80, 5), pit = smooth(95, 60, Math.hypot(x - 60, z + 50)); let h = Math.max(0, q) * 60 - pit * 42, c = mix(hex(0x7d8086), hex(0x565b63), clamp(q * 1.4 + 0.5)); c = mix(c, hex(0x8c7f70), 0.3 * pit); const lev = Math.round(h / 8) * 8; h = h * 0.35 + lev * 0.65;
      const [t, s] = tuft(x, z, 10, 17, (a, b, k) => k > 0.62 && fbm(a / 70, b / 70, 3) < -0.05); if (t) { h += t * 1.4; c = mix(hex(0x2d4236), hex(0x44584a), s); }
      const b = q < 0.15 && halls(x, z); if (b) { h = 4 + b[0] + (Math.sin(b[2] * 1.2) > 0 ? 1.2 : 0); c = b[1] > 0.7 ? hex(0x9a4a2c) : mix(hex(0x3c4550), hex(0x6a7682), b[1]); } if (Math.abs((x + z * 0.4) % 90) < 2.4) c = hex(0x2c2e33);
      return [h, c, 1];
    },
    'signal-dunes'(x, z) {
      const w = fbm(x / 120, z / 120, 3) * 30, u = (x * 0.86 + z * 0.5 + w) / 44, r = u - Math.floor(u), ridge = r < 0.72 ? r / 0.72 : (1 - r) / 0.28; let h = ridge ** 1.3 * 17 * (0.6 + 0.5 * fbm(x / 90 + 4, z / 90, 2)) + fbm(x / 10, z / 10, 2) * 0.5, c = mix(hex(0xe6cfa2), hex(0xcfae7c), r > 0.72 ? 1 : 0.2 + 0.3 * fbm(x / 30, z / 30, 2));
      const m = fbm(x / 70 + 40, z / 70 - 12, 4); if (m > 0.34) { h += 46 * smooth(0.34, 0.4, m) + 20 * smooth(0.45, 0.5, m); c = mix(hex(0xb48d63), hex(0x8e6a4a), (Math.sin(h * 0.9) + 1) / 2); }
      return [h, c, 1];
    },
    brasscap(x, z) {
      const q = fbm(x / 95 + 2, z / 95 + 8, 5), river = Math.abs(x + 60 * Math.sin(z / 75) + 10) / 60; const cut = smooth(0.25, 0.9, river) * (0.75 + 0.6 * q); let h = -30 + Math.round(cut * 6) / 6 * 92 + fbm(x / 12, z / 12, 2) * 3, c = mix(hex(0xb8512a), hex(0xdd8650), (Math.sin(h * 0.45) + 1) / 2); c = mix(c, hex(0x8c3820), clamp(-q)); if (river < 0.07) { c = hex(0x3f8f8c); h = -31; } else if (river < 0.3) c = mix(c, hex(0xd8a062), 0.5);
      const [t, s] = tuft(x, z, 10, 23, (a, b, k) => k > 0.8); if (t && river > 0.1) { h += t * 0.7; c = mix(hex(0x6f7a3a), hex(0x8a8a44), s); } return [h, c, 1];
    },
    'sky-reach'(x, z) {
      let best = -1e3, c = null, rim = -99; const list = [[-120, -110, 70, 60], [90, -60, 84, 30], [-30, 60, 62, 80], [150, 130, 66, 15], [-160, 120, 58, 40], [40, -180, 48, 90], [40, 180, 44, 5], [-210, -10, 36, 100], [200, 20, 34, 70], [210, -170, 34, 45]];
      for (const [px, pz, r, y] of list) { const a = Math.atan2(z - pz, x - px), d = Math.hypot(x - px, z - pz), e = r * (0.85 + 0.2 * Math.sin(a * 3 + px) + 0.22 * fbm(x / 22, z / 22, 3)); rim = Math.max(rim, e - d); if (e - d > -10 && y > best) { best = y + 6 * (1 - d / e) + fbm(x / 16, z / 16, 2) * 3; c = d > e - 4 ? hex(0xb08a78) : mix(hex(0x8fae4a), hex(0xc9b455), clamp(fbm(x / 26 + 3, z / 26, 3) + 0.4)); } }
      if (!c) return [-160, hex(0xffffff), -99]; const [t, s] = tuft(x, z, 11, 29, (a, b, k) => k > 0.45); if (t && rim > 3) { best += t; c = s > 0.6 ? hex(0xe8a44a) : s > 0.35 ? hex(0xe9a9b4) : hex(0x6f9a3e); } return [best, c, rim];
    },
    driftwood(x, z) {
      const d = Math.hypot(x + 30, (z - 10) * 1.15), e = 105 + 34 * fbm(x / 60, z / 60, 4), isle2 = 30 - Math.hypot(x - 170, z + 150) + 12 * fbm(x / 20, z / 20, 2), isle3 = 22 - Math.hypot(x + 190, z - 190) + 9 * fbm(x / 20, z / 20, 2); const s = Math.max(e - d, isle2, isle3); let h, c;
      if (s > 0) { h = 1 + s * 0.06; c = s < 13 ? hex(0xf0d9a0) : mix(hex(0x4f9a45), hex(0x83b84a), clamp(fbm(x / 25, z / 25, 3) + 0.5)); const v = Math.hypot(x + 50, z + 10); if (v < 62) { h += (62 - v) * 1.45; if (v < 12) h -= (12 - v) * 3; c = v < 8 ? [3.2, 0.7, 0.12] : mix(hex(0x5a4a4c), hex(0x3f5f3c), smooth(34, 58, v)); } const [t, k] = tuft(x, z, 9, 31, (a, b, q) => q > 0.4); if (t && s > 16 && v > 56) { h += t; c = mix(hex(0x2f7a3a), hex(0x57a045), k); } } else { const deep = clamp(-s / 85); h = -1 + noise2(x / 9, z / 5) * 0.5; c = mix(hex(0x4fd0c4), hex(0x1560a4), deep ** 0.55); if (s > -5 - 2 * noise2(x / 8, z / 8)) c = hex(0xe8f6f2); }
      return [h, c, 1];
    },
    nalati(x, z) {
      let h = fbm(x / 130, z / 130, 4) * 34 + smooth(120, 240, x) * 46, c = mix(hex(0x86a34a), hex(0xb7b862), clamp(fbm(x / 60, z / 60, 3) + 0.5)); const r = Math.abs(z + 46 * Math.sin(x / 66) - 20); if (r < 7) { c = hex(0x5aa5c4); h -= 5; } else if (r < 12) c = hex(0xd9cfa4);
      const [t, s] = tuft(x, z, 9, 37, (a, b, k) => fbm(a / 55 + 8, b / 55, 3) > 0.2 && k > 0.2); if (t && r > 14) { h += t * 1.5; c = mix(hex(0x2c5436), hex(0x47704a), s); } if (h > 44) c = mix(c, hex(0xf3f4f4), smooth(44, 56, h + 6 * fbm(x / 12, z / 12, 2))); const b = huts(x, z); if (b && r > 20 && h < 30) { h += 5; c = hex(0xf2ece0); }
      return [h, c, 1];
    },
    mossgate(x, z) {
      let h = (fbm(x / 70 + 3, z / 70 + 1, 3) + 0.4) * 20, c = mix(hex(0x8ecb3e), hex(0xc4dc55), clamp(fbm(x / 50 + 7, z / 50, 3) + 0.5)); const r = Math.abs(x - z * 0.3 + 36 * Math.sin(z / 48)); if (r < 8) { c = hex(0x46b4e0); h = 1; }
      if (fbm(x / 16 + 30, z / 16, 3) > 0.28) c = Math.sin(x * 2.1 + z) > 0 ? hex(0xf07aa8) : hex(0xf6d04a); const [t, s] = tuft(x, z, 13, 41, (a, b, k) => k > 0.55); if (t && r > 14) { h += t * 1.2; c = mix(hex(0x4c9a34), hex(0x86bf3e), s); } const b = huts(z, x); if (b && r > 16) { h += b[0]; c = hex(0xd8523a); } if (Math.abs(x + z * 0.8 - 60) < 3.5 && r > 8) c = hex(0xe6d3a0);
      const d = Math.hypot(x + 90, z + 60); if (d < 13) { h += 58; c = hex(0xbdb3a6); } return [h, c, 1];
    },
  };
}

/** every square as one mesh; attributes: paint (linear rgb) and lit (sun and open sky, baked) */
export function buildLands(ctx, squares, sun) {
  const of = countries(ctx), geos = [], { fbm, clamp, smooth } = ctx;
  for (const { zone, centre } of [{ zone: 'village', centre: [0, 0, 0] }, ...squares]) {
    const f = of[zone], n = N + 1, H = new Float32Array(n * n), C = new Float32Array(n * n * 3), G = new Uint8Array(n * n), D = new Float32Array(n * n), pos = new Float32Array(n * n * 3), lit = new Float32Array(n * n * 2), seed = centre[0] * 0.013 + centre[2] * 0.027;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = -HALF + i * STEP, z = -HALF + j * STEP, k = j * n + i; let [h, c, g] = f(x, z);
      g = g === 1 ? 999 : g; const edge = HALF - Math.max(Math.abs(x), Math.abs(z)), bite = 12 + 34 * Math.max(0, fbm(x / 46 + seed, z / 46, 4) + 0.22) + 7 * fbm(x / 11, z / 11 + seed, 3), gap = Math.min(g, edge - bite); // the torn rim
      if (gap < 4 && gap > 0) { h -= (4 - gap) * 0.8; c = mix(c, hex(0x6d5a48), 0.6); } g = gap > 0 ? 1 : gap > -10 ? 2 : 0; D[k] = gap;
      H[k] = h; C.set(c, k * 3); G[k] = g;
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { // past the rim the rock goes down and under, so it hangs like a torn root
      const k = j * n + i, x = -HALF + i * STEP, z = -HALF + j * STEP, over = G[k] === 2 ? -D[k] / 10 : 0; let y = G[k] ? H[k] : -999, px = x, pz = z;
      if (over) { const deep = 60 + 90 * (fbm(x / 40 + seed, z / 40, 4) + 0.5); y = H[k] * (1 - over) - 4 - deep * over ** 0.8; const r = zone === 'sky-reach' ? 0 : 0.16 * over ** 1.6; px -= x * r; pz -= z * r; C.set(hex(0x7a6350), k * 3); H[k] = -200; }
      pos[k * 3] = centre[0] + px; pos[k * 3 + 1] = y; pos[k * 3 + 2] = centre[2] + pz;
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { // the sun's shadows, and how open each spot is
      const k = j * n + i; let s = 1, o = 0; const at = (a, b) => { const p = Math.round(a), q = Math.round(b); return p < 0 || q < 0 || p >= n || q >= n ? -200 : H[q * n + p]; };
      for (let t = 1.5; t < 60; t *= 1.22) s = Math.min(s, clamp((H[k] + 0.6 + sun.y / Math.hypot(sun.x, sun.z) * t * STEP - at(i + sun.x / Math.hypot(sun.x, sun.z) * t, j + sun.z / Math.hypot(sun.x, sun.z) * t)) / (t * 0.12 + 0.4) + 0.5, 0, 1));
      for (let q = 0; q < 8; q++) { const a = q * 0.785, d = 4; o += clamp((at(i + Math.cos(a) * d, j + Math.sin(a) * d) - H[k]) / (d * STEP), 0, 1.5); }
      lit[k * 2] = s; lit[k * 2 + 1] = 1 - clamp(o / 8 * 0.8, 0, 0.75);
    }
    const ix = []; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * n + i, y = (q) => pos[q * 3 + 1]; if (Math.min(y(a), y(a + 1), y(a + n), y(a + n + 1)) > -900) ix.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('paint', new THREE.BufferAttribute(C, 3)); g.setAttribute('lit', new THREE.BufferAttribute(lit, 2)); g.setIndex(ix); g.computeVertexNormals(); geos.push(g);
  }
  return geos;
}

export const LAND_VERT = 'attribute vec3 paint; attribute vec2 lit; varying vec3 vP,vN,vC; varying vec2 vL; void main(){ vP=position; vN=normal; vC=paint; vL=lit; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }';
