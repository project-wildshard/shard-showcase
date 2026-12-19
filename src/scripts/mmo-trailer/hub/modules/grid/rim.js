// What our own scene adds round the recorded squares, after the village's own
// rim: cliffs under their bitten edges, the sea running over Driftwood's, the
// land bridges from road to road, light in the gaps, cloud leaning on the rock.
import * as THREE from 'three';
import { Mesher, hex, surface } from '../../core/mesh.js';
import { cell, clamp, fbm, lerp, noise2, smooth } from '../../core/rng.js';
import { bite, HALF, PITCH, ZONES } from './zones.js';

const GLOW = [0.75, 1.75, 1.6];
const ADD = { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };
const OVER = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
const SIDES = [(i, t, b = 1) => [t, -HALF + b * bite(i, 0, t)], (i, t, b = 1) => [HALF - b * bite(i, 1, t), t], (i, t, b = 1) => [-t, HALF - b * bite(i, 2, -t)], (i, t, b = 1) => [-HALF + b * bite(i, 3, -t), -t]];

/** the bitten outline once round, clockwise from the north-west, about a point each 2 m, with the ground's height along it */
export function outline(i, land, bites = 1) {
  const Z = ZONES[i], pts = [];
  for (let s = 0; s < 4; s++) for (let t = -249; t < 249; t += 2) {
    const [x, z] = SIDES[s](i, t, bites), q = pts[pts.length - 1];
    if (q) { const d = Math.hypot(x - q[0], z - q[1]), n = Math.floor(d / 3); for (let k = 1; k <= n; k++) pts.push([lerp(q[0], x, k / (n + 1)), lerp(q[1], z, k / (n + 1))]); }
    pts.push([x, z]);
  }
  const roof = Z.roof ?? 400, y = pts.map(([x, z]) => { const a = Math.max(Math.abs(x), Math.abs(z)), k = (a - 2.5) / a, h = land.low(x * k, z * k, 1); return h > roof ? NaN : h; });
  // where a tree hides the ground, carry on from one side to the other; where there is none, the land has gone down into the cloud
  const n = y.length, covered = pts.map(([x, z], k) => Number.isNaN(y[k]) && land.low(x * 0.985, z * 0.985, 1) > roof);
  for (let k = 0; k < n; k++) if (covered[k]) { let a = 1, b = 1; while (a < n && covered[(k - a + n) % n]) a++; while (b < n && covered[(k + b) % n]) b++; const u = y[(k - a + n) % n], v = y[(k + b) % n]; y[k] = lerp(Number.isNaN(u) ? v : u, Number.isNaN(v) ? u : v, a / (a + b)); }
  return pts.map(([x, z], k) => [x, z, Number.isNaN(y[k]) || (Z.open && z > HALF - 20 && x > Z.open[0] && x < Z.open[1]) ? -95 : Math.min(y[k], Z.cap ?? 1e4)]);
}

