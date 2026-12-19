// The villagers: what each does, all worked out from the frame. Feet that stand
// are planted; everything above them breathes, shifts its weight and looks about.
import * as THREE from 'three';
import { Mesher, hex, surface, tint } from '../../core/mesh.js';
import { Body, Q, turn, unpack, V, walk, ypr } from './body.js';
import { drift, keyed } from './score.js';

const WOOD = hex(0x6d543b), STRAW = hex(0xb8944f), IRON = hex(0x3a3a3c), Y = V(0, 1, 0);

/** one material for all of them: colour on the points, the kind of stuff in its alpha */
export function homespun(ctx, key = '') {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.9, side: THREE.DoubleSide }); Object.assign(m.defines, { HUB_WRAP: '0.22' });
  ctx.patch(m, 'homespun' + key, (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 paint; varying vec4 vPaint; varying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPaint=paint; vAt=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vPaint; varying vec3 vAt;\nvec3 hubLin(vec3 c){ return pow(c,vec3(2.2)); }')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float kind=floor(vPaint.a*8.+.5); vec3 c=hubLin(vPaint.rgb); float big=hubFbm3(vAt*5.),mid=hubNoise3(vAt*37.),fin=hubNoise3(vAt*vec3(420.,150.,420.)); float see=1.-smoothstep(.3,1.2,length(fwidth(vAt))*420.);
        if(kind<.5) c*=.94+.12*mid; else if(kind<1.5) c*=(.62+.55*big+.22*(mid-.5))*(1.+.3*(fin-.5)*see); else if(kind<2.5) c*=.6+.8*hubNoise3(vAt*vec3(230.,40.,230.)); else if(kind<3.5) c*=.7+.6*mid; else c*=.55+.5*hubNoise3(vAt*vec3(60.,400.,60.))+.3*mid;
        #ifdef USE_COLOR
        if(kind>.5&&kind<1.5) c*=vColor.rgb;
        #endif
        diffuseColor.rgb=c;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vPaint.a*8.<.5?.55:vPaint.a*8.>2.5&&vPaint.a*8.<3.5?.6:.92;');
  });
  return m;
}

export async function loadVillagers() {
  const pack = await unpack(new URL('./villagers.bin', import.meta.url).href), shapes = {};
  return { names: Object.keys(pack.meta.people), make(name, material) {
    const { joints } = pack.meta.people[name], body = new Body(pack.meta.bones, joints);
    if (!shapes[name]) { const g = shapes[name] = new THREE.BufferGeometry(), A = (a, n, norm) => new THREE.BufferAttribute(a, n, norm); g.setAttribute('position', A(pack.get(name + '.p'), 3)); g.setAttribute('normal', A(pack.get(name + '.n'), 3)); g.setAttribute('paint', A(pack.get(name + '.c'), 4, true)); g.setAttribute('skinIndex', A(pack.get(name + '.ix'), 4)); g.setAttribute('skinWeight', A(pack.get(name + '.w'), 4, true)); g.setIndex(A(pack.get(name + '.f'), 1)); }
    body.mesh = body.wear(shapes[name], material); return body;
  } };
}

