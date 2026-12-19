// The village, broken off: the land ends in a torn edge, light stands in the
// gap, pieces hang in it, and two other worlds rise behind (../grid's panes,
// flown for this shot by ./record.mjs). Goes last in a shot's list of modules.
// options: take (folder of recordings, from tmp/mmo-trailer/mt3/layers),
// relief: true for stand-ins instead of recordings
import * as THREE from 'three';
import { Mesher, hex, surface } from '../../core/mesh.js';
import { cell, fbm, lerp, noise2, smooth } from '../../core/rng.js';
import { heightAt } from '../../core/ground.js';
import { ground } from '../grid/files.js';
import { finisher } from '../grid/finish.js';
import { pane } from '../grid/panes.js';
import { relief } from '../grid/relief.js';
import { bite, HALF, ZONES } from '../grid/zones.js';
import { CRACK, LANDS, MIDDLE, reach } from './score.js';

const N = 120, RAD = Math.PI / 180;

/** every material of the village stops at the tear: the test goes into the haze they all pass through */
function tear() {
  const C = THREE.ShaderChunk, table = Array.from({ length: N }, (_, i) => reach(i / N * 360 - 180).toFixed(2)).join(',');
  const torn = /* glsl */ `
const float HUB_TEAR[${N}]=float[${N}](${table});
// metres outside the torn edge (negative on the land)
float hubTear(vec2 xz){ vec2 q=xz-vec2(${MIDDLE.map((v) => v.toFixed(1))}); float a=(atan(q.x,-q.y)/6.2831853+.5)*${N}.; int i=int(floor(a)); float r=mix(HUB_TEAR[(i+${N})%${N}],HUB_TEAR[(i+1)%${N}],fract(a));
  vec2 c=floor(xz/5.5+hubNoise(xz*.21)*1.4), b=floor(xz/14.+hubNoise(xz*.08+7.)*1.2); return length(q)-r+(hubHash(c)-.5)*5.+(hubHash(b+31.)-.5)*13.+(hubNoise(xz*.9)-.5)*2.4; }
`;
  const at = 'vec3 hubFloorCol(vec3 wp){', haze = 'vec3 hubHaze(vec3 col,vec3 wp){', gap = '*gap*uFloor.w; }';
  for (const s of [at, haze, gap]) if (C.hub_pars.split(s).length !== 2) throw new Error('core/chunks.js has changed, not found once: ' + s);
  C.hub_pars = C.hub_pars.replace(at, torn + at).replace(gap, '*max(gap,smoothstep(-25.,12.,hubTear(wp.xz))*smoothstep(95.,30.,hubTear(wp.xz)))*uFloor.w; }')
    .replace(haze, haze + `
  #ifndef HUB_WHOLE
  if(wp.y>-13.&&wp.y<24.&&hubTear(wp.xz)>0.) discard;
  #endif`);
}
const whole = (o) => o.traverse((m) => { for (const t of [m.material ?? []].flat()) { t.defines = { ...t.defines, HUB_WHOLE: '' }; t.needsUpdate = true; } });