/** the rock under an edge; look: { rock, centre, seed } for an edge that is no zone's, closed: false for a piece, over: only where it is higher than this */
export function cliff(m, i, pts, look = {}) {
  const Z = { ...ZONES[i], ...look }, n = pts.length, { closed = true, over = -1e4 } = look, rows = 24, [hard, dark] = Z.rock.map((h) => hex(h)), rings = [], [cx, cz] = Z.centre, seed = look.seed ?? i * 31.7, wide = (k) => Math.hypot(pts[(k + 1) % n][0] - pts[k][0], pts[(k + 1) % n][1] - pts[k][1]); let along = 0;
  for (let k = 0; k < n; k++) {
    const [x, z, top] = pts[k], [ax, az] = pts[closed ? (k + n - 2) % n : Math.max(0, k - 2)], [bx, bz] = pts[closed ? (k + 2) % n : Math.min(n - 1, k + 2)]; let nx = bz - az, nz = -(bx - ax); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; along += wide(k);
    const gate = !look.rock && Math.min(Math.abs(x), Math.abs(z)) < 12, D = Math.max(20, top + 78 + 16 * fbm(x * 0.02 + seed, z * 0.02, 2)), ring = [];
    for (let q = 0; q <= rows; q++) {
      const f = q / rows, d = D * f ** 1.2, y = top + 0.25 - d, tilt = y + 2.4 * noise2(x * 0.02 + seed, z * 0.02), id = Math.floor(tilt / 4.6 + 0.5 * noise2(tilt * 0.2, 2 + seed)), bed = cell(id, 5 + i), joint = cell(Math.floor((along + 5 * noise2(y * 0.1, along * 0.03)) / (7 + 8 * cell(id, 9))), id), chip = cell(Math.floor(along / 4.1 + y * 0.2), Math.floor(tilt / 2.1));
      let out = q === 0 ? -0.9 : 0.4 + (bed - 0.45) * 3.4 + (joint - 0.5) * 3.8 + (chip - 0.5) * 1.6 + 2.4 * fbm(along * 0.04, y * 0.07 + seed, 3);
      out *= q ? smooth(0, 3, d) * (gate ? 0.6 : 1) : 1; if (look.rock) out = out * smooth(0, 20, d) - 1.2 * smooth(0, 3, d); // under the edge, not past it out -= D * 0.16 * f ** 2.2 * (0.6 + 0.8 * cell(Math.floor(along / 31), 3));
      const tone = (0.7 + 0.5 * cell(id, 1) + 0.22 * (chip - 0.5)) * (1 - 0.2 * f), c = hard.map((v, j) => lerp(dark[j], v, smooth(0.15, 0.75, bed)) * tone);
      ring.push(m.v(cx + x + nx * out, y, cz + z + nz * out, c, null, seed));
    }
    rings.push(ring);
  }
  for (let k = 0; k < (closed ? n : n - 1); k++) { if (pts[k][2] < over && pts[(k + 1) % n][2] < over) continue; const a = rings[k], b = rings[(k + 1) % n]; for (let q = 0; q < rows; q++) { m.tri(a[q], b[q], b[q + 1]); m.tri(a[q], b[q + 1], a[q + 1]); } }
}

/** chipped faces, softened toward the smooth normal */
export function chipped(m) {
  const flat = m.geometry({ normals: 'smooth' }).toNonIndexed(), p = flat.attributes.position, N = flat.attributes.normal, A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), F = new THREE.Vector3();
  for (let k = 0; k < p.count; k += 3) {
    A.fromBufferAttribute(p, k); B.fromBufferAttribute(p, k + 1).sub(A); C.fromBufferAttribute(p, k + 2).sub(A); F.copy(B).cross(C).normalize();
    for (let j = 0; j < 3; j++) { A.fromBufferAttribute(N, k + j).lerp(F, 0.55).normalize(); N.setXYZ(k + j, A.x, A.y, A.z); }
  }
  return flat;
}

