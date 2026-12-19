// Three sheets of glass on the way down. Each is cut into its pieces from the
// start, the way glass breaks: long cracks out from where you hit it, short ones
// round it. Whole, you see only its edge and the sky in it. Broken, the pieces
// turn, flash, bend what is behind them, and drift up past you.
import * as THREE from 'three';
import { paneAt, PANES } from './score.js';
import { SKY_WORLD } from './sky.js';

const HALF = 3.1, RINGS = [0.13, 0.30, 0.55, 0.90, 1.4, 2.1];

/** a fan of triangles for every piece; `rim` is 0 on its edge */
function cut(r) {
  const P = [], C = [], K = [], SPOKES = 11, at = [...Array(SPOKES)].map((_, j) => (j + (r() - 0.5) * 0.8) / SPOKES * 2 * Math.PI);
  const corner = [...Array(SPOKES)].map((_, j) => { // each long crack wanders a little on its way out
    const pts = RINGS.map((q, k) => { const a = at[j] + (r() - 0.5) * 0.10 * k, d = q * (0.72 + 0.56 * r()); return [Math.cos(a) * d, Math.sin(a) * d]; });
    const a = at[j], d = HALF / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); pts.push([Math.cos(a) * d, Math.sin(a) * d]); return pts;
  });
  const piece = (pts) => {
    const c = [0, 1].map((k) => pts.reduce((s, p) => s + p[k], 0) / pts.length), n = [r(), r(), r(), r()];
    let rim = 9; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]) + 1e-6; rim = Math.min(rim, Math.abs((q[0] - p[0]) * (p[1] - c[1]) - (q[1] - p[1]) * (p[0] - c[0])) / l); });
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; for (const [v, e] of [[c, rim], [p, 0], [q, 0]]) { P.push(v[0], v[1], e); C.push(c[0], c[1]); K.push(...n); } });
  };
  for (let j = 0; j < SPOKES; j++) {
    const a = corner[j], b = corner[(j + 1) % SPOKES]; piece([[0, 0], a[0], b[0]]);
    for (let k = 0; k < RINGS.length; k++) {
      const outer = [a[k + 1], b[k + 1]]; // the sheet's own corner, where one lies between two cracks
      if (k === RINGS.length - 1) { const x = Math.sign(a[k + 1][0] + b[k + 1][0]) * HALF, y = Math.sign(a[k + 1][1] + b[k + 1][1]) * HALF; if (Math.abs(Math.abs(a[k + 1][0]) - HALF) < 1e-4 !== Math.abs(Math.abs(b[k + 1][0]) - HALF) < 1e-4) outer.splice(1, 0, [x, y]); }
      if (r() < 0.5 && outer.length === 2) { if (r() < 0.5) { piece([a[k], a[k + 1], b[k + 1]]); piece([a[k], b[k + 1], b[k]]); } else { piece([a[k], a[k + 1], b[k]]); piece([b[k], a[k + 1], b[k + 1]]); } } else piece([a[k], ...outer, b[k]]);
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('mid', new THREE.Float32BufferAttribute(C, 2)); g.setAttribute('dice', new THREE.Float32BufferAttribute(K, 4)); return g;
}

const VERT = /* glsl */ `
#include <common>
attribute vec2 mid; attribute vec4 dice; uniform mat4 uPaneM; uniform float uS; uniform vec2 uLens; varying vec3 vN,vW; varying vec4 vDice; varying float vRim,vR,vOut;
mat3 turnBy(vec3 a,float t){ float c=cos(t), s=sin(t), k=1.-c; return mat3(c+a.x*a.x*k,a.y*a.x*k+a.z*s,a.z*a.x*k-a.y*s,a.x*a.y*k-a.z*s,c+a.y*a.y*k,a.z*a.y*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,c+a.z*a.z*k); }
void main(){
  float r=length(mid), u=max(0.,uS-r*.55); vec2 away=mid/max(r,1e-3); // the far pieces let go later
  vec3 ax=normalize(vec3(dice.xy-.5,(dice.z-.5)*.5)+1e-3); float heavy=clamp(r*.5,0.,1.); mat3 R=turnBy(ax,u*(.10+.34*dice.w)*mix(1.,.45,heavy)+.10*min(u,1.));
  vec3 p=R*vec3(position.xy-mid,0.); float drift=.038+.11*dice.x*dice.x; // you knock them along with you, and then gain on them
  p.xy+=mid+away*(.16*(1.-exp(-u*.5))+u*(.014+.040*dice.y)); p.z+=u*drift;
  { vec2 d=p.xy-uLens; float l=length(d)+1e-3; p.xy=uLens+d/l*sqrt(l*l+.20*min(u*.25,1.)); } // none of them through your eye
  vec4 w=uPaneM*vec4(p,1.); vW=w.xyz; vN=mat3(uPaneM)*R[2]; vDice=dice; vRim=position.z; vR=length(position.xy); vOut=max(abs(position.x),abs(position.y)); gl_Position=projectionMatrix*viewMatrix*w; }`;
const HEAD = /* glsl */ `varying vec3 vN,vW; varying vec4 vDice; varying float vRim,vR,vOut; uniform float uS,uShow; uniform vec3 uFrom;
float cracked(){ return smoothstep(.5,0.,vR-(uS+1.4)*2.6); } // how far the cracks have run`;

export function glass(root, ctx, U) {
  const r = ctx.rng('glass'), bend = new THREE.WebGLRenderTarget(16, 9, { type: THREE.HalfFloatType, depthBuffer: false }), aside = new THREE.Scene();
  const panes = PANES.map(() => {
    const g = cut(r), own = { uPaneM: { value: new THREE.Matrix4() }, uS: { value: 0 }, uShow: { value: 0 }, uFrom: { value: new THREE.Vector3() }, uLens: { value: new THREE.Vector2() } };
    const blend = { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor };
    const seen = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...blend, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { ...U, ...own }, vertexShader: VERT, fragmentShader: /* glsl */ `
      #include <common>
      #include <hub_pars>
      ${SKY_WORLD}
      ${HEAD}
      void main(){ if(uHubPass!=0) discard; vec3 v=normalize(uFrom-vW), n=normalize(vN); if(dot(n,v)<0.) n=-n; float nv=dot(n,v), k=cracked();
        vec3 wob=vec3(hubNoise3(vW*3.+vDice.xyz*9.),hubNoise3(vW*3.+7.),hubNoise3(vW*3.+15.))-.5; vec3 m=normalize(n+wob*.05); vec3 up=reflect(-v,m); float f=.045+.955*pow(1.-nv,5.);
        float px=fwidth(vRim)*.7+.0012; float edge=k*(exp(-vRim/(.0022+px*.8))*min(1.,.0032/(.0022+px*.4))+.07*exp(-vRim/.03))*smoothstep(.0,.5,vR+.12)*(1.+1.1*smoothstep(1.,4.,uS)); float border=exp(-max(${HALF.toFixed(1)}-vOut,0.)/(.030+px));
        vec3 sun=uSunC*pow(max(dot(up,uSunD),0.),60.)*.9*smoothstep(1.,4.,uS); vec3 sky=min(clearSky(up),vec3(1.1)); // a loose piece flashes as it turns; the whole sheet does not
        vec3 rim=mix(vec3(.50,.95,.92),vec3(1.1,1.,.82),vDice.y)*(.55+.75*vDice.z);
        vec3 c=sky*f*1.4+sun+rim*edge*1.15+vec3(.70,1.,.97)*border*.95+vec3(.02,.035,.035); float a=clamp(f+edge*.55+border*.5+.05,0.,1.);
        gl_FragColor=vec4(c,a)*uShow; }` }));
    seen.frustumCulled = false; seen.renderOrder = 10; root.add(seen);
    const shift = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...blend, blendDst: THREE.OneFactor, depthTest: false, uniforms: own, vertexShader: VERT, fragmentShader: /* glsl */ `
      ${HEAD}
      void main(){ vec3 n=normalize(vN); n=mat3(viewMatrix)*n; if(n.z<0.) n=-n; float k=cracked()*uShow; float loose=smoothstep(0.,2.,uS); float lip=exp(-vRim/.03);
        gl_FragColor=vec4((n.xy*.16*loose+(vDice.xy-.5)*.035*k+(vDice.zw-.5)*.12*lip*k),0.,0.); }` }));
    shift.frustumCulled = false; aside.add(shift); return { own, seen, shift };
  });
  let any = false;
  return {
    bend: bend.texture,
    update(f) { any = false; panes.forEach(({ own, seen, shift }, i) => { const p = paneAt(i, f); seen.visible = shift.visible = p.on; any ||= p.on; own.uS.value = p.s; own.uShow.value = p.show; own.uPaneM.value.copy(p.m); own.uLens.value.set(...p.lens); }); },
    draw(gl, eye) {
      const was = gl.getRenderTarget(), w = (was?.width ?? 1920) >> 1, h = (was?.height ?? 1080) >> 1; if (bend.width !== w) bend.setSize(w, h);
      panes.forEach(({ own }) => own.uFrom.value.setFromMatrixPosition(eye.matrixWorld));
      gl.setRenderTarget(bend); gl.setClearColor(0, 0); gl.clear(true, false, false); if (any) gl.render(aside, eye); gl.setRenderTarget(was);
    },
  };
}
