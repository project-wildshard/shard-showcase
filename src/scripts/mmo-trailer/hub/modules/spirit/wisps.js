// Light that leaves the body, comes to it, or stays in the air where it ran.
// All of it is worked out on the card from where the bones were at any moment,
// so a mote knows the place it left a second ago.
import * as THREE from 'three';
import { V } from './figure.js';
import { OVER, RECIPE } from './look.js';

const RATE = 2; // poses kept a frame
const val = (value) => ({ value });

/** every bone, twice a frame, from frame a to frame b. pose(f) must leave them in figure.body.skeleton */
export class History {
  constructor(figure, pose, a, b) {
    const n = figure.body.bones.length * 16, rows = Math.ceil((b - a) * RATE) + 1, data = new Float32Array(n * rows);
    for (let i = 0; i < rows; i++) { pose(a + i / RATE); data.set(figure.body.skeleton.boneMatrices.subarray(0, n), i * n); }
    const t = this.map = new THREE.DataTexture(data, n / 4, rows, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; this.span = new THREE.Vector3(a, RATE, rows - 1);
  }
  get uniforms() { return { tWas: val(this.map), uWas: val(this.span) }; }
}

const WAS = /* glsl */ `
uniform sampler2D tWas; uniform vec3 uWas; // first frame, rows a frame, last row
mat4 boneRow(int b,int r){ int x=b*4; return mat4(texelFetch(tWas,ivec2(x,r),0),texelFetch(tWas,ivec2(x+1,r),0),texelFetch(tWas,ivec2(x+2,r),0),texelFetch(tWas,ivec2(x+3,r),0)); }
mat4 boneAt(int b,float f){ float r=clamp((f-uWas.x)*uWas.y,0.,uWas.z-.001); int i=int(r); float k=r-float(i); return boneRow(b,i)*(1.-k)+boneRow(b,i+1)*k; }
vec3 skinAt(vec3 p,vec4 ix,vec4 w,float f){ vec4 q=vec4(p,1.); return (w.x*(boneAt(int(ix.x),f)*q)+w.y*(boneAt(int(ix.y),f)*q)+w.z*(boneAt(int(ix.z),f)*q)+w.w*(boneAt(int(ix.w),f)*q)).xyz; }
vec3 dirAt(vec3 n,vec4 ix,vec4 w,float f){ return normalize(w.x*(mat3(boneAt(int(ix.x),f))*n)+w.y*(mat3(boneAt(int(ix.y),f))*n)+w.z*(mat3(boneAt(int(ix.z),f))*n)); }
vec3 swirl(vec3 p,float t){ return vec3(sin(p.y*3.1+t*1.3+p.z*2.)+.5*sin(p.z*7.3-t*2.1),.6*sin(p.x*3.7-t*1.1+p.z*2.9),cos(p.x*2.9+t*1.7+p.y*2.3)+.5*cos(p.y*6.7+t*1.9)); }
`;
// a streak from one place to another, always as wide as it should be to the eye
const STREAK = /* glsl */ `
vec4 streak(vec3 a,vec3 b,vec2 c,float w){ vec3 V=normalize(cameraPosition-a), d=b-a; float L=length(d); vec3 t=L>1e-5?d/L:vec3(0.,1.,0.); vec3 s=cross(t,V); float sl=length(s); s=sl>1e-3?s/sl:vec3(1.,0.,0.);
  vec3 p=mix(a,b,c.y*.5+.5)+s*c.x*w+t*c.y*w; return projectionMatrix*viewMatrix*vec4(p,1.); }
`;
const SOFT = /* glsl */ `float soft(vec2 c){ float d=dot(c,c); return exp(-d*4.)*smoothstep(1.,.6,d); }`;

/** count places on the skin, evenly over it, none on the face: p, n, bones, weights, and how far each is from the heart */
function spots(figure, count, r, bias = () => 1, face = false) {
  const a = V(), b = V(), c = V(), o = { p: new Float32Array(count * 3), n: new Float32Array(count * 3), ix: new Float32Array(count * 4), w: new Float32Array(count * 4), far: new Float32Array(count) }, sum = [], on = []; let total = 0;
  for (const part of [figure.shape.skin, figure.shape.cloth]) { // skin where it shows, cloth elsewhere
    const { p } = part, x = part.attrs.aux.array, f = part.all.index.array, cloth = part === figure.shape.cloth;
    for (let t = 0; t < f.length; t += 3) { const k = f[t]; if (!cloth && !face && x[k * 4 + 3] >= 120) continue; a.fromArray(p, k * 3); b.fromArray(p, f[t + 1] * 3); c.fromArray(p, f[t + 2] * 3); total += b.sub(a).cross(c.sub(a)).length(); sum.push(total); on.push(part, k); }
  }
  for (let i = 0; i < count; i++) {
    let part, k, far; do { const q = r() * total; let lo = 0, hi = sum.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (sum[m] < q) lo = m + 1; else hi = m; } part = on[lo * 2]; k = on[lo * 2 + 1]; far = part.attrs.aux.array[k * 4 + 2] / 255 * 1.6; } while (r() > bias(far));
    for (let j = 0; j < 3; j++) { o.p[i * 3 + j] = part.p[k * 3 + j]; o.n[i * 3 + j] = part.n[k * 3 + j]; } for (let j = 0; j < 4; j++) { o.ix[i * 4 + j] = part.ix[k * 4 + j]; o.w[i * 4 + j] = part.w[k * 4 + j] / 255; } o.far[i] = far;
  }
  return o;
}
function quads(count, attrs) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = count;
  for (const [k, [a, n]] of Object.entries(attrs)) g.setAttribute(k, new THREE.InstancedBufferAttribute(a, n)); return g;
}
const seeds = (count, r) => Float32Array.from({ length: count * 4 }, () => r());
const mesh = (root, g, m, order) => { const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = order; root.add(o); return o; };

