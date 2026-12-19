// The broken rim: cliffs under the edge of the land, fallen and floating
// blocks, stepping stones off the corners, and light coming up the gaps.
import * as THREE from 'three';
import { heightAt, limit, rimDistance } from '../../core/ground.js';
import { Mesher, hex, surface } from '../../core/mesh.js';
import { cell, clamp, fbm, noise2, smooth } from '../../core/rng.js';

const SIDES = [(t) => [t, -limit(0, t)], (t) => [limit(1, t), t], (t) => [-t, limit(2, -t)], (t) => [-limit(3, -t), -t]];
const ROCK = hex(0x9b8a74), DARK = hex(0x6e6256), SOIL = hex(0x5a3f2b), TURF = hex(0x5d7a2c);

/** the outline once round, clockwise from the north-west corner, a point each 1.1 m or so */
function outline() {
  const pts = [];
  for (let s = 0; s < 4; s++) for (let t = -244; t <= 244; t += 1.1) {
    const [x, z] = SIDES[s](t), q = pts[pts.length - 1];
    if (q) { const d = Math.hypot(x - q[0], z - q[1]), n = Math.floor(d / 1.8); for (let k = 1; k <= n; k++) pts.push([q[0] + (x - q[0]) * k / (n + 1), q[1] + (z - q[1]) * k / (n + 1)]); }
    pts.push([x, z]);
  }
  return pts;
}

/** how deep the rock goes: shallow under the land bridges, deep at the corners */
const depth = (x, z) => { const a = Math.max(Math.abs(x), Math.abs(z)); const deep = 44 + 22 * fbm(x * 0.021, z * 0.021, 3) + 8 * cell(Math.floor((x + z) / 13), Math.floor((x - z) / 13)); return deep + (13 + 5 * noise2(x * 0.06, z * 0.06) - deep) * smooth(244, 276, a); };

