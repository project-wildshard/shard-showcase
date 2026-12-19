// A body: its bones, how it is posed, and how it walks. Began as a copy of
// MT8's earth/people.js (real bodies; a step is planned first, so a foot stays
// where it lands). Here it also sits, reaches for places and wears several meshes.
import * as THREE from 'three';

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const Q = () => new THREE.Quaternion();
const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
export const turn = (axis, deg) => Q().setFromAxisAngle(axis, deg * Math.PI / 180);
/** degrees: turned about y, then nodded about x, then tipped about z */
export const ypr = (y, x = 0, z = 0) => Q().setFromEuler(new THREE.Euler(x * Math.PI / 180, y * Math.PI / 180, z * Math.PI / 180, 'YXZ'));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/** reads a file written by make/kit.py's Pack */
export async function unpack(url) {
  const res = await fetch(url);
  return openPack(await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
export function openPack(raw) {
  const n = new DataView(raw).getUint32(0, true), { meta, at } = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 4, n)));
  const T = { f4: Float32Array, u4: Uint32Array, u2: Uint16Array, i2: Int16Array, u1: Uint8Array, i1: Int8Array };
  const get = (name) => {
    const r = at[name]; if (!r) return null;
    const a = new T[r.t](raw, 4 + n + r.off, r.n);
    return r.q === 'q16' ? Float32Array.from(a, (x) => r.lo + x / 65535 * (r.hi - r.lo)) : r.q === 'n8' ? Float32Array.from(a, (x) => x / 127) : a;
  };
  return { meta, get, has: (k) => k in at };
}

/** one body: pose() fills in where every bone is, then push() hands it to the card */
export class Body {
  /** bones: names in the files' order; joints: { name: [head, tail] } at rest, metres */
  constructor(bones, joints) {
    this.bones = bones; this.rest = {}; this.r = {}; this.p = {};
    for (const [b, [h, t]] of Object.entries(joints)) this.rest[b] = { head: V(...h), tail: V(...t) };
    const list = bones.map(() => new THREE.Bone());
    this.skeleton = new THREE.Skeleton(list, list.map(() => new THREE.Matrix4()));
    this.skeleton.computeBoneTexture();
    this.skeleton.update = () => {}; // the numbers below are final
    this.leg = {};
    for (const s of 'lr') {
      const h = this.rest['thigh_' + s].head, k = this.rest['calf_' + s].head, a = this.rest['foot_' + s].head;
      this.leg[s] = [h.distanceTo(k), k.distanceTo(a)];
    }
  }
  /** a mesh that moves with this body (its geometry holds skinIndex and skinWeight) */
  wear(geometry, material) {
    const m = new THREE.SkinnedMesh(geometry, material);
    m.bind(this.skeleton, new THREE.Matrix4()); m.frustumCulled = false; m.matrixAutoUpdate = false; m.castShadow = true;
    return m;
  }

  h(b) { return this.rest[b].head; }
  /** a child's joint, carried by its parent */
  carry(b, parent) { return (this.p[b] = this.h(b).clone().sub(this.h(parent)).applyQuaternion(this.r[parent]).add(this.p[parent])); }
  put(b, parent, q) { this.carry(b, parent); this.r[b] = q ?? this.r[parent].clone(); }
  /** point a bone along `dir`, twisting as little as it can from how its parent holds it */
  aim(b, parent, from, dir) {
    this.carry(b, parent);
    const now = from.clone().applyQuaternion(this.r[parent]).normalize();
    this.r[b] = Q().setFromUnitVectors(now, dir.clone().normalize()).multiply(this.r[parent]);
  }

  /** two bones to a point: returns the two directions; `pole` is the way the joint bends */
  static reach(root, goal, a, b, pole) {
    const d = goal.clone().sub(root), L = clamp(d.length(), Math.abs(a - b) + 1e-3, (a + b) * 0.9995), n = d.normalize();
    const c = (a * a + L * L - b * b) / (2 * a * L), s = Math.sqrt(Math.max(0, 1 - c * c));
    const side = pole.clone().addScaledVector(n, -pole.dot(n)).normalize();
    const up = n.clone().multiplyScalar(c).addScaledVector(side, s);
    const mid = root.clone().addScaledVector(up, a), end = root.clone().addScaledVector(n, L);
    return [up, end.sub(mid).normalize(), mid];
  }