/** light drifting off the limbs: born on the skin, let go, carried up and down the wind */
export class Drift {
  constructor(root, figure, history, r, { count = 900, size = 0.0016, life = 1.5, rise = 0.16, wind = [0.22, -0.1], glow = 1, order = 4000 } = {}) {
    const s = spots(figure, count, r, (far) => 0.10 + 0.90 * Math.min(1, far * 1.3) ** 2); this.U = { ...history.uniforms, uF: val(0), uForm: val(9), uLife: val(life), uSize: val(size), uRise: val(rise), uWind: val(new THREE.Vector2(...wind)), uBright: val(glow), uStop: val(1e6) };
    this.mesh = mesh(root, quads(count, { at_: [s.p, 3], n_: [s.n, 3], ix_: [s.ix, 4], w_: [s.w, 4], far_: [s.far, 1], s_: [seeds(count, r), 4] }), new THREE.ShaderMaterial({
      uniforms: this.U, ...OVER, depthWrite: false,
      vertexShader: `#include <common>
        ${WAS}${STREAK}
        attribute vec3 at_,n_; attribute vec4 ix_,w_,s_; attribute float far_; uniform float uF,uForm,uLife,uSize,uRise,uStop; uniform vec2 uWind; varying vec2 vC; varying float vA,vS;
        vec3 fly(vec3 p,vec3 n,vec3 v,float a,float t0){ return p+n*(.004+.05*a*s_.z)+v*(1.-exp(-a*2.6))*.16+vec3(uWind.x,uRise,uWind.y)*(a*.55+a*a*.45)+swirl(p*1.6+s_.w*3.,t0+a)*.035*a; }
        void main(){ float t=uF/30., life=uLife*(.45+.9*s_.x), c=t/life+s_.y, age=fract(c)*life, t0=t-age, f0=t0*30.;
          vec3 p=skinAt(at_,ix_,w_,f0), q=skinAt(at_,ix_,w_,f0-1.), n=dirAt(n_,ix_,w_,f0), v=(p-q)*30.; vec3 b=fly(p,n,v,age,t0), a=fly(p,n,v,max(age-.05,0.),t0);
          float k=age/life; vA=smoothstep(0.,.22,k)*pow(1.-k,1.3)*step(far_,uForm-.1)*step(f0,uStop); vS=s_.z; vC=position.xy; gl_Position=streak(a,b,position.xy,uSize*(.45+1.5*s_.w*s_.w)*(1.-.5*k)); if(vA<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: `#include <common>
        #include <hub_pars>
        varying vec2 vC; varying float vA,vS; uniform float uBright; ${RECIPE}${SOFT}
        void main(){ if(uHubPass!=0) discard; float a=soft(vC)*vA; vec3 c=mix(S_pale,S_gold,step(.45,vS)); gl_FragColor=vec4(c*a*3.6*uBright,a*.5); }`,
    }), order);
  }
  update(f, form = 9) { this.U.uF.value = f; this.U.uForm.value = form; }
}

/**
 * light out of the air into the body. First it draws to the heart, then each mote
 * goes to its own place on the skin and gets there as the body's edge does.
 * core: f => where the fire hangs; form: f => how far the body has come (see figure.js)
 */
export class Gather {
  constructor(root, figure, history, r, { count = 7000, from = 0, gap = 1, size = 0.0022, order = 4001, reach = 2.2, when } = {}) {
    const s = spots(figure, count, r, undefined, true), due = Float32Array.from(s.far, (far, i) => when(far) + (r() - 0.5) * 5), start = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { const a = r() * 6.283, d = reach * (0.25 + 0.75 * r()), h = -0.4 + 1.5 * r() ** 1.4; start.set([Math.cos(a) * d, h, Math.sin(a) * d], i * 3); }
    this.U = { ...history.uniforms, uF: val(0), uSize: val(size), uCore: val(V()), uFrom: val(from), uGap: val(gap) };
    this.mesh = mesh(root, quads(count, { at_: [s.p, 3], n_: [s.n, 3], ix_: [s.ix, 4], w_: [s.w, 4], due_: [due, 1], from_: [start, 3], s_: [seeds(count, r), 4] }), new THREE.ShaderMaterial({
      uniforms: this.U, ...OVER, depthWrite: false,
      vertexShader: `#include <common>
        ${WAS}${STREAK}
        attribute vec3 at_,n_,from_; attribute vec4 ix_,w_,s_; attribute float due_; uniform float uF,uSize,uFrom,uGap; uniform vec3 uCore; varying vec2 vC; varying float vA,vS;
        vec3 way(float f){ // in a wide turn round the heart, slow at first, then drawn in
          float T=34.+26.*s_.x, u=clamp((f-(due_-T))/T,0.,1.), e=u*u*(1.6-.6*u); vec3 goal=skinAt(at_,ix_,w_,max(f,due_-6.)); vec3 rel=from_; float a=(2.2+1.4*s_.y)*(1.-pow(1.-u,1.7))*(s_.z>.2?1.:-1.); rel.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*rel.xz;
          vec3 c=mix(uCore,goal,smoothstep(.55,1.,u)); vec3 p=c+rel*(1.-e)*(1.-.35*u); p+=swirl(p*1.3,f/30.)*.10*(1.-e)*smoothstep(0.,.2,u); return mix(p,goal,smoothstep(.86,1.,u)); }
        void main(){ float T=34.+26.*s_.x, u=(uF-(due_-T))/T; vec3 b=way(uF),a=way(uF-.8); vS=s_.w; vC=position.xy;
          vA=smoothstep(0.,.22,u)*(1.-smoothstep(1.,1.06,u)); float d=length(b-a); gl_Position=streak(a,b,position.xy,uSize*(.35+1.1*s_.w*s_.w)*(1.+.6*smoothstep(.8,1.,u))); vA*=min(1.,.35+uSize*9./(d+uSize*9.))*smoothstep(.35,1.3,distance(cameraPosition,b)); if(vA<=0.||u>1.06) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: `#include <common>
        #include <hub_pars>
        varying vec2 vC; varying float vA,vS; ${RECIPE}${SOFT}
        void main(){ if(uHubPass!=0) discard; float a=soft(vC)*vA; vec3 c=mix(S_gold,S_pale,step(.78,vS)); gl_FragColor=vec4(c*a*3.4,a*.6); }`,
    }), order);
  }
  update(f, core) { this.U.uF.value = f; this.U.uCore.value.copy(core); }
}

/** the paths that chosen bones took through the air, as thin lines of light that stay */
export class Trails {
  constructor(root, history, figure, r, { bones = ['hand_l', 'hand_r', 'foot_l', 'foot_r', 'spine_03', 'head'], last = 90, steps = 120, width = 0.02, glow = 1, order = 3990, hue = 0.5, least = 0.0011, ground } = {}) {
    const g = new THREE.BufferGeometry(), at = [], b = [], seed = [], idx = []; let k = 0;
    bones.forEach((name) => { const i = figure.body.bones.indexOf(name), s = r(); for (let j = 0; j <= steps; j++) for (const e of [-1, 1]) { at.push(e, j / steps, 0); b.push(i, ...figure.body.h(name).toArray()); seed.push(s); if (j < steps && e < 0) idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); k++; } });
    g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('b_', new THREE.Float32BufferAttribute(b, 4)); g.setAttribute('s_', new THREE.Float32BufferAttribute(seed, 1)); g.setIndex(idx);
    this.U = { ...history.uniforms, uF: val(0), uLast: val(last), uWidth: val(width), uBright: val(glow), uStart: val(0), uHue: val(hue), uLeast: val(least), uWorld: val(new THREE.Vector4(1, 1, 1, 0)) };
    this.mesh = mesh(root, g, new THREE.ShaderMaterial({
      uniforms: this.U, ...OVER, depthWrite: false, side: THREE.DoubleSide, polygonOffset: !!ground, polygonOffsetFactor: -3, polygonOffsetUnits: -60, defines: ground ? { GROUND: 1 } : {}, // ground: it lies on the land, as light thrown there
      vertexShader: `#include <common>
        ${WAS}
        attribute vec4 b_; attribute float s_; uniform float uF,uLast,uWidth,uStart,uLeast; varying float vU,vE,vK,vT;
        vec3 at(float f,float age){ vec3 p=(boneAt(int(b_.x),f)*vec4(b_.yzw,1.)).xyz; float a=age/30.; return p+swirl(p*.8+s_*5.,f/30.)*.10*a+vec3(0.,.10*a,0.); }
        void main(){ float age=position.y*position.y*min(uLast,max(uF-uStart,.01)), f=uF-age; vec3 p=at(f,age),q=at(f-.5,age+.5); vec3 t=p-q; float L=length(t); t=L>1e-4?t/L:vec3(0.,0.,1.);
          #ifdef GROUND
            p.y=.06; t=normalize(vec3(t.x,0.,t.z)+1e-5); vec3 s=vec3(t.z,0.,-t.x);
          #else
            vec3 s=cross(t,normalize(cameraPosition-p));
          #endif
          float sl=length(s); s=sl>1e-3?s/sl:vec3(0.); vT=position.y; vU=age/uLast; vE=position.x; vK=smoothstep(.004,.05,L); float wide=max(uWidth,uLeast*distance(cameraPosition,p)); // never thinner than the eye can follow
          gl_Position=projectionMatrix*viewMatrix*vec4(p+s*position.x*wide*(1.-.4*vU),1.); }`,
      fragmentShader: `#include <common>
        #include <hub_pars>
        varying float vU,vE,vK,vT; uniform float uBright,uHue,uF,uStart; uniform vec4 uWorld; ${RECIPE}
        void main(){ if(uHubPass!=0) discard; float a=exp(-vE*vE*5.)*vK*pow(max(1.-vU,0.),1.2)*smoothstep(1.,.9,vT);
          #ifdef GROUND
            a=(a*smoothstep(0.,.3,vT)-.0067)*smoothstep(1.,.6,vT)*smoothstep(16.,46.,uF-uStart); if(a<=0.) discard; // too short at first to be more than a box
          #endif
          vec3 c=mix(mix(S_body*1.5,S_rose,uHue),mix(S_pale,S_gold,uHue),exp(-vU*3.2)); c=mix(c,max(c.r,max(c.g,c.b))*uWorld.rgb*(1.+.35*exp(-vU*9.)),uWorld.a); gl_FragColor=vec4(c*a*3.*uBright,a*.55*uBright); }`,
    }), order);
  }
  update(f) { this.U.uF.value = f; }
}
