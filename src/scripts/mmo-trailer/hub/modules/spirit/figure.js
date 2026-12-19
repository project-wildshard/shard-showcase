// One person of light: skin, cloth, eyes, brows and hair on MT6's bones, drawn
// back to front so that a hand can be seen through, and a face behind it.
import * as THREE from 'three';
import { Body, openPack, Q, turn, V } from '../people/body.js';
import { comb, gear } from './gear.js';
import { bodyMaterials, browMaterial, DEPTH_ONLY, eyeMaterial, hairMaterial, numbers } from './look.js';

export { Q, turn, V };
const ARM = /^(upperarm|lowerarm|hand|thumb|index|middle|ring|pinky)_/;
const Y = V(0, 1, 0), clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/** spirit.py writes steps between neighbours, byte by byte; this puts the numbers back */
function steps(raw) {
  const head = new DataView(raw).getUint32(0, true), { meta, at } = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 4, head)));
  for (const [key, n] of Object.entries(meta.steps)) {
    const r = at[key], size = +r.t[1], T = { 1: Uint8Array, 2: Uint16Array, 4: Uint32Array }[size], a = new T(raw, 4 + head + r.off, r.n), b = new Uint8Array(raw, 4 + head + r.off, r.n * size).slice(), m = r.n / n;
    for (let c = 0; c < n; c++) { let v = 0; for (let i = 0; i < m; i++) { const j = c * m + i; let d = 0; for (let k = 0; k < size; k++) d += b[j + k * r.n] * 2 ** (8 * k); v += d; a[i * n + c] = v; v = a[i * n + c]; } }
  }
  return raw;
}

let file;
export const load = () => (file ??= (async () => {
  const res = await fetch(new URL('./spirit.bin', import.meta.url).href), pack = openPack(steps(await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()));
  const brow = await new THREE.TextureLoader().loadAsync(new URL('./spirit-brow.webp', import.meta.url).href); brow.anisotropy = 8;
  return { pack, brow, shapes: {} };
})());

/** a body that can also be of any size, kneel, and bend its knees where it likes */
export class Frame extends Body {
  /** then: (pose) => pose, to add to what walk() or run() ask for */
  pose(o) { o = { back: Q(), neck: Q(), head: Q(), ...o }; super.pose(this.then?.(o) ?? o); }
  push(at, yaw, size = 1) {
    const world = this.world = new THREE.Matrix4().compose(at, yaw.isQuaternion ? yaw : turn(Y, yaw), V(size, size, size)), m = new THREE.Matrix4(), o = V(), one = V(1, 1, 1), out = this.skeleton.boneMatrices;
    this.bones.forEach((b, i) => { o.copy(this.h(b)).negate().applyQuaternion(this.r[b]).add(this.p[b]); m.compose(o, this.r[b], one).premultiply(world).toArray(out, i * 16); });
    this.skeleton.boneTexture.needsUpdate = true;
  }
}