  /** turn taking a bone's rest direction and its hinge to new ones */
  static basis(d0, d1, hinge) {
    const f = (d, h) => { const y = d.clone().normalize(), x = h.clone().addScaledVector(y, -h.dot(y)).normalize(); return new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y)); };
    return Q().setFromRotationMatrix(f(d1, hinge).multiply(f(d0, X).transpose()));
  }

  /**
   * the whole body, in its own space: +z ahead, feet on y = 0.
   * feet: { l: { at: Vector3 (ankle), pitch, yaw }, r }, pelvis: { p, q }, back, chest, head: turns; arms: { l, r } */
  pose({ pelvis, feet, back, chest, neck, head, arms }) {
    const { r, p } = this;
    p.pelvis = pelvis.p.clone(); r.pelvis = pelvis.q.clone();
    p.Root = V(); r.Root = Q();
    const spine = (t) => pelvis.q.clone().slerp(chest, t);
    this.put('spine_01', 'pelvis', spine(0.25).multiply(back)); this.put('spine_02', 'spine_01', spine(0.6).multiply(back));
    this.put('spine_03', 'spine_02', chest.clone().multiply(back)); this.put('neck_01', 'spine_03', neck); this.put('head', 'neck_01', head);
    for (const s of 'lr') {
      const foot = feet[s], yaw = turn(Y, foot.yaw ?? 0), hinge = X.clone().applyQuaternion(yaw), ahead = Z.clone().applyQuaternion(yaw);
      const T = 'thigh_' + s, C = 'calf_' + s, F = 'foot_' + s, B = 'ball_' + s;
      this.carry(T, 'pelvis');
      const [up, low] = Body.reach(p[T], foot.at, ...this.leg[s], ahead.clone().add(V(0, 0.15, 0)));
      r[T] = Body.basis(this.h(C).clone().sub(this.h(T)), up, hinge); this.carry(C, T);
      r[C] = Body.basis(this.h(F).clone().sub(this.h(C)), low, hinge); this.carry(F, C);
      r[F] = yaw.clone().multiply(turn(X, foot.pitch)); this.carry(B, F);
      r[B] = yaw.clone().multiply(turn(X, Math.min(foot.pitch, 0) + Math.max(0, foot.pitch) * (foot.toe ?? 0.12)));
      this.arm(s, arms[s], chest);
    }
  }

  arm(s, a, chest) {
    const U = 'upperarm_' + s, L = 'lowerarm_' + s, H = 'hand_' + s, side = s === 'l' ? 1 : -1, { p, r } = this;
    this.put('clavicle_' + s, 'spine_03', chest.clone().multiply(turn(Y, -side * (a.reach ?? 0))).multiply(turn(Z, side * (a.shrug ?? 0)))); this.carry(U, 'clavicle_' + s);
    const d0 = this.h(L).clone().sub(this.h(U)), d1 = this.h(H).clone().sub(this.h(L));
    let up, low;
    if (a.at) [up, low] = Body.reach(p[U], a.at, d0.length(), d1.length(), a.pole ?? V(side * 0.6, -1, -0.5)); // the wrist at a place in the body's space
    else if (a.hand) { // a place to hold, in the chest's frame
      const goal = a.hand.clone().applyQuaternion(chest).add(p[U]);
      [up, low] = Body.reach(p[U], goal, d0.length(), d1.length(), (a.pole ?? V(side * 0.6, -1, -0.5)).clone().applyQuaternion(chest));
    } else { // a swing: degrees ahead, out, and bent at the elbow
      const q = chest.clone().multiply(turn(Z, side * a.out)).multiply(turn(X, -a.ahead));
      up = V(0, -1, 0).applyQuaternion(q); low = V(0, -1, 0).applyQuaternion(q.clone().multiply(turn(Z, -side * 6)).multiply(turn(X, -a.bend)));
    }
    this.aim(U, 'clavicle_' + s, d0, up); this.aim(L, U, d1, low);
    const palm = this.h('middle_01_' + s).clone().sub(this.h(H));
    if (a.palm) { // a full hold on the hand: which way its fingers and its palm face
      const n0 = this.palmNormal(s), f = (d, n) => { const y = d.clone().normalize(), x = n.clone().addScaledVector(y, -n.dot(y)).normalize(); return new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y)); };
      this.carry(H, L); r[H] = Q().setFromRotationMatrix(f(a.point, a.palm).multiply(f(palm, n0).transpose()));
      // the forearm turns with the wrist
      const q = r[H].clone().multiply(r[L].clone().invert()), ax = low.clone().normalize(), k = V(q.x, q.y, q.z).dot(ax);
      r[L] = Q().set(ax.x * k, ax.y * k, ax.z * k, q.w).normalize().slerp(Q(), 0.35).multiply(r[L]);
    } else this.aim(H, L, palm, low.clone().add(a.bendHand ?? V()).normalize());
    this.fingers(s, a.curl ?? [0.35, 0.3, 0.35, 0.4, 0.45], a.spread ?? 0, a.wave);
  }

  palmNormal(s) {
    const h = this.h('hand_' + s), i = this.h('index_01_' + s).clone().sub(h), k = this.h('pinky_01_' + s).clone().sub(h);
    return i.cross(k).normalize().multiplyScalar(s === 'l' ? -1 : 1); // out of the palm
  }

  /** curl: thumb, index, middle, ring, little; 0 straight, 1 a fist */
  fingers(s, curl, spread, wave) {
    const n0 = this.palmNormal(s);
    ['thumb', 'index', 'middle', 'ring', 'pinky'].forEach((f, i) => {
      let parent = 'hand_' + s;
      for (let k = 1; k <= 3; k++) {
        const b = `${f}_0${k}_${s}`, dir = this.rest[b].tail.clone().sub(this.h(b)).normalize();
        const axis = dir.clone().cross(n0).normalize(), c = curl[i] + (wave ? wave(i, k) : 0);
        let q = Q().setFromAxisAngle(axis, c * (i ? [0.95, 1.25, 0.9][k - 1] : [0.3, 0.55, 0.8][k - 1]));
        if (k === 1 && spread) q = Q().setFromAxisAngle(n0, spread * [1.5, 1, 0.15, -0.75, -1.5][i] * (s === 'l' ? 1 : -1)).multiply(q);
        this.carry(b, parent); this.r[b] = this.r[parent].clone().multiply(q); parent = b;
      }
    });
  }

  /** bones to the card, standing at `at` and facing `yaw` degrees (0 is +z) */
  push(at, yaw) {
    const world = new THREE.Matrix4().compose(at, turn(Y, yaw), V(1, 1, 1)), m = new THREE.Matrix4(), out = this.skeleton.boneMatrices;
    this.world = world;
    this.bones.forEach((b, i) => {
      const o = this.h(b).clone().negate().applyQuaternion(this.r[b]).add(this.p[b]);
      m.compose(o, this.r[b], V(1, 1, 1)).premultiply(world).toArray(out, i * 16);
    });
    this.skeleton.boneTexture.needsUpdate = true;
  }
  /** a bone's matrix: rest pose to now, in the world */
  matrix(b) { return new THREE.Matrix4().fromArray(this.skeleton.boneMatrices, this.bones.indexOf(b) * 16); }
  /** where a joint is in the world, after push() */
  where(b) { return this.p[b].clone().applyMatrix4(this.world); }
}

