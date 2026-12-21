// The thin line of light on the middle of the roads, as the crossings have it
// (../world/border.js), along the four roads round the village and once round
// their roundabouts. option of `wake`: line: [from, there, before]: light races
// out along it between two frames; before that it is there, as bright as before.
import * as THREE from 'three';
import { hub } from '../../core/chunks.js';
import { LAMPS } from '../roads/layout.js';
import { PITCH } from './zones.js';

const RING = 10.75, HALF = PITCH * 1.5, K = PITCH / 2;
export function line(root, ctx, [from, there, before = 0.3], { power = 1, wide = 1 } = {}) {
  const at = [], ahead = [], par = [], ix = [];
  const run = (pts, s) => pts.forEach((p, i) => {
    const q = pts[Math.min(pts.length - 1, i + 1)], r = pts[Math.max(0, i - 1)], l = Math.hypot(q[0] - r[0], q[1] - r[1]);
    for (const e of [-1, 1]) { at.push(p[0], 0.05, p[1]); ahead.push((q[0] - r[0]) / l, 0, (q[1] - r[1]) / l); par.push(s(p, i), e); }
    if (i) { const b = at.length / 3 - 2; ix.push(b - 2, b - 1, b, b, b - 1, b + 1); }
  });
  for (const side of [-1, 1]) for (const z of [false, true]) for (const [a, b] of [[-HALF + RING, -K - RING], [-K + RING, K - RING], [K + RING, HALF - RING]]) {
    const n = Math.round((b - a) / 12); run(Array.from({ length: n + 1 }, (_, i) => { const s = a + (b - a) * i / n; return z ? [side * K, s] : [s, side * K]; }), (p) => Math.abs(z ? p[1] : p[0]));
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) run(Array.from({ length: 49 }, (_, i) => [sx * K + RING * Math.cos(i / 24 * Math.PI), sz * K + RING * Math.sin(i / 24 * Math.PI)]), () => K);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('aAhead', new THREE.Float32BufferAttribute(ahead, 3)); g.setAttribute('aPar', new THREE.Float32BufferAttribute(par, 2)); g.setIndex(ix);
  const u = { uFront: { value: 0 }, uBefore: { value: before }, uPower: { value: power }, uWide: { value: wide }, uMid: { value: new THREE.Matrix4() } }, view = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    // never thinner than a pixel or two, and lifted toward the lens, so that from high up it stays on its road
    vertexShader: 'attribute vec3 aAhead; attribute vec2 aPar; varying vec2 vP; varying float vF; uniform vec3 uHubEye; uniform float uWide; uniform mat4 uMid; void main(){ vec3 v=uHubEye-position; float d=length(v); vF=d; vP=aPar; vec3 s=normalize(cross(aAhead,v)); float w=uWide*max(.28,d*mix(.00135,.0027,smoothstep(450.,1500.,d))); vec4 at=vec4(position+s*aPar.y*w+v/d*min(d*.004,9.),1.), q=projectionMatrix*viewMatrix*at, m=uMid*at; if(q.w>6.&&m.w>6.) q.xy=mix(q.xy/q.w,m.xy/m.w,.7)*q.w; gl_Position=q; }', // it smears less than the road under it, or it would be a wide band at speed
    fragmentShader: `varying vec2 vP; varying float vF; uniform float uFront,uBefore,uPower,uHubTime;
      #include <common>
      #include <hub_pars>
      void main(){ float s=vP.x, x=vP.y, back=uFront-s, on=smoothstep(0.,30.,back), head=back>0.?exp(-back/60.):exp(-back*back/60.);
        float core=exp(-x*x*26.), halo=exp(-x*x*5.)*smoothstep(1.,.6,abs(x)), run=.85+.3*hubNoise(vec2(s*.03-uHubTime*1.2,3.));
        float l=mix(uBefore,1.,on)*run*uPower; vec3 c=vec3(.36,.95,1.2)*(core*1.1+halo*.22)*l+vec3(.7,1.15,1.25)*(core*2.2+halo*.9)*head;
        gl_FragColor=vec4(c,clamp((core*.8+halo*.2)*l,0.,.8)); }` }));
  m.frustumCulled = false; m.renderOrder = 7; m.name = 'road-line'; root.add(m);
  m.onBeforeRender = (r, s, cam) => { u.uMid.value.multiplyMatrices(cam.projectionMatrix, view); m.material.uniformsNeedUpdate = true; };
  return (f) => { const c = ctx.camera(Math.round(f)); view.compose(c.p, c.q, one).invert(); const t = (f - from) / (there - from); u.uFront.value = t <= 0 ? -1e4 : 40 + (HALF + 60) * (0.55 * t + 0.45 * t * t) - 60; };
}

/** the lamps' light from far off: a soft point for each, never so small that it flickers; twinkle 0..1: each breathes on its own, slowly */
export function lampLight(root, power = 1, twinkle = 0) {
  const g = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 2)); g.setAttribute('aAt', new THREE.InstancedBufferAttribute(new Float32Array(LAMPS.flatMap((l) => [l.at[0] + l.reach[0] * 1.75, 8.1, l.at[1] + l.reach[1] * 1.75])), 3)); g.instanceCount = LAMPS.length;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { uPower: { value: power }, uTwinkle: { value: twinkle }, uT: hub.uHubTime }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: 'attribute vec3 aAt; varying vec2 vUv; varying float vK; uniform float uPower,uTwinkle,uT; void main(){ vUv=position.xy; vec4 q=viewMatrix*vec4(aAt,1.); float d=length(q.xyz), w=max(1.1,d*.0042); vK=uPower*min(1.,1.1/w)*smoothstep(1500.,500.,d); float i=float(gl_InstanceID); vK*=1.-uTwinkle*(.5+.5*sin(uT*(1.1+fract(i*.618)*1.6)+i*2.39))*(.6+.4*sin(uT*(2.3+fract(i*.414)*2.)+i)); q.xy+=position.xy*w; gl_Position=projectionMatrix*q; }',
    fragmentShader: 'varying vec2 vUv; varying float vK; void main(){ float d=dot(vUv,vUv); gl_FragColor=vec4(vec3(1.,.78,.46)*(exp(-d*14.)*2.4+exp(-d*4.)*.35)*smoothstep(1.,.5,d)*vK,1.); }' }));
  m.frustumCulled = false; m.renderOrder = 7; m.name = 'lamp-light'; root.add(m);
}