/** a neck of land from one square's road to the next: from, to are [x, z, height] */
function bridge(m, from, to, A, B, seed) {
  const nL = 44, nW = 14, dx = to[0] - from[0], dz = to[1] - from[1], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, vx = -uz, vz = ux, a = hex(A.turf), b = hex(B.turf), ra = hex(A.rock?.[0] ?? 0x8a7a68), rb = hex(B.rock?.[0] ?? 0x8a7a68), way = hex(0xb59a72), rows = [];
  for (let i = 0; i <= nL; i++) {
    const s = -0.06 + 1.12 * i / nL, e = Math.abs(s * 2 - 1), half = (w) => 5 + 7 * Math.min(1, e) ** 2.4 + 1.8 * noise2(s * 9 + w * 3, seed) + 1.2 * (cell(Math.floor(s * 22), seed + w) - 0.5), l = half(1), r = half(2), y = lerp(from[2], to[2], smooth(0, 1, s)) - 0.15, mix = smooth(0.3, 0.7, s + 0.12 * noise2(s * 7, seed)), row = [];
    const deep = 7 + 13 * Math.min(1, e) ** 2 + 3 * noise2(s * 6, seed + 4);
    for (let j = 0; j <= nW; j++) {
      const w = j / nW * 2 - 1, off = w < 0 ? w * l : w * r, road = smooth(3.2, 2.2, Math.abs(off)), turf = a.map((v, k) => lerp(v, b[k], mix) * (0.8 + 0.35 * cell(i * 7 + j, seed)));
      row.push(m.v(from[0] + ux * L * s + vx * off, y + 0.25 * noise2(off * 0.5, s * 20) * (1 - road) - 0.5 * Math.abs(w) ** 6, from[1] + uz * L * s + vz * off, turf.map((v, k) => lerp(v, way[k], road * 0.9)), null, seed));
    }
    for (let j = nW - 1; j > 0; j--) {
      const w = j / nW * 2 - 1, off = (w < 0 ? w * l : w * r) * (0.96 + 0.1 * (cell(i, j + seed) - 0.5)), h = deep * (1 - Math.abs(w) ** 2.2) ** 0.8 * (0.8 + 0.5 * cell(i >> 1, j));
      row.push(m.v(from[0] + ux * L * s + vx * off, y - 1.6 - h, from[1] + uz * L * s + vz * off, ra.map((v, k) => lerp(v, rb[k], mix) * (0.65 + 0.5 * cell(i, j))), null, seed));
    }
    rows.push(row);
  }
  for (let i = 0; i < nL; i++) { const p = rows[i], q = rows[i + 1], n = p.length; for (let j = 0; j < n; j++) { const k = (j + 1) % n; m.tri(p[j], p[k], q[k]); m.tri(p[j], q[k], q[j]); } }
}

/** floating slabs to step on, where one side is islands in the air */
function steps(m, from, to, A, seed) {
  const L = Math.hypot(to[0] - from[0], to[1] - from[1]), n = Math.round(L / 9), rock = hex(A.rock?.[0] ?? 0x9a7668);
  for (let k = 0; k <= n; k++) {
    const t = k / n, s = 3 + 1.4 * cell(k, seed), x = lerp(from[0], to[0], t) + 2.4 * noise2(k * 1.7, seed), z = lerp(from[1], to[1], t) + 2.4 * noise2(k * 1.7, seed + 5), y = lerp(from[2], to[2], t) + 1.2 * noise2(k * 0.9, seed + 9), at = m.x.length;
    m.stone(x, y - s * 0.6, z, s * 1.2, s * 0.9, s, rock, { seed: k + seed, detail: 2, sharp: 1 });
    for (let q = at; q < m.x.length; q++) if (m.p[q * 3 + 1] > y - s * 0.1) m.p[q * 3 + 1] = y + (m.p[q * 3 + 1] - y) * 0.1;
  }
}

const RING = ['pine-hollow', 'cratefall', 'signal-dunes', 'brasscap', 'sky-reach', 'driftwood', 'nalati', 'mossgate'];

