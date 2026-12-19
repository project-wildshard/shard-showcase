// The elder at the stone table: made in make/elder.py, dressed in make/cloth.py,
// moved by score.js.
import * as THREE from 'three';
import { Body, turn, unpack, V } from './body.js';
import { elder as play, SEAT } from './score.js';
import { sheet, woven } from './cloth.js';
import { eyeball, hairs, skin } from './skin.js';
import { homespun } from './villagers.js';

const file = (name) => new URL(`./${name}`, import.meta.url).href;
export async function picture(ctx, name, color = false) {
  const t = await new THREE.TextureLoader().loadAsync(file(name));
  t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}
const attr = (a, n) => new THREE.BufferAttribute(a instanceof Float64Array ? new Float32Array(a) : a, n);

export function shape(pack, name) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', attr(pack.get(name + '.p'), 3)); g.setAttribute('normal', attr(pack.get(name + '.n'), 3)); g.setAttribute('uv', attr(pack.get(name + '.uv'), 2));
  g.setAttribute('skinIndex', attr(pack.get(name + '.ix'), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(pack.get(name + '.w'), 4, true)); g.setIndex(attr(pack.get(name + '.f'), 1));
  return g;
}

export async function buildElder(root, ctx) {
  const pack = await unpack(file('elder.bin')), { meta } = pack, body = new Body(meta.bones, meta.joints);
  const [fc, fn, fr, hc, hn, ec] = await Promise.all([picture(ctx, 'elder-face.webp', true), picture(ctx, 'elder-face-n.webp'), picture(ctx, 'elder-face-r.webp'), picture(ctx, 'elder-hand.webp', true), picture(ctx, 'elder-hand-n.webp'), picture(ctx, 'elder-eye.webp', true)]);
  const head = shape(pack, 'face'); head.morphTargetsRelative = true; head.morphAttributes.position = []; head.morphAttributes.normal = [];
  for (const m of meta.morphs) {
    head.morphAttributes.position.push(attr(Float32Array.from(pack.get('m.' + m), (x) => x * 2e-6), 3)); head.morphAttributes.normal.push(attr(Float32Array.from(pack.get('mn.' + m), (x) => x * 2), 3));
  }
  const face = body.wear(head, skin(ctx, { color: fc, normal: fn, rough: fr })); face.morphTargetInfluences = meta.morphs.map(() => 0);
  const hands = body.wear(shape(pack, 'hands'), skin(ctx, { color: hc, normal: hn }, { shine: 0.6 }));
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', attr(pack.get('hair.p'), 3)); hg.setAttribute('along', attr(pack.get('hair.d'), 3)); hg.setAttribute('normal', hg.attributes.along); hg.setAttribute('shade', new THREE.BufferAttribute(pack.get('hair.c'), 1, true)); hg.setIndex(attr(pack.get('hair.f'), 1));
  const hair = new THREE.Mesh(hg, hairs(ctx)); hair.frustumCulled = false; hair.matrixAutoUpdate = false; hair.castShadow = true;
  const balls = {};
  for (const s of 'lr') {
    const { at, r } = meta.eyes[s], g = new THREE.SphereGeometry(r, 72, 48).rotateX(Math.PI / 2), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const z = p.getZ(i) / r, k = 1 + 0.045 * Math.max(0, (z - 0.885) / 0.115) ** 0.8; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } // the dome over the iris
    g.computeVertexNormals();
    const ball = new THREE.Mesh(g, eyeball(ctx, ec, r)); ball.matrixAutoUpdate = false; ball.frustumCulled = false; balls[s] = { ball, at: V(...at).add(V(0, -0.0011, 0)) }; // old lids hang low
  }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', attr(pack.get('robe.p'), 3)); rg.setAttribute('normal', attr(pack.get('robe.n'), 3)); rg.setAttribute('paint', new THREE.BufferAttribute(pack.get('robe.c'), 4, true)); rg.setAttribute('skinIndex', attr(pack.get('robe.ix'), 4)); rg.setAttribute('skinWeight', new THREE.BufferAttribute(pack.get('robe.w'), 4, true)); rg.setIndex(attr(pack.get('robe.f'), 1));
  const robe = body.wear(rg, homespun(ctx));
  const cut = await unpack(file('elder-cloth.bin')), wool = woven(ctx, { color: 0x6f6354, thread: 0.0017, band: true, fuzz: 0.4 }), shirt = woven(ctx, { color: 0x8d7a5e, thread: 0.0011, fuzz: 0.2, trans: 0.1 }), linen = woven(ctx, { color: 0xc9bb9e, thread: 0.0012, fuzz: 0.25, trans: 0.22, slub: 0.8 });
  const sheets = [['cape', wool, { thick: 0.0032 }], ['scarf', linen, { thick: 0.0018 }], ['sleeve_l', shirt, { thick: 0.0022, hem: 2.4 }], ['sleeve_r', shirt, { thick: 0.0022, hem: 2.4 }]].map(([n, m, o]) => { const s = sheet(cut, n, o), mesh = new THREE.Mesh(s.geometry, m); mesh.castShadow = true; mesh.frustumCulled = false; return { ...s, mesh }; });
  const ground = ctx.heightAt(...SEAT), at = V(SEAT[0], ground, SEAT[1]);
  for (const s of sheets) s.mesh.position.copy(at);
  const all = [face, hands, robe, hair, balls.l.ball, balls.r.ball, ...sheets.map((s) => s.mesh)]; for (const m of all) { m.name = 'elder'; root.add(m); }
  return {
    body, at,
    update(f) {
      const { gaze, face: look } = play(body, f); body.push(at, 0); for (const s of sheets) s.set(f);
      meta.morphs.forEach((m, i) => { face.morphTargetInfluences[i] = look[m] ?? 0; });
      const H = body.matrix('head'), up = V(0, 1, 0).transformDirection(H), target = gaze.clone().add(at); hair.matrix.copy(H);
      for (const { ball, at: e } of Object.values(balls)) {
        const p = e.clone().applyMatrix4(H), m = new THREE.Matrix4().lookAt(target, p, up); m.setPosition(p); ball.matrix.copy(m);
      }
    },
  };
}
void turn;
