// The sea of cloud for the wide shots, in place of the module `mist` (whose sea
// is made for a lens near the village): heaped, with shade in its hollows, banks
// that stand higher outside the nine squares, and light only in their gaps.
// options of the grid: sea: { level, glow, lit: [r, g, b], shade: [r, g, b], foot: [a, b], warm }
// (foot: land goes down into the cloud from a to b metres over the level; warm: how much sun is in that mist)
import * as THREE from 'three';
import { hub } from '../../core/chunks.js';
import { STONES } from '../people/score.js';
import { SIGNS } from './stones.js';

const SEA = /* glsl */ `
float billow(vec2 p){ float s=0.,a=.55; for(int i=0;i<5;i++){ float n=2.*hubNoise(p)-1.; s+=a*(1.-sqrt(n*n+.02)); p=mat2(1.62,1.21,-1.21,1.62)*p+5.1; a*=.44; } return s; }
// how far outside the nine squares, 0 at their edge, 1 from 700 m on
float outside(vec2 xz){ vec2 q=abs(xz)-840.; return smoothstep(0.,700.,length(max(q,0.))+min(max(q.x,q.y),0.)); }
float sea(vec2 xz){ vec2 q=xz+vec2(uHubTime*2.2,-uHubTime*1.)*uDrift; float big=hubNoise(q*.0017+4.), mid=hubNoise(q*.0046+9.); float o=outside(xz);
  return (billow(q*.0056)-.6)*(44.+34.*o)+(big-.5)*(30.+170.*o)+(mid-.5)*(16.+50.*o)-26.*(1.-o); }
`;

/** the stones' colours as a 3 x 3 picture laid over the land, so the gaps between two squares have both */
function signs() {
  const a = new Float32Array(36); for (const s of STONES) a.set([...s.color, 1], ((s.cell[1] + 1) * 3 + s.cell[0] + 1) * 4);
  const t = new THREE.DataTexture(a, 3, 3, THREE.RGBAFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}

export function sea(root, ctx) {
  const o = ctx.options.sea ?? {}, level = o.level ?? -66;
  // whatever goes down into this sea takes its colour: the hub's own mist is white
  const lit = o.lit ?? [0.13, 0.127, 0.125], shade = o.shade ?? [0.32, 0.41, 0.61], vec = (v, k) => `vec3(${v.map((x) => (x * k).toFixed(4)).join()})`, C = THREE.ShaderChunk, was = 'uSunCol*.17+mix(uHorizon,uZenith,.45)*.42';
  if (!C.hub_pars.includes(was)) throw new Error('core/chunks.js has changed: the mist has another colour');
  C.hub_pars = C.hub_pars.replace(was, `uSunCol*${vec(lit, o.warm ?? 0.6)}+${vec(shade, 0.86)}`);
  const [high, whole] = o.foot ?? [46, 4]; hub.uFloor.value.set(o.floor ?? 0.8, level + high, level + whole, 0);
  const n = 620, g = new THREE.PlaneGeometry(2, 2, n, n), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const e = (v) => (0.2 * v + 0.8 * v ** 3) * 9000; p.setXYZ(i, e(p.getX(i)), 0, -e(p.getY(i))); }
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: { uLevel: { value: level }, uDrift: { value: o.drift ?? 1 }, uLit: { value: new THREE.Vector3(...lit) }, uShade: { value: new THREE.Vector3(...shade) }, uGlowing: { value: o.glow ?? 1 }, uAir: { value: o.air ?? 0.00024 }, uSigns: SIGNS, tSigns: { value: signs() } },
    vertexShader: `varying vec3 vW; uniform float uLevel,uHubTime,uDrift;
      #include <common>
      ${SEA}
      void main(){ vW=position; vW.y=uLevel+sea(position.xz); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
    fragmentShader: `varying vec3 vW; uniform float uHubTime,uDrift,uLevel,uGlowing,uAir,uSigns; uniform sampler2D tSigns; uniform vec3 uLit,uShade;
      #include <common>
      #include <hub_pars>
      ${SEA}
      void main(){ if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }
        vec2 q=vW.xz; float dist=length(vW-uHubEye), e=7.+dist*.007, h=sea(q); vec3 n=normalize(vec3(h-sea(q+vec2(e,0.)),e*1.1,h-sea(q+vec2(0.,e)))); n.y=abs(n.y);
        // the sun on the heaps, and what they keep from each other: a few steps toward it
        float dark=0.; vec2 s=normalize(uSunDir.xz); float up=uSunDir.y/length(uSunDir.xz); for(int i=1;i<=4;i++){ float d=float(i*i)*11.; dark+=smoothstep(0.,26.,sea(q+s*d)-h-d*up*.8)*.22; }
        float lit=smoothstep(-.15,.95,dot(n,uSunDir))*max(1.-dark,.3)*hubCloudShade(q), top=smoothstep(-34.,40.,h);
        vec3 c=uShade*mix(.7,1.,top)+uSunCol*uLit*lit*(.45+.55*top);
        // light from under the cloud, where the squares part
        vec2 a=abs(q), w=abs(a-281.25); float wide=26.+16.*hubNoise(q*.013); float gap=max(exp(-w.x*w.x/(wide*wide))*smoothstep(870.,780.,a.y),exp(-w.y*w.y/(wide*wide))*smoothstep(870.,780.,a.x));
        gap*=step(.001,uGlowing); c*=1.-(.38+.3*uSigns)*gap*(1.2-top); vec3 own=texture2D(tSigns,q/1687.5+.5).rgb; c+=mix(vec3(.16,.78,.74),own*1.5,uSigns)*gap*uGlowing*(1.25-top)*(.3+1.1*hubNoise(q*.02+vec2(uHubTime*.05,0.)));
        vec3 d=normalize(vW-uHubEye); gl_FragColor=vec4(mix(c,hubAir(d),1.-exp(-max(dist-900.,0.)*uAir)),1.); }`,
  }));
  m.frustumCulled = false; m.name = 'grid-sea'; root.add(m);
}