export function rims(root, ctx, lands) {
  const r = ctx.rng('grid-rim'), m = new Mesher(), all = [];
  ZONES.forEach((Z, i) => { if (!Z.rock) return; const pts = outline(i, lands[i]); all[i] = pts; if (Z.water) pts.forEach((p) => { if (p[2] < 1.5) p[2] = -6; }); cliff(m, i, pts); });
  const rock = surface(ctx, 'stone', { rough: 0.94 }), cliffs = new THREE.Mesh(chipped(m), rock); cliffs.name = 'grid-cliffs'; cliffs.frustumCulled = false; root.add(cliffs);

  const b = new Mesher();
  RING.forEach((name, k) => {
    const A = ZONES.find((Z) => Z.zone === name), B = ZONES.find((Z) => Z.zone === RING[(k + 1) % 8]), dx = Math.sign(B.centre[0] - A.centre[0]), dz = Math.sign(B.centre[1] - A.centre[1]);
    const end = (Z, s) => { const land = lands[ZONES.indexOf(Z)], x = s * dx * (HALF - 3), z = s * dz * (HALF - 3); let y = Z.gates?.[s * dx > 0 ? 'e' : s * dx < 0 ? 'w' : s * dz > 0 ? 's' : 'n'] ?? land.low(x, z, 2); if (Number.isNaN(y)) y = 0; return [Z.centre[0] + s * dx * HALF, Z.centre[1] + s * dz * HALF, y]; };
    const p = end(A, 1), q = end(B, -1); if (!A.rock || !B.rock) steps(b, p, q, A.rock ? A : B, 60 + k * 11); else bridge(b, p, q, A, B, 60 + k * 11);
  });
  // rocks broken off and left hanging in the gaps and outside the edge
  for (let n = 0; n < 900; n++) {
    const i = r.int(0, 7), Z = ZONES[i]; const side = r.int(0, 3), t = r.range(-262, 262), off = 3 + 30 * r() ** 1.6, s = (0.5 + 4.2 * r() ** 3) * (1 - off / 60); if (Math.abs(t) < 24) continue;
    const [x, z] = SIDES[side](i, clamp(t, -248, 248)), d = [[0, -1], [1, 0], [0, 1], [-1, 0]][side], y = 3 - 44 * r() ** 0.9;
    b.stone(Z.centre[0] + x + d[0] * off, y, Z.centre[1] + z + d[1] * off, s, s * r.range(0.8, 1.5), s * r.range(0.75, 1.1), hex(Z.rock?.[0] ?? 0x9a7668, r.range(0.7, 1.1)), { seed: n, detail: 1, sharp: 1 });
  }
  const loose = new THREE.Mesh(chipped(b), rock); loose.name = 'grid-bridges'; loose.frustumCulled = false; root.add(loose);

  falls(root, ZONES.findIndex((Z) => Z.water));
  if (ctx.options.glow !== 0) light(root, ctx.options.glow ?? 1);
  wisps(root, r);
}

