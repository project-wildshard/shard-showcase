// People on the road, looking up: they give the gods their size. Bodies are
// the hub's own (modules/earth), under cloaks made here. options.watchers:
// false leaves them out, for when the village has people of its own.
import * as THREE from 'three';
import { heightAt } from '../../core/ground.js';
import { Body, loadPeople, turn, vec } from '../earth/people.js';

const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
// where they stand, which way they face (degrees; 180 is north), and what they do: 0 stare, 1 point, 2 shade the eyes, 3 hold on to each other
const CAST = [
  ['woman', -2.75, -9.5, 168, 0, 0x7a3b2c], ['old', 2.6, -9.1, 196, 2, 0x50584a], ['young', 3.55, -10.2, 205, 0, 0x8a6a3a],
  ['young', -4.6, -11.6, 150, 1, 0x3f5263], ['woman', 0.95, -13.2, 178, 0, 0x6c5a78], ['old', -1.15, -14.6, 172, 0, 0x7d6a50],
  ['woman', 4.9, -15.6, 214, 3, 0x8c4a34], ['young', -3.3, -18.2, 160, 2, 0x5a6a44], ['old', 2.1, -19.6, 186, 1, 0x4a4a58],
  ['young', -0.6, -22.8, 180, 0, 0x93713f], ['woman', -5.2, -24.5, 158, 0, 0x55606e], ['old', 4.2, -26.5, 200, 0, 0x6f4636],
  ['woman', 0.7, -31, 182, 0, 0x7c7050], ['young', -2.4, -35, 176, 2, 0x47584e], ['old', 2.9, -40, 190, 0, 0x6a5560],
];

const wool = (color, seed) => { // shoulders to shins, open a little in front, with a hood lying on the back
  const n = 64, rows = 26, p = [], ix = [], R = [[1.5, 0.075], [1.475, 0.12], [1.43, 0.2], [1.36, 0.245], [1.15, 0.265], [0.85, 0.3], [0.5, 0.36], [0.2, 0.4]];
  for (let j = 0; j <= rows; j++) { const v = j / rows * (R.length - 1), i = Math.min(R.length - 2, Math.floor(v)), t = v - i, y = R[i][0] + (R[i + 1][0] - R[i][0]) * t, w = R[i][1] + (R[i + 1][1] - R[i][1]) * t, low = Math.max(0, (1.3 - y) / 1.1);
    for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, f = 1 + low * 0.13 * Math.sin(a * 9 + seed + Math.sin(a * 2 + seed) * 2) + low * 0.06 * Math.sin(a * 17 - seed * 3), deep = y > 1.3 ? 0.72 : 0.78 + 0.1 * low; p.push(Math.cos(a) * w * f, y + 0.02 * low * Math.sin(a * 9 + seed), Math.sin(a) * w * f * deep - 0.015); } }
  for (let j = 0; j < rows; j++) for (let k = 0; k < n; k++) { const a = j * n + k, b = j * n + (k + 1) % n; ix.push(a, b, b + n, a, b + n, a + n); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals();
  // the hood, thrown back: a roll of cloth round the neck that falls to a point between the shoulders
  const hood = new THREE.BufferGeometry(), hp = [], hx = [], N = 30, M = 12;
  for (let i = 0; i <= N; i++) { const a = -Math.PI * 1.42 + i / N * Math.PI * 1.84, back = Math.max(0, -Math.sin(a)), R = 0.125 + 0.045 * back; for (let k = 0; k < M; k++) { const b = k / M * Math.PI * 2, t = (0.034 + 0.03 * back) * (1 + 0.12 * Math.sin(a * 7 + seed)); hp.push(Math.cos(a) * (R + Math.cos(b) * t), 1.462 + Math.sin(b) * t * 0.9 - back ** 3 * (0.05 + (Math.sin(b) < 0 ? 0.17 : 0) * Math.exp(-((Math.cos(a) * 2.4) ** 2))), Math.sin(a) * (R + Math.cos(b) * t) * 0.92 - 0.02); } }
  for (let i = 0; i < N; i++) for (let k = 0; k < M; k++) { const a = i * M + k, b = i * M + (k + 1) % M; hx.push(a, b, b + M, a, b + M, a + M); } hood.setAttribute('position', new THREE.Float32BufferAttribute(hp, 3)); hood.setIndex(hx); hood.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.42), roughness: 0.95, side: THREE.DoubleSide }); Object.assign(m.defines, { HUB_WRAP: '0.3' });
  const o = new THREE.Group(); for (const q of [g, hood]) { const s = new THREE.Mesh(q, m); s.castShadow = true; o.add(s); } return o;
};