export function buildRim(scene, ctx, glow) {
  const pts = outline(), n = pts.length, rows = 46, m = new Mesher(), rings = [];
  const r = ctx.rng('rim');
  for (let k = 0; k < n; k++) {
    const [x, z] = pts[k], [ax, az] = pts[(k + n - 3) % n], [bx, bz] = pts[(k + 3) % n];
    let nx = bz - az, nz = -(bx - ax); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; // outward
    const top = heightAt(x - nx * 0.6, z - nz * 0.6), D = depth(x, z), ring = [], along = k * 1.1;
    for (let q = 0; q <= rows; q++) {
      const f = q / rows, y = top - D * f ** 1.25, d = top - y;
      // beds: hard ones stand out, soft ones are eaten back
      const tilt = y + 1.6 * noise2(x * 0.03, z * 0.03), bedId = Math.floor(tilt / 2.3 + 0.5 * noise2(tilt * 0.3, 2)), bed = cell(bedId, 5), joint = cell(Math.floor((along + 3 * noise2(y * 0.2, along * 0.05)) / (4 + 5 * cell(bedId, 9))), bedId);
      const chip = cell(Math.floor(along / 2.3 + y * 0.35), Math.floor(tilt / 1.05));
      let out = q === 0 ? 0 : 0.35 + (bed - 0.45) * 2.4 + (joint - 0.5) * 2.6 + (chip - 0.5) * 0.9 + 1.4 * fbm(along * 0.07, y * 0.12, 3);
      out *= smooth(0, 1.6, d); out -= 0.5 * smooth(0.2, 1, d) * (1 - smooth(1, 3, d)); // turf hangs over a little
      const taper = -(D * 0.42) * f ** 2.4 * (0.6 + 0.8 * cell(Math.floor(along / 19), 3));
      out += taper;
      const soil = 1 - smooth(0.9, 2.4, d + 1.2 * noise2(along * 0.3, 4)), tone = 0.72 + 0.5 * cell(bedId, 1) + 0.2 * (chip - 0.5), c = bed > 0.6 ? ROCK : bed < 0.25 ? DARK : ROCK.map((v, j) => v * [0.98, 0.9, 0.82][j]);
      const base = q === 0 ? TURF : c.map((v, j) => (v * tone * (1 - 0.25 * f)) * (1 - soil) + SOIL[j] * (0.7 + 0.5 * chip) * soil);
      ring.push(m.v(x + nx * out + (cell(k, q) - 0.5) * 0.25, y + (q ? (cell(q, k) - 0.5) * 0.3 : 0.02), z + nz * out + (cell(k + 9, q) - 0.5) * 0.25, base));
    }
    rings.push(ring);
  }
  for (let k = 0; k < n; k++) { const a = rings[k], b = rings[(k + 1) % n]; for (let q = 0; q < rows; q++) { m.tri(a[q], b[q], b[q + 1]); m.tri(a[q], b[q + 1], a[q + 1]); } }
  // an underside, so nobody looks up into an empty shell
  const mid = m.v(0, -60, 0, DARK); for (let k = 0; k < n; k++) m.tri(rings[k][rows], rings[(k + 1) % n][rows], mid);
  const flat = m.geometry({ normals: 'smooth' }).toNonIndexed(); // chipped faces, softened toward the smooth normal
  const p = flat.attributes.position, N = flat.attributes.normal, A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), F = new THREE.Vector3();
  for (let k = 0; k < p.count; k += 3) {
    A.fromBufferAttribute(p, k); B.fromBufferAttribute(p, k + 1).sub(A); C.fromBufferAttribute(p, k + 2).sub(A); F.copy(B).cross(C).normalize();
    for (let j = 0; j < 3; j++) { A.fromBufferAttribute(N, k + j).lerp(F, 0.6).normalize(); N.setXYZ(k + j, A.x, A.y, A.z); }
  }
  const rock = surface(ctx, 'stone', { rough: 0.93, moss: 0.36 });
  const cliff = new THREE.Mesh(flat, rock); cliff.castShadow = true; cliff.name = 'cliff'; scene.add(cliff);

  // blocks: lying on the rim, standing off it, hanging in the gaps
  const loose = [], still = new Mesher();
  for (let i = 0; i < 620; i++) {
    const k = Math.floor(r() * n), [x, z] = pts[k], at = r(), s = 0.25 + 1.9 * r() ** 3, bx = x + r.range(-9, 3) * Math.sign(x), bz = z + r.range(-9, 3) * Math.sign(z);
    const rim = rimDistance(bx, bz);
    if (Math.min(Math.abs(bx), Math.abs(bz)) < (bz < 0 && Math.abs(bx) < 60 ? 34 : 9)) continue;
    if (rim > 0.6) still.stone(bx, heightAt(bx, bz) + s * 0.15, bz, s * r.range(0.8, 1.3), s * r.range(0.5, 0.9), s, ROCK.map((v) => v * (0.75 + 0.5 * at)), { seed: i, detail: s > 0.9 ? 2 : 1, sharp: 0.9 });
  }
  const shards = 250;
  for (let i = 0; i < shards; i++) {
    const side = r.int(0, 3), t = r.range(-262, 262); if (Math.abs(t) < (side === 0 ? 44 : 26)) continue;
    const off = 2 + 24 * r() ** 1.7, [x0, z0] = SIDES[side](clamp(t, -244, 244)), dir = [[0, -1], [1, 0], [0, 1], [-1, 0]][side];
    const x = x0 + dir[0] * off + (Math.abs(t) > 244 ? dir[1] * 0 : 0), z = z0 + dir[1] * off, s = (0.35 + 2.6 * r() ** 2.6) * (1 - off / 60);
    const y = 5.5 - 20 * r() ** 0.9 - off * 0.12;
    loose.push({ x, y, z, s, seed: i });
  }
  // off each corner, stones to step out on, smaller and further apart
  for (const [sx, sz] of [[1, -1], [1, 1], [-1, 1], [-1, -1]]) for (let k = 0; k < 9; k++) {
    const d = 243 + k * 7.4, j = () => r.range(-1.6, 1.6);
    loose.push({ x: sx * d + j(), y: 1.1 - k * 0.12 + r.range(-0.6, 0.6), z: sz * d + j(), s: 2.7 - k * 0.12 + r.range(-0.3, 0.3), seed: 900 + k + sx * 20 + sz * 50, step: true });
  }
  const bits = new Mesher();
  for (const q of loose) {
    const turf = q.s > 1.25 || q.step, h = q.step ? 0.75 : r.range(0.9, 1.7);
    bits.place(0, 0, 0, r() * 6.28, () => {});
    const a = r() * 6.28, lean = q.step ? 0.08 : r.range(0, 0.5);
    bits.push(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(Math.cos(a) * lean, a, Math.sin(a) * lean)).setPosition(q.x, q.y, q.z));
    const from = bits.x.length;
    // a chunk of land: flat top, root of rock tapering under it
    bits.stone(0, -q.s * h * 0.55, 0, q.s, q.s * h, q.s * r.range(0.75, 1.1), ROCK.map((v) => v * (0.7 + 0.45 * cell(q.seed, 2))), { seed: q.seed, detail: 2, sharp: 1 });
    for (let k = from; k < bits.x.length; k++) {
      const y = bits.p[k * 3 + 1];
      if (turf && y > q.y - q.s * 0.02) { bits.p[k * 3 + 1] = q.y + (y - q.y) * 0.12; }
      if (turf && y > q.y - q.s * 0.14) { for (let j = 0; j < 3; j++) bits.c[k * 3 + j] = TURF[j] * (0.8 + 0.4 * cell(k, 3)); }
      bits.x[k] = q.seed * 0.37;
    }
    bits.pop();
  }
  const stillMesh = new THREE.Mesh(still.geometry(), rock); stillMesh.castShadow = true; stillMesh.name = 'rim-stones'; scene.add(stillMesh);
  const drift = surface(ctx, 'stone', { rough: 0.93, moss: 0.4 }), was = drift.onBeforeCompile;
  ctx.patch(drift, 'drift', (s, gl) => { was(s, gl); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uHubTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y+=sin(uHubTime*.55+extra*6.28)*.28;'); });
  const bitMesh = new THREE.Mesh(bits.geometry(), drift); bitMesh.castShadow = true; bitMesh.name = 'shards'; scene.add(bitMesh);

  // the light in the gaps: a curtain a little outside the edge, brightest low down
  const veil = new THREE.BufferGeometry(), vp = [], vu = [], vi = [];
  pts.forEach(([x, z], k) => { const a = Math.max(Math.abs(x), Math.abs(z)), o = a > 262 ? 1.004 : 1.02; for (const [j, y] of [[0, -38], [1, 13]]) { vp.push(x * o, y, z * o); vu.push(k * 1.1, j); } if (k) { const q = k * 2; vi.push(q - 2, q - 1, q, q, q - 1, q + 1); } });
  veil.setAttribute('position', new THREE.Float32BufferAttribute(vp, 3)); veil.setAttribute('uv', new THREE.Float32BufferAttribute(vu, 2)); veil.setIndex(vi);
  const light = new THREE.Mesh(veil, new THREE.ShaderMaterial({
    uniforms: { ...glow, uLight: { value: ctx.options.veil ?? 1 } }, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: 'varying vec2 vUv2; varying vec3 vW; void main(){ vUv2=uv; vW=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vUv2; varying vec3 vW; uniform vec3 uCrackGlow; uniform float uLight; uniform float uHubTime;
      #include <common>
      #include <hub_pars>
      void main(){ float y=vUv2.y, s=vUv2.x; float ray=hubNoise(vec2(s*.12,uHubTime*.10))*hubNoise(vec2(s*.47+9.,uHubTime*.16+4.));
        float a=smoothstep(0.,.6,y)*pow(1.-y,2.)*(.6+.9*ray); a*=smoothstep(20.,120.,length(vW-uHubEye));
        gl_FragColor=vec4(uCrackGlow*a*.2*uLight,1.); }`,
  }));
  light.name = 'gap-light'; light.frustumCulled = false; scene.add(light);
}