/** Driftwood's sea goes over the edge */
function falls(root, i) {
  const Z = ZONES[i], g = new THREE.BufferGeometry(), p = [], uv = [], ix = [], rows = 14; let along = 0, last = null, n = 0;
  for (let s = 0; s < 4; s++) for (let t = -250; t <= 250; t += 2) {
    const [x, z] = SIDES[s](i, t), d = [[0, -1], [1, 0], [0, 1], [-1, 0]][s]; if (last) along += Math.hypot(x - last[0], z - last[1]); last = [x, z];
    for (let q = 0; q <= rows; q++) { const f = q / rows, out = 5.5 * Math.sqrt(f) - 0.6; p.push(Z.centre[0] + x + d[0] * out, 0.35 - 88 * f ** 1.5, Z.centre[1] + z + d[1] * out); uv.push(along, f); }
    if (n) for (let q = 0; q < rows; q++) { const a = (n - 1) * (rows + 1) + q, b = a + rows + 1; ix.push(a, b, b + 1, a, b + 1, a + 1); } n++;
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vW=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vUv; varying vec3 vW; uniform float uHubTime;
      #include <common>
      #include <hub_pars>
      void main(){ if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; } float f=vUv.y, s=vUv.x, t=uHubTime; float fall=sqrt(f)*9.;
        float a=hubNoise(vec2(s*.22,fall-t*1.5)), b=hubNoise(vec2(s*.7+7.,fall*1.7-t*2.6)), c=hubNoise(vec2(s*.05+3.,fall*.25-t*.4));
        float white=smoothstep(.32,.85,a*.55+b*.35+c*.25+f*.55); vec3 sea=mix(vec3(.02,.16,.42),vec3(.05,.42,.6),smoothstep(0.,.2,f));
        vec3 k=mix(sea,vec3(.86,.94,1.)*.85,white)*(.55+.5*max(uSunDir.y,.2)); gl_FragColor=vec4(hubHaze(k*(uSunCol*.16+.35),vW),1.); }` }));
  m.name = 'falls'; m.frustumCulled = false; root.add(m);
}

/** the light between the squares: a glow on the cloud below, brightest in the middle of a gap */
function light(root, power) {
  const R = PITCH * 1.5 + 60, m = new THREE.Mesh(new THREE.PlaneGeometry(R * 2, R * 2).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ ...ADD, uniforms: { uCol: { value: new THREE.Vector3(...GLOW).multiplyScalar(power) } },
    vertexShader: 'varying vec3 vW; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }',
    fragmentShader: `varying vec3 vW; uniform vec3 uCol; uniform float uHubTime;
      #include <common>
      #include <hub_pars>
      void main(){ vec2 a=abs(vW.xz), q=abs(a-281.25); float n=hubFbm(vW.xz*.011+vec2(uHubTime*.02,0.)), w=mix(16.,34.,n);
        float gx=exp(-q.x*q.x/(w*w))*smoothstep(860.,760.,a.y), gz=exp(-q.y*q.y/(w*w))*smoothstep(860.,760.,a.x); float g=max(gx,gz)*(.35+1.1*n)*smoothstep(150.,900.,length(vW-uHubEye));
        gl_FragColor=vec4(uCol*g*.30,1.); }` }));
  m.position.y = -34; m.name = 'grid-light'; m.frustumCulled = false; m.renderOrder = 4; root.add(m);
}

/** scraps of cloud that lean on the rims and spill over them */
export function wisps(root, r, place = null) {
  const many = 640, g = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 2)), at = new Float32Array(many * 4), dice = new Float32Array(many * 4).map(() => r());
  for (let k = 0; k < many; k++) {
    const i = r.int(0, 7), s = r.int(0, 3), t = r.range(-285, 285), spill = r() < 0.16 && Math.abs(t) > 50, o = spill ? r.range(225, 262) : r.range(256, 305), size = r.range(22, 62) * (spill ? 0.8 : 1), y = spill ? r.range(-6, 12) : r.range(-48, -14) - (Math.abs(t) < 40 ? 16 : 0), [cx, cz] = ZONES[i].centre;
    if (place) { const [x, z, y = r.range(-74, -44), wide = size * 0.8] = place(k); at.set([x, y, z, wide], k * 4); continue; }
    at.set([cx + [t, o, t, -o][s], y, cz + [-o, t, o, t][s], size], k * 4);
  }
  g.setAttribute('aAt', new THREE.InstancedBufferAttribute(at, 4)); g.setAttribute('aDice', new THREE.InstancedBufferAttribute(dice, 4)); g.instanceCount = many;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...OVER,
    vertexShader: 'attribute vec4 aAt,aDice; varying vec2 vUv; varying vec4 vD; varying vec3 vW; uniform float uHubTime,uHubSeed; void main(){ vUv=position.xy; vD=aDice; vec3 p=aAt.xyz+vec3(sin(uHubTime*.05+aDice.x*9.)*9.,sin(uHubTime*.07+aDice.y*9.)*2.,cos(uHubTime*.05+aDice.z*9.)*9.); vW=p; vec4 q=viewMatrix*vec4(p,1.); q.xyz*=1.-(uHubSeed*1.7)*aAt.w/max(length(q.xyz),aAt.w*2.5); q.xy+=position.xy*aAt.w*vec2(1.8,.8); gl_Position=projectionMatrix*q; }',
    fragmentShader: `varying vec2 vUv; varying vec4 vD; varying vec3 vW; uniform float uHubTime;
      #include <common>
      #include <hub_pars>
      void main(){ float n=hubFbm(vUv*vec2(2.6,1.7)+vD.xy*40.+uHubTime*.02), d=length(vUv), a=smoothstep(1.,.1,d+(n-.5)*1.3)*.6*smoothstep(40.,160.,length(vW-uHubEye)); if(a<.003) discard;
        vec3 c=hubFloorCol(vW)*(.80+.42*n+.14*vUv.y); gl_FragColor=vec4(hubHaze(c,vec3(vW.x,20.,vW.z))*a,a); }` }));
  m.frustumCulled = false; m.renderOrder = 5; m.name = 'grid-wisps'; root.add(m);
}