const DEG = 180 / Math.PI;
/** a body on its own two feet. o: lean, twist, tip (chest), look [turn, nod], apart, bend (knees), arms, step */
export function stand(body, f, seed, o = {}) {
  const b = Math.sin(f / 30 * 6.283 / 3.7 + seed * 2.3), w = 0.5 * drift(f, seed, 1.4) + (o.weight ?? 0), k = body.leg.l[0] + body.leg.l[1], hip = body.h('pelvis'), apart = o.apart ?? 0.1, ankle = body.h('foot_l').y, size = k / 0.83;
  const pel = V(w * 0.035 * size, hip.y - 0.012 - (o.bend ?? 0) * k - Math.abs(w) * 0.008, (o.back ?? 0) * size - 0.01), lean = o.lean ?? 2;
  const feet = { l: { at: V(apart * size + (o.step?.[0] ?? 0), ankle, o.stride ?? 0.02), pitch: 0, yaw: 12 }, r: { at: V(-apart * size, ankle, -(o.stride ?? 0.02) - 0.02), pitch: 0, yaw: -14 } };
  const chest = ypr((o.twist ?? 0) + 1.5 * drift(f, seed + 4), lean + 0.7 * b, (o.tip ?? 0) - w * 1.6), look = o.look ?? [8 * drift(f, seed + 6, 2), 4 + 3 * drift(f, seed + 7, 2)];
  const hang = (s) => ({ ahead: 3 + 2.5 * drift(f, seed + (s === 'l' ? 8 : 9)), out: 8, bend: 16 + 3 * drift(f, seed + 10) });
  body.pose({ pelvis: { p: pel, q: ypr((o.twist ?? 0) * 0.35, 1 + lean * 0.35, w * 2.6) }, feet, back: Q(), chest, neck: ypr(look[0] * 0.45, look[1] * 0.4 + lean * 0.35, 0), head: ypr(look[0], look[1], o.tilt ?? 2 * drift(f, seed + 12)), arms: { l: o.arms?.l ?? hang('l'), r: o.arms?.r ?? hang('r') } });
  return b;
}
export function sit(body, f, seed, o = {}) {
  const b = Math.sin(f / 30 * 6.283 / 3.9 + seed), lean = (o.lean ?? 14) + 0.8 * b, look = o.look ?? [6 * drift(f, seed, 2), 24 + 4 * drift(f, seed + 1, 2)], a = body.h('foot_l').y;
  body.pose({ pelvis: { p: V(0.006 * drift(f, seed), (o.height ?? 0.44) + 0.1, 0), q: ypr(0, -8) }, feet: { l: { at: V(0.14, a, 0.42), pitch: 0, yaw: 10 }, r: { at: V(-0.15, a, 0.36), pitch: 0, yaw: -14 } }, back: Q(), chest: ypr(o.twist ?? 0, lean, drift(f, seed + 3)), neck: ypr(look[0] * 0.4, look[1] * 0.5 + lean * 0.4), head: ypr(look[0], look[1]), arms: o.arms });
}

/** a run: each foot lands under the hips, stays there, and is flung up behind. speed m/s, step m */
export function run(body, w, t) {
  const dir = V(w.dir[0], 0, w.dir[1]).normalize(), yaw = Math.atan2(dir.x, dir.z) * DEG, stride = w.step * 2, dist = w.speed * t + (w.phase ?? 0) * stride, k = body.leg.l[0] + body.leg.l[1], duty = 0.34, feet = {}, a0 = body.h('foot_l').y;
  for (const s of 'lr') {
    const off = s === 'l' ? 0 : 0.5, c = dist / stride - off, n = Math.floor(c), u = c - n, side = s === 'l' ? 1 : -1, plant = (m) => (m + off) * stride + duty * stride * 0.42 - dist, at = V(side * 0.045, a0, 0); let pitch;
    if (u < duty) { const e = u / duty; at.z = plant(n); pitch = e < 0.5 ? -6 * (1 - e * 2) : 46 * ((e - 0.5) * 2) ** 1.6; at.y += 0.075 * k * Math.max(0, (e - 0.5) * 2) ** 1.6; }
    else { const e = (u - duty) / (1 - duty), g = e * e * (3 - 2 * e), a = plant(n), b = plant(n + 1); at.z = a + (b - a) * (0.25 * e + 0.75 * g); at.y += k * (0.075 * (1 - e) + 0.42 * Math.sin(Math.PI * Math.min(1, e * 1.12) ** 0.75) ** 1.3 * (1 - 0.5 * e)); pitch = 46 + 44 * Math.sin(Math.PI * e) - 52 * g; }
    feet[s] = { at, pitch, yaw: side * 4, u };
  }
  const bob = Math.cos((dist / stride * 2 - duty * 0.9) * 6.283), tw = Math.cos((feet.l.u - 0.03) * 6.283), hip = body.h('pelvis');
  const arm = (s) => { const q = (s === 'l' ? -1 : 1) * tw; return w.arms?.[s] ?? { ahead: 8 + 44 * q, out: 14, bend: 78 + 14 * q, curl: [0.5, 0.8, 0.8, 0.8, 0.8] }; };
  body.pose({ pelvis: { p: V(0.01 * tw, hip.y - 0.075 * k - 0.032 * k * bob, 0), q: ypr(-tw * 9, 9, 0) }, feet, back: Q(), chest: ypr(tw * 13, 12, 0), neck: ypr(0, 2), head: ypr(w.look?.[0] ?? 0, (w.look?.[1] ?? 0) - 2, 3 * tw), arms: { l: arm('l'), r: arm('r') } });
  const at = V(w.from[0], 0, w.from[1]).addScaledVector(dir, w.speed * t); if (w.ground) at.y = w.ground(at.x, at.z); body.push(at, yaw); return at;
}