/** the cliff under one side of a land that faces us. side: 0 n, 1 e, 2 s, 3 w */
function cliff(m, i, side, land, lift) {
  const Z = ZONES[i], [hard, dark] = Z.rock.map((h) => hex(h, 1.15)), [cx, cz] = Z.centre, seed = i * 31.7 + side * 5, rows = 26, rings = [], n = 250, roof = Z.roof ?? 400;
  const out = [[0, -1], [1, 0], [0, 1], [-1, 0]][side], spot = (t) => { const d = HALF - (Z.worn ? bite(i, side, t) : 1.5); return [[t, -d], [d, t], [t, d], [-d, t]][side]; };
  const tops = Array.from({ length: n + 1 }, (_, k) => { const [x, z] = spot((k / n * 2 - 1) * 249), h = land.low(x * 0.985, z * 0.985, 2); return h > roof ? NaN : h; });
  for (let k = 0; k <= n; k++) if (Number.isNaN(tops[k])) { let a = k, b = k; while (a > 0 && Number.isNaN(tops[a])) a--; while (b < n && Number.isNaN(tops[b])) b++; const u = tops[a], v = tops[b]; tops[k] = Number.isNaN(u) ? (Number.isNaN(v) ? 0 : v) : Number.isNaN(v) ? u : lerp(u, v, (k - a) / Math.max(b - a, 1)); }
  for (let k = 0; k <= n; k++) {
    const t = (k / n * 2 - 1) * 249, [x, z] = spot(t), top = Math.min(tops[k], Z.cap ?? 1e4) + lift, D = top + 74 + 14 * fbm(t * 0.02 + seed, 1, 2), ring = [];
    for (let q = 0; q <= rows; q++) {
      const f = q / rows, d = D * f ** 1.25, y = top + 0.3 - d, tilt = y + 5 * noise2(t * 0.012 + seed, 3), id = Math.floor(tilt / 5.2 + 0.5 * noise2(tilt * 0.2, 2 + seed)), bed = cell(id, 5 + i), joint = cell(Math.floor((t + 5 * noise2(y * 0.1, t * 0.03)) / (8 + 9 * cell(id, 9))), id), chip = cell(Math.floor(t / 4.1 + y * 0.2), Math.floor(tilt / 2.1));
      let o = q === 0 ? -1 : 0.4 + (bed - 0.45) * 4.4 + (joint - 0.5) * 5 + (chip - 0.5) * 1.7 + 4 * fbm(t * 0.03, y * 0.05 + seed, 3); o *= q ? smooth(0, 3, d) : 1; o -= D * 0.2 * f ** 2 * (0.6 + 0.8 * cell(Math.floor(t / 31), 3));
      const tone = (0.7 + 0.5 * cell(id, 1) + 0.22 * (chip - 0.5)) * (1 - 0.2 * f), c = hard.map((v, j) => lerp(dark[j], v, smooth(0.15, 0.75, bed)) * tone);
      ring.push(m.v(cx + x + out[0] * o, y, cz + z + out[1] * o, c, null, seed));
    }
    rings.push(ring);
  }
  const flip = side === 0 || side === 1 ? 1 : 0; // the same winding for every side: outward
  for (let k = 0; k < n; k++) { const a = rings[k], b = rings[k + 1]; for (let q = 0; q < rows; q++) if (flip) { m.tri(a[q], b[q], b[q + 1]); m.tri(a[q], b[q + 1], a[q + 1]); } else { m.tri(b[q], a[q], a[q + 1]); m.tri(b[q], a[q + 1], b[q + 1]); } }
}
/** chipped faces, softened toward the smooth normal */
function chipped(m) {
  const g = m.geometry({ normals: 'smooth' }).toNonIndexed(), p = g.attributes.position, q = g.attributes.normal, [A, B, C, F] = Array.from({ length: 4 }, () => new THREE.Vector3());
  for (let k = 0; k < p.count; k += 3) { A.fromBufferAttribute(p, k); B.fromBufferAttribute(p, k + 1).sub(A); C.fromBufferAttribute(p, k + 2).sub(A); F.copy(B).cross(C).normalize(); for (let j = 0; j < 3; j++) { A.fromBufferAttribute(q, k + j).lerp(F, 0.55).normalize(); q.setXYZ(k + j, A.x, A.y, A.z); } }
  return g;
}
const onTear = (a, off) => { const r = reach(a) + off; return [MIDDLE[0] + Math.sin(a * RAD) * r, MIDDLE[1] - Math.cos(a * RAD) * r]; };

/** pieces of the land, hanging where it was torn off: turf on top, rock under it */
function pieces(m, r) {
  const turf = hex(0x6f8a2c), rock = hex(0x8a7558);
  for (let n = 0; n < 190; n++) {
    const a = r.range(-46, 128), off = 3 + 34 * r(), big = r() < 0.2, s = big ? r.range(3.6, 8.5) : 0.4 + 2.2 * r() ** 2.2, [x, z] = onTear(a, off), y = (heightAt(...onTear(a, -4)) - 3) + off * r.range(-0.15, 0.62), at = m.x.length;
    m.stone(x, y - s * 0.7, z, s * r.range(1, 1.7), s * r.range(0.8, 1.3), s * r.range(0.9, 1.4), rock.map((v) => v * r.range(0.75, 1.15)), { seed: n * 1.7, detail: 2, sharp: 1 });
    // cut flat along the old ground, and green there
    const cut = y - s * 0.12; for (let q = at; q < m.x.length; q++) if (m.p[q * 3 + 1] > cut) { m.p[q * 3 + 1] = cut + (m.p[q * 3 + 1] - cut) * 0.12; const k = 0.8 + 0.4 * cell(q, n); for (let j = 0; j < 3; j++) m.c[q * 3 + j] = turf[j] * k; }
  }
}

