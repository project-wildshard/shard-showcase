// The spirit from far off: a small running light with a trail on the ground
// behind it, for a lens that comes down to him out of the sky. Never smaller
// than a few pixels, and gone when he can be seen himself.
// option spark: { on: [[frame, 0..1], ...], long: metres of trail }
import * as THREE from 'three';
import { heightAt } from '../../core/ground.js';
import { line } from '../spirit/motion.js';
import { json } from '../grid/files.js';

const N = 72;

export async function spark(root, ctx) {
  const o = ctx.options.spark, { walk } = await json(`${ctx.options.layers}/camera.json`), W = walk[0], long = o.long ?? 46, u = { uOn: { value: 0 } }, add = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };
  const step = [W[1][0] - W[0][0], W[1][2] - W[0][2]], at = (f) => { // before the first frame he came the same way
    if (f < 0) { const x = W[0][0] + step[0] * f, z = W[0][2] + step[1] * f; return [x, heightAt(x, z), z]; }
    const i = Math.min(W.length - 2, Math.floor(f)), k = f - i; return W[i].map((v, c) => v + (W[i + 1][c] - v) * k); };
  const light = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ ...add, uniforms: u,
    vertexShader: 'varying vec2 vP; void main(){ vP=position.xy; vec4 q=viewMatrix*vec4(modelMatrix[3].xyz,1.); float w=max(1.1,length(q.xyz)*.027); q.xyz*=1.-2./length(q.xyz); q.xy+=position.xy*w; gl_Position=projectionMatrix*q; }',
    fragmentShader: '#include <common>\n#include <hub_pars>\nvarying vec2 vP; uniform float uOn; void main(){ if(uHubPass!=0) discard; float d=dot(vP,vP); gl_FragColor=vec4((vec3(1.5,1.02,.55)*exp(-d*46.)*3.+vec3(.40,.72,1.3)*(exp(-d*13.)*.9+exp(-d*4.)*.16))*smoothstep(1.,.6,d)*uOn,1.); }' }));
  const g = new THREE.BufferGeometry(), P = new THREE.Float32BufferAttribute(N * 6, 3), A = new THREE.Float32BufferAttribute(N * 4, 2), ix = []; g.setAttribute('position', P); g.setAttribute('aAt', A);
  for (let i = 0; i < N; i++) for (const e of [0, 1]) A.setXY(i * 2 + e, i / (N - 1), e * 2 - 1); for (let i = 1; i < N; i++) { const b = i * 2; ix.push(b - 2, b - 1, b, b, b - 1, b + 1); } g.setIndex(ix);
  const trail = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...add, uniforms: u, side: THREE.DoubleSide,
    vertexShader: 'attribute vec2 aAt; varying vec2 vA; void main(){ vA=aAt; vec4 q=viewMatrix*vec4(position,1.); q.xyz*=1.-1.2/max(length(q.xyz),2.); gl_Position=projectionMatrix*q; }',
    fragmentShader: '#include <common>\n#include <hub_pars>\nvarying vec2 vA; uniform float uOn; void main(){ if(uHubPass!=0) discard; float e=vA.y*vA.y, a=pow(1.-vA.x,1.7); gl_FragColor=vec4((vec3(.42,.80,1.35)*exp(-e*5.)*1.05+vec3(1.2,.95,.7)*exp(-e*30.)*1.3)*a*uOn*smoothstep(0.,.02,vA.x),1.); }' }));
  for (const m of [light, trail]) { m.frustumCulled = false; m.renderOrder = 8; root.add(m); }
  return (f) => {
    const on = u.uOn.value = line(o.on, f), eye = ctx.camera(f).p; light.visible = trail.visible = on > 0.002; if (on <= 0.002) return;
    const p = at(f), pace = Math.hypot(...step), q = new THREE.Vector3(), side = new THREE.Vector3(); light.position.set(p[0], p[1] + 1.15, p[2]);
    for (let i = 0; i < N; i++) { const a = at(f - i / (N - 1) * long / pace), b = at(f - i / (N - 1) * long / pace - 0.5); q.set(a[0], a[1] + 0.16, a[2]); side.set(a[0] - b[0], 0, a[2] - b[2]).cross(new THREE.Vector3(eye.x - a[0], eye.y - a[1], eye.z - a[2])).normalize().multiplyScalar(Math.max(0.28, q.distanceTo(eye) * 0.0052) * (1 - 0.5 * i / N)); P.setXYZ(i * 2, q.x - side.x, q.y - side.y, q.z - side.z); P.setXYZ(i * 2 + 1, q.x + side.x, q.y + side.y, q.z + side.z); }
    P.needsUpdate = true;
  };
}
