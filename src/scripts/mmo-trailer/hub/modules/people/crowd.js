// Many people, far off: coarse bodies (about 1,500 points), a few poses shared by
// all, drawn as instances. Use it from 15 m out; nearer, use the villagers.
//   crowd: { count: 60, at: [0, 0], radius: 12, face: [0, 10], seed: 'ring' }   a gathering, looking one way
//   crowd: { count: 20, from: [-30, 0], to: [30, 2], width: 3 }                 people on a road, both ways
//   crowd: { spots: [[x, z, yaw], ...] }                                        or place each
// Several at once: an array of these. keep: (x, z) => false leaves a place empty.
import * as THREE from 'three';
import { Body, unpack, V, walk } from './body.js';
import { homespun, stand } from './villagers.js';
import { drift } from './score.js';

const PHASES = 4, SPEED = 1.15, STEP = 0.64;

// everyone's clothes faded or dyed their own way
const dye = (r) => { const k = r.range(0.6, 1.25); return new THREE.Color(k * r.range(0.82, 1.2), k * r.range(0.94, 1.08), k * r.range(0.72, 1.12)); };

export async function buildCrowd(root, ctx, lists) {
  const pack = await unpack(new URL('./villagers.bin', import.meta.url).href), who = Object.keys(pack.meta.people).filter((k) => k !== 'child'), mat = homespun(ctx, '-crowd'), variants = new Map();
  const variant = (name, act, phase) => {
    const key = `${name} ${act} ${phase}`; if (variants.has(key)) return variants.get(key);
    const p = pack.get(`far.${name}.p`), n = pack.get(`far.${name}.n`), g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p.length), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(p.length), 3)); g.setAttribute('paint', new THREE.BufferAttribute(pack.get(`far.${name}.c`), 4, true)); g.setIndex(new THREE.BufferAttribute(pack.get(`far.${name}.f`), 1));
    const v = { name, act, phase, p, n, ix: pack.get(`far.${name}.ix`), w: pack.get(`far.${name}.w`), g, body: new Body(pack.meta.bones, pack.meta.people[name].joints), seed: variants.size * 1.31 + 0.7, who: [] };
    variants.set(key, v); return v;
  };
  [lists].flat().forEach((o, k) => {
    const r = ctx.rng('crowd' + (o.seed ?? k)), put = (x, z, yaw, act = 'stand') => variant(r.pick(who), act, Math.floor(r() * PHASES)).who.push({ x, z, yaw, size: r.range(0.94, 1.05), dye: dye(r) }), ok = o.keep ?? (() => true);
    for (const [x, z, yaw = r() * 360] of o.spots ?? []) put(x, z, yaw);
    if (o.from) for (let i = 0; i < o.count; i++) { const t = r(), back = r() < 0.5, dx = o.to[0] - o.from[0], dz = o.to[1] - o.from[1], L = Math.hypot(dx, dz), s = (r() - 0.5) * (o.width ?? 2); put(o.from[0] + dx * t - dz / L * s, o.from[1] + dz * t + dx / L * s, Math.atan2(dx, dz) * 180 / Math.PI + (back ? 180 : 0), 'walk'); }
    else if (o.count) { // nobody stands in anybody
      const set = []; for (let tries = 0; set.length < o.count && tries < o.count * 60; tries++) { const a = r() * 6.283, d = Math.sqrt(r()) * o.radius, x = o.at[0] + Math.cos(a) * d, z = o.at[1] + Math.sin(a) * d; if (!ok(x, z) || set.some(([u, w]) => Math.hypot(u - x, w - z) < 0.62)) continue; set.push([x, z]); put(x, z, o.face ? Math.atan2(o.face[0] - x, o.face[1] - z) * 180 / Math.PI + r.range(-18, 18) : r() * 360); }
    }
  });
  const all = [...variants.values()], M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = V(0, 1, 0);
  for (const v of all) { v.mesh = new THREE.InstancedMesh(v.g, mat, v.who.length); v.mesh.castShadow = true; v.mesh.frustumCulled = false; v.mesh.name = 'crowd'; root.add(v.mesh); v.who.forEach((o, i) => v.mesh.setColorAt(i, o.dye)); }
  ctx.log(`crowd: ${all.reduce((a, v) => a + v.who.length, 0)} people in ${all.length} poses`);
  return {
    update(f) {
      const t = (ctx.start + f) / 30;
      for (const v of all) {
        const { body, p, n, ix, w } = v; let gone = 0;
        if (v.act === 'walk') { gone = SPEED * t; walk(body, { from: [0, -gone], dir: [0, 1], speed: SPEED, step: STEP, phase: v.phase / PHASES }, t); }
        else { stand(body, f, v.seed, { look: [10 * drift(f, v.seed, 2), 2 + 4 * drift(f, v.seed + 3, 2)], weight: 0.5 * Math.sin(v.seed * 9) }); body.push(V(), 0); }
        const B = body.skeleton.boneMatrices, P = v.g.attributes.position.array, N = v.g.attributes.normal.array;
        for (let i = 0; i < p.length / 3; i++) {
          const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], a = n[i * 3], b = n[i * 3 + 1], c = n[i * 3 + 2]; let X = 0, Y_ = 0, Z = 0, A = 0, C = 0, D = 0;
          for (let k = 0; k < 4; k++) { const s = w[i * 4 + k] / 255; if (!s) continue; const o = ix[i * 4 + k] * 16; X += s * (B[o] * x + B[o + 4] * y + B[o + 8] * z + B[o + 12]); Y_ += s * (B[o + 1] * x + B[o + 5] * y + B[o + 9] * z + B[o + 13]); Z += s * (B[o + 2] * x + B[o + 6] * y + B[o + 10] * z + B[o + 14]); A += s * (B[o] * a + B[o + 4] * b + B[o + 8] * c); C += s * (B[o + 1] * a + B[o + 5] * b + B[o + 9] * c); D += s * (B[o + 2] * a + B[o + 6] * b + B[o + 10] * c); }
          P[i * 3] = X; P[i * 3 + 1] = Y_; P[i * 3 + 2] = Z; N[i * 3] = A; N[i * 3 + 1] = C; N[i * 3 + 2] = D;
        }
        v.g.attributes.position.needsUpdate = v.g.attributes.normal.needsUpdate = true;
        const along = v.act === 'walk' ? SPEED * f / 30 : 0;
        v.who.forEach((o, i) => { const a = o.yaw * Math.PI / 180, x = o.x + Math.sin(a) * along * o.size, z = o.z + Math.cos(a) * along * o.size; v.mesh.setMatrixAt(i, M.compose(V(x, ctx.heightAt(x, z), z), q.setFromAxisAngle(Y, a), V(o.size, o.size, o.size))); });
        v.mesh.instanceMatrix.needsUpdate = true;
      }
    },
  };
}
