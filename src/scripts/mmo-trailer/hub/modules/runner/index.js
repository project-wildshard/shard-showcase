// The spirit in a zone hero's own stride: MT7's figure, every joint where the
// hero's was on that frame, so that one can become the other in mid-run. The
// stride comes with the lens, in the file render.mjs is given as --camera
// (lap/stride.mjs makes it; lap/border.mjs --before runs it all). A layer:
// render it with --no-sky. Options:
//   size: 1.04              the spirit's height, for legs as long as the hero's
//   loop: 25                frames in one full stride, for the time before frame 0
//   glance: [[f, 0..1]...]  how far the face is turned from the way ahead to the lens
//   eyes: the same for the eyes, which lead the face; left out, they go with it
//   face: { smile: 0.6 ... }, or keys for each; blinks: [f, ...]
import * as THREE from 'three';
import { Figure, load, Q, V } from '../spirit/figure.js';
import { clamp, drift, line, spring, trail, ypr } from '../spirit/motion.js';

const DEG = 180 / Math.PI;
const basis = (j) => Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(...j.slice(3, 6)), V(...j.slice(6, 9)), V(...j.slice(9, 12))));

/** what MT7's clothes need for a sprint, as they were made for standing and walking */
function dress(g) {
  for (const x of new Set(g.parts.map((m) => m.material))) {
    const put = (was, now) => { if (!x.fragmentShader.includes(was)) throw new Error('runner: spirit/look.js has changed: ' + was); x.fragmentShader = x.fragmentShader.replace(was, now); };
    if (!x.uniforms?.uCloth) continue;
    if (x.colorWrite) put('c.rgb=ofWorld(c.rgb*uGain', 'if(vQ.y>1.1&&vQ.y<1.5){ c.a=c.a>0.?min(c.a,1.):0.; vec3 least=c.a*vec3(.46,.30,.30)*smoothstep(1.47,1.43,vQ.y); c.rgb=vec3(c.r>least.r?c.r:least.r,c.g>least.g?c.g:least.g,c.b>least.b?c.b:least.b); } c.rgb=ofWorld(c.rgb*uGain'); // a tight crease at the collar came out black
    else if (x.uniforms.uCloth.value) put('if(leaves()<0.) discard;', 'if(leaves()<.11) discard;'); // the shirt's fading hem is nearly clear, but it hid the trousers behind it: only whole cloth may hide
  }
  // the top of the trousers pokes through the shirt when a thigh comes up: what the shirt covers is left out
  const geo = g.shape.cloth.trunk, P = geo.attributes.position.array, F = geo.index.array, n = P.length / 3, of = new Int32Array(n), first = new Map(), low = new Float32Array(n).fill(9);
  const top = (i) => { while (of[i] !== i) i = of[i] = of[of[i]]; return i; };
  for (let i = 0; i < n; i++) { const k = [0, 1, 2].map((c) => Math.round(P[i * 3 + c] * 1e4)).join(); if (!first.has(k)) first.set(k, i); of[i] = first.get(k); }
  for (let i = 0; i < F.length; i += 3) { const a = top(F[i]); of[top(F[i + 1])] = a; of[top(F[i + 2])] = a; }
  for (let i = 0; i < n; i++) { const t = top(i); low[t] = Math.min(low[t], P[i * 3 + 1]); }
  const shirt = [], trousers = []; for (let i = 0; i < F.length; i += 3) { const up = low[top(F[i])] > 0.5; if (up || [0, 1, 2].some((c) => P[F[i + c] * 3 + 1] < 0.905)) (up ? shirt : trousers).push(F[i], F[i + 1], F[i + 2]); }
  geo.setIndex(new THREE.BufferAttribute(new Uint32Array([...trousers, ...shirt]), 1)); // in this order, so the hem always lies over them
}