// what they hold --------------------------------------------------------------
function make(ctx, kind, fn) { const m = new Mesher(); fn(m); const o = new THREE.Mesh(m.geometry(), surface(ctx, kind, { side: THREE.DoubleSide })); o.castShadow = true; o.frustumCulled = false; return o; }
const PROPS = {
  hoe: (ctx) => make(ctx, 'wood', (m) => { m.tube([[0, 0, 0, 0.016], [0, 0, 0.8, 0.017], [0.004, 0, 1.5, 0.015]], 7, WOOD); m.box(0, -0.085, 1.5, 0.075, 0.09, 0.007, IRON, { bevel: 0.003 }); m.tube([[0, 0.02, 1.5, 0.026], [0, -0.04, 1.5, 0.022]], 6, IRON); }),
  yoke: (ctx) => make(ctx, 'wood', (m) => m.tube([-0.62, -0.4, -0.16, 0, 0.16, 0.4, 0.62].map((x) => [x, 0.05 * Math.cos(x * 4.2) - 0.02, 0, 0.026 - 0.012 * Math.abs(x)]), 8, WOOD)),
  bucket: (ctx) => make(ctx, 'wood', (m) => { m.tube([[0, -0.86, 0, 0.1], [0, -0.86, 0, 0.115], [0, -0.58, 0, 0.142], [0, -0.58, 0, 0.126], [0, -0.62, 0, 0.124]], 14, tint(WOOD, 1.2)); for (const h of [-0.8, -0.63]) m.tube([[0, h - 0.012, 0, 0.126 + (h + 0.8) * 0.1], [0, h + 0.012, 0, 0.128 + (h + 0.8) * 0.1]], 14, IRON, { cap: false }); for (const s of [-1, 1]) m.beam([s * 0.135, -0.58, 0], [0, -0.36, 0], 0.012, 0.012, IRON); m.beam([0, -0.37, 0], [0, 0, 0], 0.011, 0.011, STRAW); }),
  basket: (ctx) => make(ctx, 'wood', (m) => { // withies in and out of stakes
    const osier = hex(0x8a6a3c), at = (k) => 0.15 + 0.085 * Math.sin(Math.min(1, k / 13) * 1.45); m.tube([[0, 0, 0, 0.15], [0, 0.012, 0, 0.15]], 18, tint(osier, 0.5));
    for (let k = 0; k < 15; k++) m.tube(Array.from({ length: 41 }, (_, i) => { const a = i / 40 * 6.283, R = at(k) + 0.005 * Math.cos(a * 10 + (k % 2) * 3.1416); return [Math.cos(a) * R, 0.008 + k * 0.0145, Math.sin(a) * R, k > 13 ? 0.013 : 0.0085]; }), 5, tint(osier, 0.8 + 0.16 * ((k * 7) % 4)), { cap: false });
    const r = ctx.rng('apples'); for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 0.18; m.stone(Math.cos(a) * d, 0.19 + 0.06 * (1 - d / 0.2) + r() * 0.02, Math.sin(a) * d, 0.035, 0.033, 0.035, tint(r.pick([hex(0x8a2a1c), hex(0x9c4f24), hex(0x94783a), hex(0x6f7a34)]), 0.9), { detail: 2, sharp: 0, flat: false }); }
  }),
  sheaf: (ctx) => make(ctx, 'straw', (m) => { const r = ctx.rng('sheaf'); m.tube([[0, 0, -0.5, 0.13], [0, 0, -0.1, 0.08], [0, 0, 0.1, 0.085], [0, 0, 0.5, 0.17]], 10, tint(STRAW, 0.7), { rough: 0.25 }); for (let i = 0; i < 420; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 0.1, k = 1 + r() * 1.3, x = Math.cos(a) * d, y = Math.sin(a) * d, e = r.range(0.45, 0.72); m.tube([[x * 1.5, y * 1.5, -0.5 - r() * 0.1, 0.003], [x * 0.8, y * 0.8, 0, 0.003], [x * k * 1.2, y * k * 1.2, e, 0.003], [x * k * 1.5, y * k * 1.5 - 0.02, e + 0.09, 0.008]], 3, tint(STRAW, r.range(0.8, 1.25)), { cap: false }); } m.tube([[0, 0, -0.03, 0.092], [0, 0, 0.03, 0.092]], 10, WOOD, { cap: false }); }),
  stool: (ctx) => make(ctx, 'wood', (m) => { m.tube([[0, 0.37, 0, 0.18], [0, 0.41, 0, 0.18]], 12, WOOD); for (let i = 0; i < 3; i++) { const a = i * 2.09; m.beam([Math.cos(a) * 0.17, 0, Math.sin(a) * 0.17], [Math.cos(a) * 0.1, 0.38, Math.sin(a) * 0.1], 0.035, 0.035, WOOD); } }),
  hoop: (ctx) => make(ctx, 'straw', (m) => { for (let k = 0; k < 7; k++) { const R = 0.11 + k * 0.011; m.tube(Array.from({ length: 25 }, (_, i) => { const a = i / 24 * 6.283; return [Math.cos(a) * R, k * 0.02, Math.sin(a) * R, 0.0075]; }), 5, tint(STRAW, 0.8 + 0.08 * (k % 3)), { cap: false }); } const r = ctx.rng('osier'); for (let i = 0; i < 15; i++) { const a = i / 15 * 6.283; m.tube([[Math.cos(a) * 0.1, 0, Math.sin(a) * 0.1, 0.005], [Math.cos(a) * 0.185, 0.14, Math.sin(a) * 0.185, 0.005], [Math.cos(a) * 0.22, 0.28 + r() * 0.08, Math.sin(a) * 0.22, 0.003]], 4, tint(STRAW, 0.9)); } }),
  crank: (ctx) => make(ctx, 'wood', (m) => { m.tube([[-0.42, 0, 0, 0.03], [0.03, 0, 0, 0.026]], 8, WOOD); m.beam([0.02, 0, 0], [0.02, 0.2, 0], 0.035, 0.022, IRON); m.tube([[0, 0.2, 0, 0.016], [0.17, 0.2, 0, 0.018]], 7, WOOD); }),
  shirt: (ctx) => { // a wet shirt held by its shoulders
    const X = 18, Y_ = 16, o = make(ctx, 'plain', (m) => { const id = []; for (let j = 0; j <= Y_; j++) for (let i = 0; i <= X; i++) id.push(m.v(0, 0, 0, tint(hex(0xd8ccb2), 0.95 + 0.05 * Math.sin(i * 2)), [0, 0, 1])); for (let j = 0; j < Y_; j++) for (let i = 0; i < X; i++) { const a = id[j * (X + 1) + i]; m.quad(a + X + 1, a + X + 2, a + 1, a); } });
    o.userData.move = (f) => {
      const p = o.geometry.attributes.position, t = f / 30;
      for (let j = 0; j <= Y_; j++) for (let i = 0; i <= X; i++) {
        const v = j / Y_, u = (i / X - 0.5) * 2, sleeve = Math.max(0, Math.abs(u) - 0.56) / 0.44, hem = sleeve > 0 ? 0.40 : 0.78, x = sleeve > 0 ? Math.sign(u) * (0.25 + sleeve * (0.16 - v * 0.02)) : u / 0.56 * (0.25 + 0.03 * v);
        p.setXYZ(j * (X + 1) + i, x, -v * hem - sleeve * 0.22, v * v * (0.10 * Math.sin(t * 2.6 - v * 1.8 + u) + 0.05 * Math.sin(t * 4.7 + u * 3)) + 0.018 * Math.sin(u * 11 + v * 2) * (0.3 + v));
      }
      p.needsUpdate = true; o.geometry.computeVertexNormals();
    };
    return o;
  },
};

