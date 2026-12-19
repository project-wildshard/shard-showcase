// What stands by the roads: kerbs, lamps, signs, and loose stones.
import * as THREE from 'three';
import { Mesher, hex, surface } from '../../core/mesh.js';
import { cell } from '../../core/rng.js';
import { ZONES } from '../grid/zones.js';
import { GAP, ISLAND, JUNCTIONS, LAMPS, point, RING, ROAD, SEGMENTS, SIDE, SIGNS as ALL, slope, TURN } from './layout.js';

const solid = (scene, name, mesher, material) => { const m = new THREE.Mesh(mesher.geometry ? mesher.geometry() : mesher, material); m.name = name; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };

export function kerbs(scene, ctx, ground) {
  const m = new Mesher(), grey = hex(0x9a9c98), mid = ROAD + 0.14; let n = 0;
  const run = (a, b, ya = 0, yb = 0) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.2) return; const k = cell(++n, 7), dip = (cell(n, 8) - 0.5) * 0.025; m.beam([a[0], 0.06 + ya + dip, a[1]], [b[0], 0.06 + yb + dip, b[1]], 0.26, 0.22, grey.map((v) => v * (0.72 + 0.4 * k)), { bevel: 0.03 }); };
  const line = (fn, from, to, step, y = () => 0) => { const c = Math.max(1, Math.round((to - from) / step)); for (let k = 0; k < c; k++) { const a = from + (to - from) * k / c, b = from + (to - from) * (k + 1) / c - 0.012 * Math.sign(to - from); run(fn(a), fn(b), y(a), y(b)); } };
  for (const g of SEGMENTS) {
    const far = Math.max(Math.abs(g.at[0]), Math.abs(g.at[1])) > 800, step = far ? 6 : 1.25;
    for (const t of [-1, 1]) {
      const q = t < 0 ? g.low : g.high, run1 = (s0, s1) => line((s) => point(g, s, t * mid), s0, s1, step);
      if (!q || ctx.options.closed?.some(([x, z]) => Math.hypot(x - g.at[0], z - g.at[1]) < 2)) { run1(-SIDE, SIDE); continue; } run1(-SIDE, -TURN); run1(TURN, SIDE);
      for (const s of [-TURN - 0.14, TURN + 0.14]) line((u) => point(g, s, t * u), mid + 0.16, GAP - 1, step, (u) => ground.heightOn(g, 0, t * u));
    }
  }
  const arc = (at, r, a0, a1) => line((a) => [at[0] + Math.cos(a) * r, at[1] + Math.sin(a) * r], a0, a1, 1.25 / r);
  for (const J of JUNCTIONS) {
    const r = RING + 0.14, open = Math.asin(mid / r), reach = Math.sqrt(r * r - mid * mid);
    for (let q = 0; q < 4; q++) { const qx = [1, -1, -1, 1][q], qz = [1, 1, -1, -1][q]; arc(J.at, r, q * Math.PI / 2 + open, (q + 1) * Math.PI / 2 - open); line((u) => [J.at[0] + qx * u, J.at[1] + qz * mid], reach, GAP, 1.25); line((u) => [J.at[0] + qx * mid, J.at[1] + qz * u], reach, GAP, 1.25); }
    arc(J.at, ISLAND - 0.1, 0, Math.PI * 2);
  }
  solid(scene, 'roads-kerbs', m, surface(ctx, 'stone', { rough: 0.9 }));
}