function shape({ pack, shapes }, name) {
  if (shapes[name]) return shapes[name];
  const { bones, people } = pack.meta, { joints } = people[name], arm = bones.map((b) => ARM.test(b)), A = (a, n, norm) => new THREE.BufferAttribute(a, n, norm);
  const turnArm = {}; for (const s of 'lr') { const a = V(...joints['upperarm_' + s][0]), b = V(...joints['hand_' + s][0]); turnArm[s] = [a, Q().setFromUnitVectors(b.clone().sub(a).normalize(), V(0, -1, 0))]; }
  const part = (key, along = 0) => { // along: how far down the arm, in metres, the cut lies (the skin's is inside the sleeve)
    const p = pack.get(key + 'p'), n = pack.get(key + 'n'), ix = pack.get(key + 'ix'), w = pack.get(key + 'w'), f = pack.get(key + 'f'), count = p.length / 3, lane = new Float32Array(p.length), limb = new Float32Array(count), soft = new Float32Array(count), v = V(), u = V();
    for (let i = 0; i < count; i++) {
      for (let k = 0; k < 4; k++) if (arm[ix[i * 4 + k]]) limb[i] += w[i * 4 + k] / 255; soft[i] = limb[i];
      v.fromArray(p, i * 3); const [a, q] = turnArm[v.x > 0 ? 'l' : 'r']; u.copy(v).sub(a).applyQuaternion(q).add(a); if (along && a.y - u.y < along) limb[i] = Math.min(limb[i], 0.0001); v.lerp(u, soft[i]).toArray(lane, i * 3);
    }
    const attrs = { position: A(p, 3), normal: A(n, 3), aux: A(pack.get(key + 'x'), 4, true), lane: A(lane, 3), skinIndex: A(ix, 4), skinWeight: A(w, 4, true) }, cut = [[], []];
    for (let i = 0; i < f.length; i += 3) cut[limb[f[i]] + limb[f[i + 1]] + limb[f[i + 2]] > 1.5 ? 1 : 0].push(f[i], f[i + 1], f[i + 2]);
    const geo = (index) => { const g = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(attrs)) g.setAttribute(k, a); g.setIndex(A(index instanceof Uint32Array ? index : new Uint32Array(index), 1)); return g; };
    return { p, n, ix, w, limb, trunk: geo(cut[0]), arms: geo(cut[1]), all: geo(f), attrs };
  };
  const skin = part(name + '.', 0.14 * people[name].tall / 1.7), cloth = part(name + '.cloth.');
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', A(pack.get(name + '.brow.p'), 3)); bg.setAttribute('uv', A(pack.get(name + '.brow.uv'), 2)); bg.setIndex(A(pack.get(name + '.brow.f'), 1));
  const hairs = (style) => {
  let hp = pack.get(name + '.hair.p'), ht = pack.get(name + '.hair.t'), hs = pack.get(name + '.hair.s'); const segs = people[name].segs; if (style) [hp, ht] = comb(hp, hs, segs, people[name], style); const hg = new THREE.BufferGeometry(), N = hs.length, pos = new Float32Array(N * segs * 6), tan = new Float32Array(N * segs * 6), at = new Float32Array(N * segs * 6), idx = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < segs; j++) for (let s = 0; s < 2; s++) {
    const k = (i * segs + j) * 2 + s, o = (i * segs + j) * 3; for (let c = 0; c < 3; c++) { pos[k * 3 + c] = hp[o + c]; tan[k * 3 + c] = ht[o + c]; }
    at.set([s ? 1 : -1, j / (segs - 1), hs[i] / 255], k * 3); if (j < segs - 1 && !s) idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
  }
  hg.setAttribute('position', A(pos, 3)); hg.setAttribute('tan_', A(tan, 3)); hg.setAttribute('at_', A(at, 3)); hg.setIndex(idx); return hg;
  }, worn = {}, hair = (style = '') => (worn[style] ??= hairs(style));
  const morph = (key) => Object.fromEntries(pack.meta.morphs.map((m) => [m, pack.get(`${name}.${key}.${m}`)])); // only 'you' has them
  return (shapes[name] = { skin, cloth, brow: bg, hair, face: { at: pack.get(name + '.mi'), p: morph('m'), n: morph('mn') }, browMorph: morph('brow.m') });
}