// the foot's pitch through one stride, from heel strike: degrees, + is heel up
const PITCH = [[0, -21], [0.05, -11], [0.11, 0], [0.3, 1], [0.42, 9], [0.52, 27], [0.62, 60], [0.7, 48], [0.8, 8], [0.9, -14], [1, -21]];
function curve(keys, u) {
  let i = 0; while (u > keys[i + 1][0]) i++;
  const n = keys.length - 1, s = (j) => { const a = keys[j === 0 ? n - 1 : j - 1], b = keys[j === n ? 1 : j + 1]; return (b[1] - a[1]) / (b[0] + (j === n ? 1 : 0) - a[0] + (j === 0 ? 1 : 0)); };
  const [x0, y0] = keys[i], [x1, y1] = keys[i + 1], h = x1 - x0, t = (u - x0) / h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * s(i) + (3 * t2 - 2 * t3) * y1 + (t3 - t2) * h * s(i + 1);
}
const DUTY = 0.62;

/**
 * A walk along a straight line. t in seconds.
 * w: { from: [x, z], to: [x, z] direction, speed m/s, step m, phase 0..1, lean, hold: 'l'|'r' umbrella hand, swing, look }
 */
export function walk(body, w, t) {
  const dir = V(w.dir[0], 0, w.dir[1]).normalize(), yaw = Math.atan2(dir.x, dir.z) * 180 / Math.PI;
  const step = w.step ?? 0.7, stride = step * 2, dist = w.speed * t + (w.phase ?? 0) * stride, wide = w.wide ?? 0.055;
  const feet = {}, limit = [];
  let tw = 0, sway = 0;
  for (const s of 'lr') {
    const off = s === 'l' ? 0 : 0.5, c = dist / stride - off, k = Math.floor(c), u = c - k;
    const ankle0 = body.h('foot_' + s), ball0 = body.h('ball_' + s), side = s === 'l' ? 1 : -1, toes = side * (w.toes ?? 6);
    const q = turn(Y, toes), heel = V(0, -ankle0.y, -0.055), ball = V(0, 0.012 - ankle0.y, ball0.z - ankle0.z + 0.01); // pivots, from the ankle
    // the place of print n, as the ankle over a flat foot
    const print = (n) => V(side * wide, ankle0.y, (n + off) * stride + step * 0.46 - dist);
    const roll = (at, deg) => { // the ankle while the foot turns over its heel or its ball
      const pivot = (deg < 0 ? heel : ball).clone(), R = q.clone().multiply(turn(X, deg));
      return at.clone().add(pivot.clone().applyQuaternion(q)).sub(pivot.applyQuaternion(R));
    };
    const deg = curve(PITCH, u); let at;
    if (u < DUTY) at = roll(print(k), deg);
    else {
      const e = (u - DUTY) / (1 - DUTY), a = roll(print(k), curve(PITCH, DUTY)), b = roll(print(k + 1), PITCH[0][1]);
      const x = e + (e * e * (3 - 2 * e) - e) * 0.85;
      at = a.clone().lerp(b, x); at.y = a.y + (b.y - a.y) * e + (w.lift ?? 0.035) * Math.sin(Math.PI * Math.min(1, e * 1.05)) ** 1.5;
    }
    feet[s] = { at, pitch: deg, yaw: toes, u };
    tw += side * Math.cos((u - 0.02) * 2 * Math.PI); sway += side * Math.cos((u - 0.31) * 2 * Math.PI);
  }
  tw /= 2; sway /= 2;
  // the pelvis rides as high as the planted leg lets it
  const hip = body.h('thigh_l').y, pel = body.h('pelvis').clone(), px = sway * 0.018;
  for (const s of 'lr') {
    const u = feet[s].u, slack = u < 0.5 ? 0 : Math.min((u - 0.5) * 0.9, (1 - u) * 0.9); // the leg in the air gives way gently
    const L = (body.leg[s][0] + body.leg[s][1]) * 0.992, hx = (s === 'l' ? 1 : -1) * Math.abs(body.h('thigh_' + s).x) + px, d = feet[s].at;
    limit.push(d.y + Math.sqrt(Math.max(0.1, L * L - (d.z - 0.0) ** 2 - (d.x - hx) ** 2)) - hip + slack);
  }
  limit.push(-0.008);
  const k = 90; pel.y += -Math.log(limit.reduce((a, l) => a + Math.exp(-k * l), 0)) / k; pel.x += px;
  const lean = w.lean ?? 3, q = (y, x, z) => Q().setFromEuler(new THREE.Euler(x * Math.PI / 180, y * Math.PI / 180, z * Math.PI / 180, 'YXZ'));
  const chest = q(tw * 4.5 * (w.twist ?? 1), lean, -sway * 1.2), look = w.look ?? [0, 4];
  const arm = (s) => {
    if (w.arms?.[s]) return typeof w.arms[s] === 'function' ? w.arms[s](sway, tw, feet) : w.arms[s];
    const side = s === 'l' ? 1 : -1, swing = -side * tw * (w.swing ?? 17);
    if (w.hold === s) return { hand: V(-side * 0.035 + 0.003 * sway, -0.2 + 0.006 * Math.cos(feet.l.u * 4 * Math.PI), 0.27), curl: [0.6, 1, 1, 1, 1], shrug: 2 };
    if (w.pocket === s) return { hand: V(side * 0.06, -0.42, 0.06), pole: V(side, 0, -1), curl: [0.3, 0.7, 0.7, 0.7, 0.7] };
    if (w.carry === s) return { ahead: 3 + swing * 0.35, out: 5, bend: 8, curl: [0.7, 1, 1, 1, 1] };
    return { ahead: 2 + swing, out: 5.5, bend: 16 + Math.max(0, swing) * 0.9 };
  };
  body.pose({
    pelvis: { p: pel, q: q(-tw * 5.5, 2, sway * 3.2) }, feet, back: Q(), chest,
    neck: q(look[0] * 0.5, lean + look[1] * 0.5, 0), head: q(look[0], lean * 0.4 + look[1], -sway * 0.6), arms: { l: arm('l'), r: arm('r') },
  });
  const at = V(w.from[0], 0, w.from[1]).addScaledVector(dir, w.speed * t);
  if (w.ground) at.y = w.ground(at.x, at.z);
  body.push(at, yaw);
  body.sway = sway; body.yaw = yaw;
  return at;
}