export async function watchers(scene, ctx) {
  const set = await loadPeople(), r = ctx.rng('watchers'), list = [];
  CAST.forEach(([who, x, z, yaw, act, color], i) => {
    const m = new THREE.MeshStandardMaterial({ roughness: 0.8 }); Object.assign(m.defines, { HUB_WRAP: '0.3' });
    ctx.patch(m, 'watcher', (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 paint; varying vec3 vPaint;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPaint=paint.rgb;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPaint;').replace('#include <color_fragment>', '#include <color_fragment>\nvec3 pw=vPaint; float lm=dot(pw,vec3(.3,.6,.1)); float skin=smoothstep(.02,.1,pw.r-pw.b)*step(pw.b,pw.g); diffuseColor.rgb*=mix(lm*vec3(.62,.46,.3),pw,skin);'); });
    const body = new Body(set, who, m); body.mesh.castShadow = true; scene.add(body.mesh); const cloak = wool(color, i * 1.7); scene.add(cloak);
    list.push({ body, cloak, at: vec(x, heightAt(x, z), z), yaw, act, d: [r(), r(), r(), r()] });
  });
  const smooth = ctx.smooth;
  return (t, up, fear) => { // seconds; how far heads are back, 0..1; how afraid, 0..1
    for (const w of list) {
      const { body, act, d } = w, late = Math.min(1, Math.max(0, fear * 1.5 - d[0] * 0.5)), raise = smooth(0, 1, Math.min(1, Math.max(0, up * 1.4 - d[1] * 0.4))), sway = Math.sin(t * (0.9 + d[2]) + d[3] * 9), shake = late * 0.4 * Math.sin(t * (9 + d[2] * 5) + d[1] * 20);
      const feet = {}; for (const s of 'lr') { const side = s === 'l' ? 1 : -1, a = body.h('foot_' + s); feet[s] = { at: vec(side * (0.1 + 0.03 * d[2]), a.y, (s === 'l') === (d[0] > 0.5) ? -0.1 - 0.16 * late : 0.06), pitch: 0, yaw: side * 9 }; }
      const pelvis = { p: body.h('pelvis').clone().add(vec(0.008 * sway, -0.02 - 0.13 * late, -0.05 * late)), q: turn(Y, (d[3] - 0.5) * 10) };
      const chest = turn(Y, (d[3] - 0.5) * 16).multiply(turn(X, -4 - 9 * raise + 7 * late + 0.6 * sway)), tilt = -(17 + 12 * d[2]) * raise;
      const rest = (s) => ({ ahead: 4 + 2 * sway * (s === 'l' ? 1 : -1), out: 7, bend: 14 }), arms = { l: rest('l'), r: rest('r') }, g = raise;
      const shield = { hand: vec(-0.06, 0.2 + 0.02 * shake, 0.3), pole: vec(-0.8, -0.4, 0.1) }, point = { ahead: 20 + 104 * g, out: 8, bend: 30 - 22 * g, curl: [0.5, 0.05, 1, 1, 1] };
      if (act === 1) arms.r = late > 0.3 ? { ahead: 124 - 60 * late, out: 8, bend: 8 + 80 * late, curl: [0.5, 0.4, 0.8, 1, 1] } : point; if (act === 2 || (late > 0.05 && d[1] > 0.45)) { const k = act === 2 ? Math.max(g, late) : late; arms.r = { ahead: 4 + 92 * k, out: 8 + 14 * k, bend: 14 + 84 * k }; if (k > 0.99) arms.r = shield; } if (act === 3) arms.l = { ahead: 30 + 20 * late, out: 10, bend: 100 };
      body.pose({ pelvis, feet, back: turn(X, -3 * raise), chest, neck: chest.clone().multiply(turn(X, tilt * 0.5 + shake)), head: chest.clone().multiply(turn(Y, (d[0] - 0.5) * 14 + 2 * sway)).multiply(turn(X, tilt * 1.25 + shake)), arms });
      body.push(w.at, w.yaw);
      const q = turn(Y, w.yaw); w.cloak.position.copy(w.at).add(vec(0, -0.13 * late + body.h('neck_01').y - 1.49, 0)); w.cloak.quaternion.copy(q).multiply(turn(X, (-4 - 9 * raise + 7 * late) * 0.6)); w.cloak.scale.set(1, 1, 1);
    }
  };
}