const put = (o, body, p, q = Q()) => { o.matrixAutoUpdate = false; o.matrix.compose(p, q, V(1, 1, 1)).premultiply(body.world); };
const along = (a, b, up = Y) => Q().setFromRotationMatrix(new THREE.Matrix4().lookAt(b, a, up)); // its +z from a to b

/** what each can do: (body, props, f in frames, seed, o) -> poses, places, returns nothing */
export const ACTS = {
  /** a basket on the hip; stops, sees who comes, and lifts a hand to the brow. o.see: f => place in the world, o.notice: frame */
  watch: { props: ['basket'], play(body, [basket], f, seed, o, root) {
    const k = keyed([[o.notice, 0], [o.notice + 16, 1]], f), raise = keyed([[o.notice + 10, 0], [o.notice + 34, 1], [o.notice + 58, 1], [o.notice + 84, 0]], f), eye = V(root.at.x, root.at.y + 1.5, root.at.z), to = o.see(f).clone().sub(eye).applyQuaternion(turn(Y, -root.yaw));
    const ty = Math.atan2(to.x, to.z) * DEG, tx = -Math.atan2(to.y, Math.hypot(to.x, to.z)) * DEG, away = [-38 + 7 * drift(f, seed, 2), 14];
    stand(body, f, seed, { twist: -6 + k * ty * 0.35, tip: -5, weight: 0.55 - 0.9 * keyed([[o.notice, 0], [o.notice + 30, 0.3], [o.notice + 50, 0.3], [o.notice + 80, 1]], f), look: [away[0] + (ty * 0.85 - away[0]) * k + 3 * k * drift(f, seed + 5), away[1] + (tx - away[1]) * k + 5 * Math.exp(-(((f - o.notice - 72) / 7) ** 2))], lean: 1, arms: { l: { hand: V(0.1, -0.40, 0.16), pole: V(1, -0.3, -0.8), palm: V(-0.9, 0.2, 0.1), point: V(-0.1, -0.5, 1), curl: [0.2, 0.35, 0.4, 0.4, 0.45] },
      r: raise < 0.001 ? { ahead: 4, out: 9, bend: 18 } : { hand: V(-0.03 * raise - 0.1 * (1 - raise), -0.46 + 0.755 * raise, 0.1 + 0.11 * raise + 0.14 * Math.sin(Math.PI * raise)), pole: V(-1, -0.25, 0.25), point: V(0.15 + 0.75 * raise, -1 + 1.15 * raise, 0.35).normalize(), palm: V(0.5 * (1 - raise), -0.9, 0.1 + 0.2 * raise).normalize(), curl: [0.2, 0.1, 0.1, 0.12, 0.16] } } });
    body.push(root.at, root.yaw); const h = body.p.pelvis.clone(); put(basket, body, h.add(V(0.27, 0.02, 0.1).applyQuaternion(body.r.spine_01)), body.r.spine_01.clone().multiply(ypr(0, 4, -9)));
  } },
  hoe: { props: ['hoe'], play(body, [hoe], f, seed, o, root) {
    const T = 66, u = ((f / T + seed * 0.37) % 1 + 1) % 1, K = (a) => keyed(a.map(([x, y]) => [x * T, y]), u * T);
    const up = K([[0, 0], [0.3, 1], [0.42, 1], [0.56, 0], [1, 0]]), drag = K([[0, 1], [0.3, 0.4], [0.5, 0], [0.6, 0], [0.96, 1], [1, 1]]), lean = 30 - 16 * up + 3 * drag, look = [2 * drift(f, seed), 20 + 14 * (1 - up)];
    const tip = V(-0.05, 0.03 + 0.78 * up ** 1.2, 1.12 - 0.34 * drag - 0.1 * up), butt = V(0.12, 0.98 + 0.28 * up - 0.03 * drag, 0.10 + 0.05 * up - 0.07 * drag), dir = tip.clone().sub(butt).normalize(), on = (d) => butt.clone().addScaledVector(dir, d);
    const hold = (p, side) => ({ at: p.clone().add(V(side * 0.03, 0.055, -0.03)), point: V(-side * 0.8, -0.35, 0.5).normalize(), palm: V(0, -1, 0.15).normalize(), curl: [0.8, 1.15, 1.15, 1.2, 1.2], pole: V(side, -0.6, -0.6) });
    stand(body, f * 0.5, seed, { lean, bend: 0.05 + 0.04 * (1 - up), stride: 0.17, back: -0.08, look, twist: -8, arms: { r: hold(on(0.55), -1), l: hold(on(0.06), 1) } }); body.push(root.at, root.yaw); put(hoe, body, butt, along(butt, tip));
  } },
  yoke: { props: ['yoke', 'bucket', 'bucket'], play(body, [yoke, a, b], f, seed, o) {
    const t = f / 30, hold = (s) => (sway) => ({ hand: V((s === 'l' ? 1 : -1) * 0.17, 0.03 + 0.006 * sway, 0.10), pole: V(s === 'l' ? 1 : -1, -0.9, 0.1), curl: [0.6, 1, 1, 1, 1] });
    walk(body, { ...o, arms: { l: hold('l'), r: hold('r') }, swing: 3, twist: 0.5, lean: 5 }, t); const c = body.p.neck_01.clone().add(V(0, -0.005, -0.045).applyQuaternion(body.r.spine_03)); const q = body.r.spine_03.clone(); put(yoke, body, c, q);
    [a, b].forEach((x, i) => { const end = V((i ? -1 : 1) * 0.6, -0.055, 0).applyQuaternion(q).add(c), s = o.speed * t / o.step * Math.PI; put(x, body, end, ypr(8 * Math.sin(s * 0.5 + i), 3.5 * Math.sin(s + i * 0.6 + 0.8), 3 * Math.sin(s * 0.5 + i * 2))); });
  } },
  sheaf: { props: ['sheaf'], play(body, [sheaf], f, seed, o) {
    walk(body, { ...o, arms: { r: () => ({ hand: V(0.015, 0.12, 0.17), pole: V(-1, -0.2, 0.5), palm: V(0, 0.2, -1).normalize(), point: V(0.5, 1, 0.1).normalize(), curl: [0.5, 0.6, 0.65, 0.7, 0.7] }) } }, f / 30);
    const c = body.p.upperarm_r.clone().add(V(0.035, 0.145, 0.0).applyQuaternion(body.r.spine_03)); put(sheaf, body, c, body.r.spine_03.clone().multiply(ypr(172, -16, 0)));
  } },
  run: { props: [], play(body, _p, f, seed, o) { run(body, o, f / 30); } },
  walk: { props: [], play(body, _p, f, seed, o) { walk(body, o, f / 30); } },
  idle: { props: [], play(body, _p, f, seed, o, root) { stand(body, f, seed, o.pose?.(f)); body.push(root.at, root.yaw); } },
  mend: { props: ['stool', 'hoop'], play(body, [stool, hoop], f, seed, o, root) {
    const a = f * 0.093 + seed, weave = Math.sin(a * 2.2), c = V(0.0, 0.64, 0.33), q = ypr(a * 14, 24, 8);
    sit(body, f, seed, { lean: 18, look: [6 * Math.sin(a * 0.7), 30], arms: { l: { at: c.clone().add(V(0.2, 0.06, -0.03)), point: V(-0.6, -0.2, 0.8).normalize(), palm: V(-0.8, -0.2, -0.5).normalize(), curl: [0.5, 0.6, 0.7, 0.75, 0.8] }, r: { at: c.clone().add(V(-0.16 - 0.045 * Math.cos(a * 2.2), 0.17 + 0.05 * weave, -0.02 + 0.05 * Math.sin(a * 4.4))), point: V(0.75, -0.3, 0.6).normalize(), palm: V(0.3, -0.9, 0.1).normalize(), curl: [0.6, 0.5, 0.7, 0.9, 1] } } });
    body.push(root.at, root.yaw); put(stool, body, V(0, 0, -0.02)); put(hoop, body, c.clone().add(V(0, -0.05, 0)), q);
  } },
  draw: { props: ['crank'], play(body, [crank], f, seed, o, root) { // the well's crank, round and round, harder on the way up
    const a = f / 30 * 4.1 + 0.35 * Math.sin(f / 30 * 4.1), c = V(-0.16, 1.42, 0.42), p = c.clone().add(V(0.02, 0.2 * Math.cos(a), 0.2 * Math.sin(a)));
    stand(body, f, seed, { lean: 13 + 6 * Math.sin(a), stride: 0.15, bend: 0.03 + 0.015 * Math.cos(a), look: [10, 18], arms: { r: { at: p, point: V(0.2, -0.1, 1).normalize(), palm: V(0.3, -1, 0).normalize(), curl: [0.8, 1.1, 1.1, 1.2, 1.2] }, l: { at: p.clone().add(V(0.09, 0.01, 0)), point: V(-0.1, -0.1, 1).normalize(), palm: V(-0.2, -1, 0).normalize(), curl: [0.8, 1.1, 1.1, 1.2, 1.2] } } }); body.push(root.at, root.yaw); put(crank, body, c.clone().add(V(-0.08, 0, 0)), Q().setFromAxisAngle(V(1, 0, 0), a));
  } },
  hang: { props: ['shirt'], play(body, [shirt], f, seed, o, root) { // pegging out the wash
    const r = keyed([[0, 0.35], [22, 1], [80, 1], [104, 0.5]], (f + seed * 20) % 130), side = 0.05 * drift(f, seed, 1.2), y = 1.02 + 0.72 * r, hand = (s) => ({ at: V(s * 0.2 + side + (s > 0 ? 0.02 * Math.sin(f * 0.4) : 0), y - 0.02 * s, 0.4), point: V(-s * 0.2, 1, 0.25).normalize(), palm: V(-s * 0.4, 0, -1).normalize(), curl: [0.6, 0.8, 0.8, 0.8, 0.8], pole: V(s, -0.6, 0) });
    stand(body, f, seed, { lean: 6 - 7 * r, look: [4, 10 - 26 * r], arms: { l: hand(1), r: hand(-1) } }); body.push(root.at, root.yaw); put(shirt, body, V(side, y + 0.05, 0.42), ypr(0, 3 * drift(f, seed + 2), 0)); shirt.userData.move(f);
  } },
};

/** builds a cast: [{ who, act, at: [x, z], yaw, seed, ...the act's own }]. Walkers give from, dir, speed, step instead of at */
export async function buildVillagers(root, ctx, cast) {
  const set = await loadVillagers(), mat = homespun(ctx);
  const all = cast.map((o, i) => {
    const body = set.make(o.who, mat), act = ACTS[o.act], props = act.props.map((p) => PROPS[p](ctx)); body.mesh.name = o.name ?? 'villagers'; for (const m of [body.mesh, ...props]) { m.name = body.mesh.name; root.add(m); }
    const spot = o.at ? { at: V(o.at[0], ctx.heightAt(...o.at), o.at[1]), yaw: o.yaw ?? 0 } : null;
    return { body, act, props, o: { ground: ctx.heightAt, ...o }, spot, seed: o.seed ?? i * 1.37 + 0.5 };
  });
  return { update(f) { for (const p of all) p.act.play(p.body, p.props, f, p.seed, p.o, p.spot); } };
}