/** slabs of the ground broken up along the edge: the raw side is toward the village, the turf slopes off behind */
function slabs(m, r) {
  const turf = hex(0x6f8a2c), soil = hex(0x6b4a2e), rock = hex(0x927b5c);
  for (let a = -44; a < 122; a += r.range(1.6, 4.2)) {
    const [x, z] = onTear(a, r.range(-7, 1)), y = heightAt(x, z), big = r() < 0.3, w = big ? r.range(4, 7.5) : r.range(1.6, 4), h = big ? r.range(3.2, 6.5) : r.range(0.8, 2.6), d = w * r.range(0.8, 1.3), yaw = -a * RAD + r.range(-0.35, 0.35), tip = r.range(0.22, 0.6), roll = r.range(-0.25, 0.25), n = 7, seed = a * 3.1, top = [], face = [], p = new THREE.Matrix4().makeTranslation(x, y - 0.4, z).multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tip, yaw, roll, 'YXZ')));
    m.push(p); // +z is toward the village; the front face is cut into beds, soil over rock
    const edge = (i) => [(i / n * 2 - 1) * w / 2, d / 2 + 0.5 * noise2(i * 0.9, seed) * w * 0.25], up = (i, k) => h + 0.12 * h * noise2(i * 0.7 + k, seed + 3);
    for (let k = 0; k <= 5; k++) { const row = []; for (let i = 0; i <= n; i++) { const [ex, ez] = edge(i), f = k / 5, c = (f > 0.72 ? soil : rock).map((v) => v * (0.7 + 0.5 * cell(i + k * 9, seed)) * (0.75 + 0.35 * f)); row.push(m.v(ex * (1 - 0.1 * (1 - f)), up(i, 0) * f - h * 0.35 * (1 - f), ez - 0.5 * (1 - f) * cell(k, seed) + 0.35 * (cell(i, k + seed) - 0.5), c, null, seed)); } face.push(row); }
    for (let k = 0; k < 5; k++) for (let i = 0; i < n; i++) m.quad(face[k][i], face[k][i + 1], face[k + 1][i + 1], face[k + 1][i]);
    for (let k = 0; k <= 4; k++) { const row = []; for (let i = 0; i <= n; i++) { const [ex, ez] = edge(i), f = k / 4; row.push(m.v(ex, up(i, 0) + 0.1 * noise2(i, k + seed), ez - d * f * (0.85 + 0.3 * cell(i, seed)), turf.map((v) => v * (0.75 + 0.4 * cell(i * 5 + k, seed))), null, seed)); } top.push(row); }
    for (let k = 0; k < 4; k++) for (let i = 0; i < n; i++) m.quad(top[k][i], top[k][i + 1], top[k + 1][i + 1], top[k + 1][i]);
    for (const [i, flip] of [[0, true], [n, false]]) { const [ex, ez] = edge(i), b = m.v(ex * 0.9, -h * 0.35, ez - d, rock, null, seed); for (let k = 0; k < 4; k++) flip ? m.tri(top[k][i], top[k + 1][i], b) : m.tri(top[k + 1][i], top[k][i], b); for (let k = 0; k < 5; k++) flip ? m.tri(face[k][i], face[k + 1][i], b) : m.tri(face[k + 1][i], face[k][i], b); }
    m.pop();
  }
}