export function lamps(scene, ctx) {
  const pole = new Mesher(), head = new Mesher(), steel = hex(0x4b5056), dark = hex(0x2b2e32);
  const one = (x, z, ry) => {
    pole.place(x, 0, z, ry, () => { // its arm reaches to +x
      pole.tube([[0, -0.3, 0, 0.13], [0, 0.95, 0, 0.125], [0, 1, 0, 0.085], [0, 4.5, 0, 0.07], [0, 7.5, 0, 0.056], [0.12, 7.95, 0, 0.052], [0.45, 8.2, 0, 0.048], [1.35, 8.3, 0, 0.044]], 9, steel);
      pole.box(0, 0.04, 0, 0.22, 0.05, 0.22, dark, { bevel: 0.02 }); pole.box(1.72, 8.31, 0, 0.42, 0.055, 0.15, dark, { bevel: 0.04 });
    });
    head.place(x, 0, z, ry, () => head.box(1.75, 8.245, 0, 0.32, 0.02, 0.11, [1, 1, 1], { bevel: 0.01 }));
  };
  for (const l of LAMPS) if (!ctx.options.without?.some(([x, z]) => Math.hypot(x - l.at[0], z - l.at[1]) < 2)) one(l.at[0], l.at[1], Math.atan2(-l.reach[1], l.reach[0]));
  for (const J of JUNCTIONS) if (J.round) for (let k = 0; k < 4; k++) one(J.at[0], J.at[1], k * Math.PI / 2 + Math.PI / 4);
  solid(scene, 'roads-lamps', pole, surface(ctx, 'plain', { rough: 0.5 }));
  const lit = solid(scene, 'roads-lights', head, new THREE.ShaderMaterial({ uniforms: { uLit: { value: new THREE.Vector3(1, 0.72, 0.4).multiplyScalar(ctx.options.lamps ?? 5) } }, vertexShader: 'varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec3 vW; uniform vec3 uLit;\n#include <common>\n#include <hub_pars>\nvoid main(){ if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; } gl_FragColor=vec4(hubHaze(uLit,vW),1.); }' })); lit.castShadow = false;
}