export class Figure {
  /** o: name (who, in spirit.bin), size, own (its own copy of the face, so it can make one), strands: width of a hair */
  constructor(set, root, { name = 'you', size = 1, own = false, hair = 0.0011, shade = 0.3, cloth = true, style, tint, wears = [], hero = [] } = {}) {
    const info = set.pack.meta.people[name], s = shape(set, name); this.info = info; this.size = size; this.shade = shade; this.shape = s; this.name = name;
    this.body = new Frame(set.pack.meta.bones, info.joints); this.U = numbers(); if (tint) this.U.uTint.value.set(...tint); this.U.uTall.value = info.tall * size; { const { l, r } = info.eyes; this.U.uMouth.value.set(0, (l.at[1] + r.at[1]) / 2 - 1.06 * (l.at[0] - r.at[0]), l.at[2] + 0.2 * (l.at[0] - r.at[0])); } this.parts = [];
    const add = (mesh, order) => { mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.userData.order = order; this.parts.push(mesh); root.add(mesh); return mesh; };
    const worn = (g, m, order) => add(Object.assign(this.body.wear(g, m), { castShadow: false }), order);
    let skin = s.skin;
    if (own) { // a face that moves has its own points
      const copy = (g) => { const c = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(g.attributes)) c.setAttribute(k, k === 'position' ? P : k === 'normal' ? N : a); c.setIndex(g.index); return c; };
      const P = s.skin.attrs.position.clone(), N = s.skin.attrs.normal.clone(); skin = { ...s.skin, trunk: copy(s.skin.trunk), arms: copy(s.skin.arms), all: copy(s.skin.all) }; this.mine = { P, N, p0: s.skin.p.slice(), n0: s.skin.n.slice(), brow: s.brow.clone(), b0: s.brow.attributes.position.array.slice() };
    }
    const M = bodyMaterials(this.U), C = bodyMaterials(this.U, { cloth: true });
    worn(skin.trunk, M.depth, 0); worn(skin.trunk, M.light, 1);
    const ball = new THREE.SphereGeometry(1, 40, 28), em = eyeMaterial(this.U); this.eyes = Object.fromEntries(['l', 'r'].map((k) => [k, add(new THREE.Mesh(ball, em), 2)]));
    this.brow = add(new THREE.Mesh(this.mine?.brow ?? s.brow, browMaterial(this.U, set.brow)), 3);
    if (cloth) { worn(s.cloth.trunk, C.depth, 4); worn(s.cloth.trunk, C.light, 5); }
    if (wears.length) { const W = bodyMaterials(this.U, { cloth: true, swing: 1 }); for (const k of wears) { const g = gear(k, name, this.body, info); worn(g, W.depth, 5.3); worn(g, W.light, 5.6); } }
    this.hero = []; if (hero.length) { const W = bodyMaterials(this.U, { cloth: true, swing: 1 }); for (const k of hero) { const g = gear(k, name, this.body, info); this.hero.push(worn(g, W.depth, 5.3), worn(g, W.light, 5.6)); } } // what they will wear where they are going
    add(new THREE.Mesh(s.hair(style), hairMaterial(this.U, { width: hair })), 6);
    worn(skin.arms, M.depth, 7); worn(skin.arms, M.light, 8); if (cloth) { worn(s.cloth.arms, C.depth, 9); worn(s.cloth.arms, C.light, 10); }
    this.casts = [worn(skin.all, M.cast, 0), cloth && worn(s.cloth.all, C.cast, 0)].filter(Boolean); for (const m of this.casts) { m.layers.disable(0); this.parts.splice(this.parts.indexOf(m), 1); }
    for (const m of this.parts) m.userData.maskSolid = !m.material.colorWrite || undefined;
    this.rank(0);
  }
  /** who is drawn first: far ones before near ones */
  rank(i) { for (const m of this.parts) m.renderOrder = 100 + i * 12 + m.userData.order; }
  /** the sun comes part of the way through: some of a picture's sub-frames have a shadow, and some do not */
  cast(i) { const on = (i * 0.61803 + 0.21) % 1 < this.shade; for (const m of this.casts) { m.castShadow = on; if (i > 0) for (const l of [1, 2]) on ? m.layers.enable(l) : m.layers.disable(l); } }
  /** on a layer of its own nothing else can be dark, so the shadow is drawn: the body laid flat on the ground, away from the sun */
  shadeOn(root, at, up, sun, dark = 0.34) {
    const flat = new THREE.Matrix4(), n = up, d = sun.clone().negate(), k = n.dot(d), e = flat.elements, c = n.dot(at); // p - d * (n.p - c) / k
    for (let i = 0; i < 3; i++) { const di = d.getComponent(i); for (let j = 0; j < 3; j++) e[j * 4 + i] = (i === j ? 1 : 0) - di * n.getComponent(j) / k; e[12 + i] = di * c / k + n.getComponent(i) * 0.012; }
    if (!this.dark) {
      const m = new THREE.ShaderMaterial({ uniforms: { uFlat: { value: flat }, uDark: { value: dark } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
        vertexShader: `#include <common>
          #include <skinning_pars_vertex>
          uniform mat4 uFlat; void main(){ vec3 transformed=position,objectNormal=normal;
          #include <skinbase_vertex>
          #include <skinning_vertex>
          gl_Position=projectionMatrix*viewMatrix*(uFlat*vec4(transformed,1.)); }`, fragmentShader: 'uniform float uDark; void main(){ gl_FragColor=vec4(0.,0.,0.,uDark); }' });
      this.dark = [this.shape.skin.all, this.shape.cloth.all].map((g) => { const o = this.body.wear(g, m); o.frustumCulled = false; o.castShadow = false; o.renderOrder = 95; root.add(o); return o; });
    }
    this.dark[0].material.uniforms.uFlat.value.copy(flat);
  }
  show(on, hero = false) { for (const m of this.parts) m.visible = on; for (const m of this.hero) m.visible = on && hero; for (const m of this.casts) m.visible = on; }

  /** after body.push(): t seconds, look (a place in the world for the eyes), face { blink, smile... } */
  settle({ t, look, face, form = 9, gone = 0, gain = 1, lag, pulse = 0 }) {
    const { U, body, info } = this; U.uT.value = t; U.uForm.value = form; U.uGone.value = gone; U.uGain.value = gain; U.uPulse.value = pulse; if (lag) U.uLag.value.copy(lag);
    U.uHeart.value.copy(this.heart()); U.uFace.value.copy(this.face()); const H = body.matrix('head'); U.uHeadM.value.copy(H); const back = H.clone().invert();
    for (const k of 'lr') {
      const { at, r } = info.eyes[k], a = V(...at), m = this.eyes[k].matrix; let yaw = 0, nod = 0;
      if (look) { const d = look.clone().applyMatrix4(back).sub(a); yaw = clamp(Math.atan2(d.x, d.z), -0.55, 0.55); nod = clamp(Math.atan2(d.y, Math.hypot(d.x, d.z)), -0.42, 0.35); }
      m.compose(a, Q().setFromEuler(new THREE.Euler(-nod, yaw, 0, 'YXZ')), V(r, r, r)).premultiply(H);
    }
    this.brow.matrix.identity(); if (face && this.mine) this.make(face);
  }
  heart() { return V(...this.info.heart).applyMatrix4(this.body.matrix('spine_03')); }
  /** the middle of the face, a little under the skin */
  face() { const { l, r } = this.info.eyes; return V(0, (l.at[1] + r.at[1]) / 2 - l.r * 1.6, l.at[2] - l.r).applyMatrix4(this.body.matrix('head')); }
  make(face) {
    const key = JSON.stringify(face); if (key === this.made) return; this.made = key;
    const { P, N, p0, n0, brow, b0 } = this.mine, { at, p, n } = this.shape.face, on = Object.entries(face).filter(([, k]) => Math.abs(k) > 1e-4), B = brow.attributes.position;
    for (let i = 0; i < at.length; i++) { const o = at[i] * 3; for (let c = 0; c < 3; c++) { let a = p0[o + c], b = n0[o + c]; for (const [m, k] of on) { a += p[m][i * 3 + c] * k; b += n[m][i * 3 + c] * k; } P.array[o + c] = a; N.array[o + c] = b; } }
    for (let i = 0; i < b0.length; i++) { let a = b0[i]; for (const [m, k] of on) a += this.shape.browMorph[m][i] * k; B.array[i] = a; }
    P.needsUpdate = N.needsUpdate = B.needsUpdate = true;
  }
}