export default {
  async build(root, ctx) {
    const { stride } = (await (await fetch('/__hub/job')).json()).camera ?? {}; if (!stride) throw new Error('runner: the camera file has no stride in it (lap/stride.mjs)');
    const { size = 1.04, loop = 25, glance = [[0, 0]], eyes = null, face = {}, blinks = [], gain = 1 } = ctx.options, F = stride.frames, last = F.length - 1;
    const g = new Figure(await load(), root, { name: 'you', own: true, hair: 0.0012, size, shade: 0 }), { body } = g, h = (b) => body.h(b);
    dress(g);
    const raw = (i) => { let back = 0; while (i < 0) { i += loop; back++; } i = Math.min(i, last); return { f: F[i], at: V(...F[i].at).add(V(...F[0].at).sub(V(...F[loop].at)).multiplyScalar(back)) }; };
    const hip = h('thigh_l').clone().add(h('thigh_r')).multiplyScalar(0.5).sub(h('pelvis')), look = spring((f) => line(glance, f), -40, last, 2.2, 0.9);
    const pose = (f) => {
      const i = Math.floor(f), k = f - i, a = raw(i), b = raw(i + 1), J = (n) => V(...a.f.joints[n]).lerp(V(...b.f.joints[n]), k).divideScalar(size), R = (n) => basis(a.f.joints[n]).slerp(basis(b.f.joints[n]), k), at = a.at.clone().lerp(b.at, k);
      const yaw = stride.yaw, eye = ctx.camera(f).p.clone().sub(at).applyAxisAngle(V(0, 1, 0), -yaw / DEG), to = V(eye.x, eye.y - 1.5 * size, eye.z), side = Math.atan2(to.x, to.z) * DEG, up = Math.atan2(to.y, Math.hypot(to.x, to.z)) * DEG, w = look(f), y = clamp(side, -78, 78) * w;
      const pq = R('hips'), hips = J('thighL').add(J('thighR')).multiplyScalar(0.5), feet = {}, arms = {}, ahead = new THREE.Euler().setFromQuaternion(R('head'), 'YXZ');
      for (const s of 'lr') {
        const S = s.toUpperCase(), q = R('foot' + S), x = V(1, 0, 0).applyQuaternion(q), fy = Math.atan2(-x.z, x.x), z = V(0, 0, 1).applyQuaternion(q).applyAxisAngle(V(0, 1, 0), -fy);
        feet[s] = { at: J('foot' + S), yaw: fy * DEG, pitch: Math.atan2(-z.y, z.z) * DEG, toe: 0.3 };
        const sh = J('upper' + S), el = J('elbow' + S), ha = J('hand' + S); arms[s] = { at: ha, pole: el.sub(sh.add(ha).multiplyScalar(0.5)), curl: [0.4, 0.55, 0.62, 0.7, 0.75], wave: (n) => 0.05 * drift(f, n + (s === 'l' ? 0 : 7)) };
      }
      body.pose({ pelvis: { p: hips.sub(hip.clone().applyQuaternion(pq)), q: pq }, feet, back: Q(), chest: ypr(y * 0.14).multiply(R('chest')), neck: ypr(y * 0.5 + ahead.y * DEG * 0.4 * (1 - w), 7), head: ypr(y + ahead.y * DEG * 0.5 * (1 - w), 3 - 0.8 * up * w, -y * 0.05), arms });
      body.push(at, yaw, size);
    };
    const lag = trail((f) => { pose(f); return body.where('head'); }, -40, last, { hz: 1.9, damp: 0.5, most: 0.17 });
    return (ctx.options.live = { g, update(f) {
      const at = (k) => (typeof k === 'number' ? k : line(k, f)), w = look(f); pose(f);
      const ahead = V(...stride.frames[Math.min(last, Math.max(0, Math.floor(f)))].at).add(V(Math.sin(stride.yaw / DEG) * 14, 1.6, Math.cos(stride.yaw / DEG) * 14));
      g.settle({ t: f / 30, look: ahead.lerp(ctx.camera(f).p, eyes ? at(eyes) : w), lag: lag(f), pulse: Math.sin(f / 30 * 2.2), gain: at(gain), face: { ...Object.fromEntries(Object.entries(face).map(([n, k]) => [n, at(k)])), blink: Math.max(0.03, ...blinks.map((b) => Math.exp(-(((f - b) / 1.8) ** 2)))) } });
    } });
  },
  update(f, ctx) { ctx.options.live.update(f); },
};