/** one picture with every board that is needed, each once */
function atlas(boards) {
  const W = 768, H = 384, per = 8, el = document.createElement('canvas'); el.width = W * per; el.height = H * Math.ceil(boards.length / per); const g = el.getContext('2d'), WHITE = '#e9ebe6';
  boards.forEach((lines, n) => {
    const x0 = (n % per) * W, y0 = Math.floor(n / per) * H, tall = lines.length * 0.42 + 0.3, k = W / 3.6; g.save(); g.translate(x0, y0); g.beginPath(); g.rect(0, 0, W, H); g.clip(); g.scale(1, H / (tall * k)); // the board fills its place, whatever its height
    g.fillStyle = '#0d6b3c'; g.fillRect(0, 0, W, tall * k); g.strokeStyle = WHITE; g.lineWidth = 7; g.beginPath(); g.roundRect(9, 9, W - 18, tall * k - 18, 18); g.stroke();
    lines.forEach((l, i) => {
      const mid = (0.15 + 0.42 * (i + 0.5)) * k, ax = l.arrow === 'right' ? W - 66 : 66; g.strokeStyle = g.fillStyle = WHITE; g.lineWidth = 11; g.lineJoin = 'miter'; g.beginPath();
      if (l.arrow === 'ahead') { g.moveTo(ax, mid + 28); g.lineTo(ax, mid - 24); g.moveTo(ax - 20, mid - 6); g.lineTo(ax, mid - 28); g.lineTo(ax + 20, mid - 6); } else { const s = l.arrow === 'left' ? -1 : 1; g.moveTo(ax - s * 30, mid); g.lineTo(ax + s * 30, mid); g.moveTo(ax + s * 8, mid - 21); g.lineTo(ax + s * 31, mid); g.lineTo(ax + s * 8, mid + 21); }
      g.stroke(); const dist = l.metres ? `${l.metres} M` : '', left = l.arrow === 'right' ? 34 : 120, right = l.arrow === 'right' ? W - 120 : W - 34; g.font = `600 ${lines.length === 1 ? 92 : 66}px "Helvetica Neue", Arial, sans-serif`; g.textBaseline = 'middle';
      const dw = dist ? g.measureText(dist).width + 30 : 0, tw = g.measureText(l.text).width; g.save(); g.translate(left, mid + 4); g.scale(Math.min(1, (right - left - dw) / tw), 1); g.textAlign = 'left'; g.fillText(l.text, 0, 0); g.restore(); g.textAlign = 'right'; g.fillText(dist, right, mid + 4);
    });
    // weather: dust along the foot, a few scratches
    const dust = g.createLinearGradient(0, tall * k, 0, tall * k * 0.35); dust.addColorStop(0, 'rgba(150,105,65,.5)'); dust.addColorStop(1, 'rgba(150,105,65,.04)'); g.fillStyle = dust; g.fillRect(0, 0, W, tall * k);
    for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(20,30,20,${0.08 + 0.12 * cell(i, n)})`; g.lineWidth = 1 + 2 * cell(i, n + 9); const a = cell(i, n + 3) * W, b = cell(i, n + 5) * tall * k; g.beginPath(); g.moveTo(a, b); g.lineTo(a + 60 * (cell(i, n + 6) - 0.5), b + 22 * cell(i, n + 7)); g.stroke(); }
    g.restore();
  });
  const t = new THREE.CanvasTexture(el); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return { t, at: (n) => [(n % per) / per, 1 - (Math.floor(n / per) + 1) * H / el.height, 1 / per, H / el.height] };
}

export function signs(scene, ctx) {
  const SIGNS = ALL.filter((s) => !ctx.options.without?.some(([x, z]) => Math.hypot(x - s.at[0], z - s.at[1]) < 2)), keys = new Map(), boards = []; for (const s of SIGNS) { const k = JSON.stringify(s.lines); if (!keys.has(k)) { keys.set(k, boards.length); boards.push(s.lines); } s.board = keys.get(k); }
  const A = atlas(boards), m = new Mesher(), steel = hex(0x6f7378), P = [], N = [], U = [], I = [], W = 3.6;
  for (const s of SIGNS) {
    const [fx, fz] = s.face, [x, z] = s.at, rx = fz, rz = -fx, tall = s.lines.length * 0.42 + 0.3, y0 = 2.3, y1 = y0 + tall, at = (a, y, d) => [x + rx * a + fx * d, y, z + rz * a + fz * d];
    for (const e of [-1, 1]) m.tube([[...at(e * 1.4, -0.4, -0.06), 0.045], [...at(e * 1.4, y1 - 0.1, -0.06), 0.045]], 8, steel);
    m.beam(at(-W / 2, (y0 + y1) / 2, 0), at(W / 2, (y0 + y1) / 2, 0), 0.035, tall, steel, { bevel: 0.01 }); for (const y of [y0 + 0.14, y1 - 0.14]) m.beam(at(-W / 2 + 0.1, y, -0.05), at(W / 2 - 0.1, y, -0.05), 0.05, 0.06, steel, { bevel: 0.008 });
    const [u, v, w, h] = A.at(s.board), b = P.length / 3; for (const [a, y, p, q] of [[-1, y0, 0, 0], [1, y0, 1, 0], [1, y1, 1, 1], [-1, y1, 0, 1]]) { P.push(...at(a * W / 2, y, 0.021)); N.push(fx, 0, fz); U.push(u + p * w, v + q * h); } I.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  solid(scene, 'roads-posts', m, surface(ctx, 'plain', { rough: 0.55 }));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I);
  solid(scene, 'roads-signs', g, new THREE.MeshStandardMaterial({ map: A.t, emissiveMap: A.t, emissive: 0xffffff, emissiveIntensity: 0.22, roughness: 0.45, side: THREE.DoubleSide })); // the film that throws light back, as on real ones
}

export function stones(scene, ctx, ground) {
  const m = new Mesher(), C = { 'signal-dunes': 0xa07a52, brasscap: 0x8e4428, none: 0x77706a }; let k = 0;
  for (const g of SEGMENTS) for (const t of [-1, 1]) {
    const q = t < 0 ? g.low : g.high; if (!q) continue; const near = ctx.options.near && Math.hypot(g.at[0] - ctx.options.near[0], g.at[1] - ctx.options.near[1]) < 40, many = near ? 900 : 90;
    for (let i = 0; i < many; i++) {
      k++; const s = near ? 130 * (cell(k, 1) * 2 - 1) * (0.25 + 0.75 * cell(k, 11)) : 245 * (cell(k, 1) * 2 - 1), u = 9 + 22 * cell(k, 2) ** 0.8; if (Math.abs(s) < TURN + 0.9) continue; const r = near ? 0.03 + 0.16 * cell(k, 3) ** 4 + (cell(k, 12) > 0.985 ? 0.35 : 0) : 0.15 + 0.5 * cell(k, 3) ** 3, [x, z] = point(g, s, t * u), y = ground.heightOn(g, s, t * u); if (y < -18) continue;
      m.stone(x, y + r * 0.2, z, r * (0.9 + 0.5 * cell(k, 4)), r * 0.65, r, hex(C[q.zone] ?? ZONES.find((a) => a.zone === q.zone)?.rock?.[0] ?? C.none, 0.7 + 0.5 * cell(k, 5)), { seed: k, detail: 1, sharp: 1 });
    }
  }
  solid(scene, 'roads-stones', m, surface(ctx, 'stone', { rough: 0.95 })); void slope;
}
