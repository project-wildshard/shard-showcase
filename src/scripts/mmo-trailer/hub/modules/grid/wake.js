// The world wakes, in three beats: each god's colour runs over its own land, one
// god after another; a column of light stands up over the village; and from there
// light races along the gaps, where the borders are. option wake: { gods: [first
// frame, frames between two], column: [up, gone], high: metres of it, breathe: [how much, frames] (the column, slowly), twinkle: 0..1 (the lamps), borders: [from, there, gone],
// line: [from, there] (along the roads' middle, ./line.js), lamps: their light from far,
// wisps: [from, full, till, gone] } (thin cloud just under the lens: speed, and a calm place for words)
import * as THREE from 'three';
import { smooth } from '../../core/rng.js';
import { STONES } from '../people/score.js';
import { lampLight, line } from './line.js';
import { PITCH } from './zones.js';

// the order is a walk round the village, from the far corner to the near one
const ORDER = ['cratefall', 'pine-hollow', 'mossgate', 'signal-dunes', 'nalati', 'brasscap', 'driftwood', 'sky-reach'], LONG = 26;
/** one wave: rgb, and how far from the square's middle it is, in metres; shared by the panes (panes.js) */
export const waves = Object.fromEntries(STONES.map((s) => [s.zone, { colour: new THREE.Vector3(...s.color), at: new THREE.Vector2(-1, 0) }]));
export const GLINT = /* glsl */ `
uniform vec3 uWaveCol; uniform vec2 uWave;
vec3 glint(vec3 col,vec2 q){ if(uWave.y<=0.) return col; float d=length(q)-uWave.x, ring=exp(-d*d/(d>0.?200.:4200.)), line=exp(-d*d/90.); float l=dot(col,vec3(.3,.59,.11)); return mix(col,uWaveCol*uWaveCol*(l*2.+.16),ring*uWave.y*.55)+(uWaveCol+.25)*line*uWave.y*.42; }`;

const glow = { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };

export function wake(root, ctx, o) {
  const live = [];
  if (o.gods) live.push((f) => { ORDER.forEach((zone, i) => { const t = (f - o.gods[0] - i * o.gods[1]) / LONG; waves[zone].at.set(40 + 360 * Math.max(t, 0) ** 0.8, smooth(0, 0.12, t) * (1 - smooth(0.45, 1, t))); }); });
  if (o.column) {
    const u = { uOn: { value: 0 }, uUp: { value: 0 } }, high = o.high ?? 620, wide = 90, g = new THREE.PlaneGeometry(wide, high).translate(0, high / 2, 0);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...glow, uniforms: u,
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; vec2 s=normalize(vec2(cameraPosition.z,-cameraPosition.x)); gl_Position=projectionMatrix*viewMatrix*vec4(s.x*position.x,position.y,s.y*position.x,1.); }',
      fragmentShader: `varying vec2 vUv; uniform float uOn,uUp,uHubTime;
        #include <common>
        #include <hub_pars>
        void main(){ float x=(vUv.x-.5)*${wide}., y=vUv.y*${high}.; float w=5.+y*.012, core=exp(-x*x/(w*w)), halo=exp(-x*x/(w*w*16.))*smoothstep(45.,20.,abs(x));
          float up=smoothstep(uUp,uUp-120.,y)*pow(1.-vUv.y,1.3), run=.7+.6*hubNoise(vec2(x*.12,y*.02-uHubTime*3.)), foot=exp(-y/26.);
          gl_FragColor=vec4((vec3(1.,.93,.76)*core*1.5+vec3(1.,.74,.36)*halo*(.28+foot*.5))*up*run*uOn,1.); }` }));
    m.frustumCulled = false; m.renderOrder = 8; m.name = 'column'; root.add(m);
    live.push((f) => { u.uUp.value = 760 * smooth(o.column[0], o.column[0] + 16, f); u.uOn.value = (1 - smooth(o.column[1] - 34, o.column[1], f)) * (o.breathe ? 1 - o.breathe[0] * (0.5 - 0.5 * Math.cos(2 * Math.PI * f / o.breathe[1])) : 1); m.visible = f > o.column[0] && f < o.column[1]; });
  }
  if (o.borders) {
    // two lines each way; s runs along the line, 0 where it passes the village's middle
    const at = [], par = [], ix = [], half = PITCH * 1.5 - 10, n = 120, low = -50, top = 62;
    for (const [ax, side] of [[0, -1], [0, 1], [1, -1], [1, 1]]) for (let i = 0, base = at.length / 3; i <= n; i++) {
      const s = (i / n * 2 - 1) * half, k = side * PITCH / 2; for (const y of [low, top]) { at.push(ax ? k : s, y, ax ? s : k); par.push(s, y, ax * 4 + side); }
      if (i) { const b = base + i * 2; ix.push(b - 2, b - 1, b, b, b - 1, b + 1); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('aPar', new THREE.Float32BufferAttribute(par, 3)); g.setIndex(ix);
    const u = { uFront: { value: 0 }, uStay: { value: 0 } };
    // over white cloud light that only adds is not seen: this one also covers
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...glow, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: u,
      vertexShader: 'attribute vec3 aPar; varying vec3 vP,vW; void main(){ vP=aPar; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 vP,vW; uniform float uFront,uStay,uHubTime;
        #include <common>
        #include <hub_pars>
        void main(){ float s=abs(vP.x), back=uFront-s, y=vP.y; float head=back>0.?exp(-back/70.):exp(-back*back/60.), on=smoothstep(0.,30.,back);
          float ray=.35+1.1*hubNoise(vec2(vP.x*.05,uHubTime*.8+vP.z*5.))*hubNoise(vec2(vP.x*.013+9.,uHubTime*.5+vP.z)), high=16.+40.*head+16.*ray, up=smoothstep(high,-20.,y)*smoothstep(-50.,-18.,y);
          // seen along its edge a curtain is a hard line: there it is not drawn
          vec2 v=normalize(vW.xz-uHubEye.xz); up*=smoothstep(.04,.30,abs(vP.z<2.?v.y:v.x));
          float go=min(uStay*2.,1.), body=on*uStay*(.35+.65*ray)*up; vec3 c=vec3(.05,.62,.72)*body+(vec3(.5,1.,1.)*.9+.5)*head*up*go;
          gl_FragColor=vec4(c,clamp(body*.85+head*up*go*.6,0.,.9))*smoothstep(${(half + 2).toFixed(1)},${(half - 90).toFixed(1)},s); }` }));
    m.frustumCulled = false; m.renderOrder = 7; m.name = 'borders'; root.add(m);
    const [from, there, gone] = o.borders; live.push((f) => { const t = (f - from) / (there - from); u.uFront.value = -20 + (half + 60) * (t < 0 ? 0 : 0.55 * t + 0.45 * t * t); u.uStay.value = 1 - 0.82 * smooth(there, gone, f); m.visible = f > from; });
  }
  if (o.line) live.push(line(root, ctx, o.line, o));
  if (o.lamps) lampLight(root, o.lamps, o.twinkle);
  if (o.wisps) {
    // one sheet, moved along the line of sight by a different amount in every sub-sample: its pattern stands still, and what stands through it has no hard cut
    const under = 92, u = { uOn: { value: 0 }, uAt: { value: new THREE.Vector3() } }, [a, b, c, d] = o.wisps;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ ...glow, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: u,
      vertexShader: `varying vec3 vW; uniform vec3 uAt; uniform float uHubSeed; void main(){ vec3 p=position-vec3(0.,${under}.,0.); vW=p+uAt; gl_Position=projectionMatrix*viewMatrix*vec4(uAt+p*(.45+1.1*uHubSeed),1.); }`,
      fragmentShader: `varying vec3 vW; uniform float uOn,uHubTime;
        #include <common>
        #include <hub_pars>
        void main(){ float d=length(vW.xz-uHubEye.xz), n=hubFbm(vW.xz*.011+3.), n2=hubFbm(vW.xz*.004+8.);
          float a=smoothstep(330.,120.,d)*(.26+.64*smoothstep(.32,.68,n)*smoothstep(.25,.6,n2))*uOn; a=min(a,.86);
          gl_FragColor=vec4((uSunCol*.12+mix(uHorizon,uZenith,.5)*.40)*a,a); }` }));
    m.frustumCulled = false; m.renderOrder = 9; m.name = 'wisps'; root.add(m);
    // under the lens of this frame, not of each sample: the cloud stands still while the lens moves on
    live.push((f) => { u.uAt.value.copy(ctx.camera(Math.round(f)).p); u.uOn.value = smooth(a, b, f) * (1 - smooth(c, d, f)); m.visible = f > a && f < d; });
  }
  return (f) => { for (const l of live) l(f); };
}