/** the crack in the green: dark torn sides, and here and there light deep in it */
function crack(root) {
  const line = []; for (let i = 0; i < CRACK.length - 1; i++) for (let k = 0; k < 14; k++) { const t = k / 14, [a, b] = [CRACK[i], CRACK[i + 1]], x = lerp(a[0], b[0], t), z = lerp(a[1], b[1], t); line.push([x + 0.8 * noise2(i * 3 + t * 5, 1), z + 0.8 * noise2(i * 3 + t * 5, 9), lerp(a[2], b[2], t)]); }
  const strip = (f) => { const p = [], uv = [], ix = []; let s = 0; line.forEach(([x, z, w], i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; if (i) s += Math.hypot(x - line[i - 1][0], z - line[i - 1][1]); for (const e of [-1, 1]) { p.push(...f(x, z, w, nx, nz, e)); uv.push(s, e, w); } const k = i * 2; if (i) ix.push(k - 2, k - 1, k, k, k - 1, k + 1); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aPar', new THREE.Float32BufferAttribute(uv, 3)); g.setIndex(ix); return g; };
  const add = (g, over, frag, order) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, ...over,
    vertexShader: 'attribute vec3 aPar; varying vec3 vP,vW; void main(){ vP=aPar; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vP,vW; uniform float uHubTime;
      #include <common>
      #include <hub_pars>
      void main(){ if(uHubPass!=0) discard; ${frag} }` })); m.frustumCulled = false; m.renderOrder = order; m.name = 'crack'; root.add(m); };
  const on = (x, z) => heightAt(x, z) + 0.10;
  add(strip((x, z, w, nx, nz, e) => [x + nx * e * (w * 0.5 + 0.35), on(x + nx * e * w * 0.5, z + nz * e * w * 0.5), z + nz * e * (w * 0.5 + 0.35)]), { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -40 }, `
      float half_=vP.z*.5+.35, q=abs(vP.y)*half_, rag=(hubNoise(vec2(vP.x*1.7,vP.y*.6+3.))-.5)*.5+(hubNoise(vec2(vP.x*5.1,vP.y+8.))-.5)*.22, open=vP.z*.5-q+rag*min(vP.z,1.);
      float a=smoothstep(-.12,.02,open); if(a<=0.) discard; float wall=smoothstep(.0,.5*vP.z,open), deep=pow(wall,8.)*smoothstep(.45,.9,hubNoise(vec2(vP.x*.35,uHubTime*.4))); vec3 c=mix(vec3(.15,.092,.052),vec3(.012,.012,.014),smoothstep(0.,.35,wall))*(.6+hubNoise(vW.xz*6.))+vec3(.03,.20,.23)*deep; gl_FragColor=vec4(c*a,a);`, 3);
}

/** light out of the gap: sheets of it along the tear, one behind the other */
function light(root) {
  const p = [], par = [], ix = [], n = 240, low = -46, top = 46, rows = [5, 15, 27];
  for (const [w, off] of rows.entries()) for (let i = 0; i <= n; i++) { const a = -62 + 200 * i / n, [x, z] = onTear(a, off + 3 * noise2(a * 0.13, w * 9)), b = p.length / 3; for (const y of [low, top]) { p.push(x, y, z); par.push(a * 1.5, y, w); } if (i) ix.push(b - 2, b - 1, b, b, b - 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aPar', new THREE.Float32BufferAttribute(par, 3)); g.setIndex(ix);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: 'attribute vec3 aPar; varying vec3 vP,vW; void main(){ vP=aPar; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vP,vW; uniform float uHubTime;
      #include <common>
      #include <hub_pars>
      void main(){ if(uHubPass!=0){ discard; } float s=vP.x+vP.z*37., ray=hubNoise(vec2(s*.28,uHubTime*.35+vP.z*5.))*.65+hubNoise(vec2(s*.8,uHubTime*.6+vP.z))*.35, mist=hubFbm(vec2(s*.12,vP.y*.06-uHubTime*.25));
        float high=-4.+44.*ray*ray*ray+12.*mist, up=smoothstep(high,-24.,vP.y); float b=up*(.42+1.1*ray*ray)*(.5+.9*mist);
        gl_FragColor=vec4((vec3(.10,.80,.86)+vec3(.55,.75,.7)*up*up)*b,clamp(b*.5,0.,.7)); }` }));
  m.frustumCulled = false; m.renderOrder = 7; m.name = 'tear-light'; root.add(m);
}

export default {
  async build(root, ctx) {
    const o = ctx.options, live = [], finish = finisher(ctx.look), m = new Mesher(), r = ctx.rng('broken');
    tear();
    root.parent?.traverse((g) => { if (g.name === 'mist') whole(g); });
    for (const { zone, at, lift } of LANDS) {
      const i = ZONES.findIndex((Z) => Z.zone === zone), Z = ZONES[i], real = [...Z.centre], land = await ground(zone), shift = new THREE.Matrix4().makeTranslation(at[0] - real[0], lift, at[1] - real[1]), back = shift.clone().invert();
      Z.centre = at; if (Z.stand !== undefined) Z.stand += lift; if (Z.black) Z.black += lift; if (Z.leaf) Z.leaf = [...Z.leaf.slice(0, 3), Z.leaf[3] + lift];
      if (o.relief) { await relief(root, Z, land, finish); const s = root.children.at(-1); s.position.y = lift; }
      else {
        const fly = await pane(root, ctx, Z, finish, o.take, land), v = root.children.at(-1).material.uniforms;
        live.push((f) => { fly(f); if (ctx.sample) return; v.uFlownWorld.value.premultiply(shift); v.uFlownVP.value.multiply(back); });
      }
      for (const side of zone === 'brasscap' ? [0, 3] : [1, 2]) cliff(m, i, side, land, lift);
    }
    const rock = surface(ctx, 'stone', { rough: 0.94 }), a = new THREE.Mesh(chipped(m), rock); a.name = 'broken-cliffs'; a.frustumCulled = false; root.add(a);
    const b = new Mesher(); pieces(b, r); slabs(b, r); const loose = new THREE.Mesh(chipped(b), rock); loose.name = 'broken-pieces'; loose.frustumCulled = false; loose.castShadow = false; root.add(loose);
    light(root); crack(root); whole(root);
    o.live = live; return {};
  },
  update(f, ctx) { for (const u of ctx.options.live) u(f); },
};
