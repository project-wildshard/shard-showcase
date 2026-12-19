// Heaped clouds, marched through once a frame for the shot's own view, then
// laid over the sky by direction. They stand on a level base at 900 m.
import * as THREE from 'three';
import { cell } from '../../core/rng.js';

const S = 80;

/** a repeating box of noise: r billows over broad swells, g b a ever finer cells */
function noiseBox() {
  const data = new Uint8Array(S * S * S * 4);
  const h = (x, y, z, n, s) => cell((((x % n) + n) % n) + (((y % n) + n) % n) * 57 + s * 991, (((z % n) + n) % n) * 131 + s);
  const value = (x, y, z, n, s) => {
    const X = x * n, Y = y * n, Z = z * n, i = Math.floor(X), j = Math.floor(Y), k = Math.floor(Z);
    const f = (t) => t * t * t * (t * (t * 6 - 15) + 10), u = f(X - i), v = f(Y - j), w = f(Z - k), L = (a, b, t) => a + (b - a) * t;
    return L(L(L(h(i, j, k, n, s), h(i + 1, j, k, n, s), u), L(h(i, j + 1, k, n, s), h(i + 1, j + 1, k, n, s), u), v),
      L(L(h(i, j, k + 1, n, s), h(i + 1, j, k + 1, n, s), u), L(h(i, j + 1, k + 1, n, s), h(i + 1, j + 1, k + 1, n, s), u), v), w);
  };
  const points = (n, s) => { const p = new Float32Array(n * n * n * 3); for (let i = 0; i < p.length; i++) p[i] = cell(i, s * 7717 + 3); return p; };
  const P = { 4: points(4, 1), 8: points(8, 2), 16: points(16, 3), 24: points(24, 4) };
  const worley = (x, y, z, n) => {
    const X = x * n, Y = y * n, Z = z * n, i = Math.floor(X), j = Math.floor(Y), k = Math.floor(Z), p = P[n]; let best = 9;
    for (let c = -1; c <= 1; c++) for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
      const q = ((((k + c + n) % n) * n + ((j + b + n) % n)) * n + ((i + a + n) % n)) * 3;
      const dx = i + a + p[q] - X, dy = j + b + p[q + 1] - Y, dz = k + c + p[q + 2] - Z, d = dx * dx + dy * dy + dz * dz;
      if (d < best) best = d;
    }
    return 1 - Math.min(1, Math.sqrt(best));
  };
  for (let k = 0, o = 0; k < S; k++) for (let j = 0; j < S; j++) for (let i = 0; i < S; i++, o += 4) {
    const x = i / S, y = j / S, z = k / S, w4 = worley(x, y, z, 4), w8 = worley(x, y, z, 8), w16 = worley(x, y, z, 16), w24 = worley(x, y, z, 24);
    const swell = value(x, y, z, 4, 1) * 0.5 + value(x, y, z, 8, 2) * 0.3 + value(x, y, z, 16, 3) * 0.2, bill = w4 * 0.625 + w8 * 0.25 + w16 * 0.125;
    data[o] = 255 * Math.min(1, Math.max(0, bill - 0.35 + swell * 0.75)); data[o + 1] = 255 * w8; data[o + 2] = 255 * w16; data[o + 3] = 255 * w24;
  }
  const t = new THREE.Data3DTexture(data, S, S, S);
  t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.needsUpdate = true;
  return t;
}

/** where the heaps stand and how high their tops reach, in metres; repeats every 36 km */
function heaps(r, cover) {
  const n = 1024, size = 36000, top = new Float32Array(n * n).fill(-900), px = size / n;
  const lobe = (cx, cz, R, H) => {
    const m = Math.ceil(R * 1.5 / px), ci = Math.round(cx / px), cj = Math.round(cz / px);
    for (let j = -m; j <= m; j++) for (let i = -m; i <= m; i++) {
      const d = Math.hypot((ci + i) * px - cx, (cj + j) * px - cz) / R, k = (((cj + j) % n + n) % n) * n + ((ci + i) % n + n) % n;
      const y = d < 1 ? H * Math.sqrt(1 - d * d) : -(d - 1) * R * 1.6;
      if (y > top[k]) top[k] = y;
    }
  };
  for (let i = 0, count = Math.round(150 * cover); i < count; i++) {
    const cx = r() * size, cz = r() * size, R = 420 + 1150 * r() ** 1.8, H = Math.min(1500, R * r.range(0.7, 1.15)), turn = r() * 6.28;
    lobe(cx, cz, R, H);
    for (let k = 0, m = r.int(3, 7); k < m; k++) {
      const a = turn + (r() < 0.5 ? 0 : Math.PI) + r.range(-0.7, 0.7), d = R * r.range(0.5, 1.5), q = R * r.range(0.35, 0.75);
      lobe(cx + Math.cos(a) * d, cz + Math.sin(a) * d, q, q * r.range(0.5, 1.1));
    }
  }
  const t = new THREE.DataTexture(top, n, n, THREE.RedFormat, THREE.FloatType);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}

const MARCH = /* glsl */ `
precision highp sampler3D;
varying vec2 vUv; uniform sampler2D tHeap;
#include <common>
#include <hub_pars>
uniform sampler3D tBox; uniform mat4 uView; uniform vec2 uHalf; uniform float uDrift; uniform vec3 uFrom,uLit,uShade; uniform vec2 uShift;
const float LO=900., HI=2900., SPREAD=36000.;
float dens(vec3 p,int fine){
  float h=p.y-LO; if(h<0.||p.y>HI) return 0.;
  vec2 w=p.xz+vec2(uDrift,uDrift*.35)+uShift; float top=texture(tHeap,w/SPREAD).r; if(top<-200.) return 0.;
  vec3 q=vec3(w.x,p.y,w.y);
  float d=min(min((top-h)/470.,1.),h/120.-.2);
  float b=texture(tBox,q*.00037).r; d+=(b-.6)*1.75;
  if(d<-.5) return 0.;
  if(fine>0){ vec4 n=texture(tBox,q*.0017+.3); float e=n.g*.6+n.b*.3+n.a*.1; d+=(e-.5)*.8; }
  if(fine>1){ vec4 m=texture(tBox,q*.0067+.7); d+=((m.g*.6+m.b*.4)-.5)*.3; }
  return clamp(d*1.5,0.,1.);
}
float hg(float c,float g){ return (1.-g*g)/pow(1.+g*g-2.*g*c,1.5)*.0796; }
void main(){
  vec3 d=normalize((uView*vec4((vUv*2.-1.)*uHalf,-1.,0.)).xyz);
  vec3 L=normalize(uSunDir); vec4 res=vec4(0.,0.,0.,1.);
  if(d.y>.012){
    float t0=(LO-uFrom.y)/d.y, t1=min((HI-uFrom.y)/d.y,42000.); t1=min(t1,t0+9000.);
    const int N=170; float dt=(t1-t0)/float(N), t=t0+dt*hubHash(gl_FragCoord.xy); float c=dot(d,L), first=-1.;
    float ph=mix(hg(c,.62),hg(c,-.18),.45)*7.+.35;
    for(int i=0;i<N;i++){
      if(res.a<.01||t>t1) break; vec3 p=uFrom+d*t; float m=dens(p,2);
      if(m>0.){
        if(first<0.) first=t;
        float od=0.; float s=70.; vec3 q=p; for(int k=0;k<6;k++){ q+=L*s; od+=dens(q,k<3?1:0)*s; s*=1.55; }
        float k=.0105; float beer=max(exp(-od*k),exp(-od*k*.22)*.42); float pow1=1.-exp(-m*9.);
        float h=(p.y-LO)/(HI-LO);
        vec3 lit=uLit*beer*ph*mix(.6,1.,pow1)+uShade*(.5+.75*h);
        float a=1.-exp(-m*k*dt*2.4); res.rgb+=res.a*a*lit; res.a*=1.-a;
      }
      t+=dt;
    }
    if(first>0.){ float f=1.-exp(-max(first-2500.,0.)/26000.); res.rgb=mix(res.rgb,hubAir(d)*(1.-res.a),f); }
    // high thin ice cloud, combed along the wind
    float tc=7500./d.y; vec2 w=(uFrom.xz+d.xz*tc)+uDrift*3.; vec2 r=vec2(w.x*.8+w.y*.6,-w.x*.6+w.y*.8);
    float n=hubFbm(vec2(r.x*.00011,r.y*.0005)+hubNoise(r*.0002)*1.2), hi=smoothstep(.5,.95,n)*smoothstep(.45,.7,hubNoise(r*.00007+9.))*.42*smoothstep(.04,.3,d.y);
    res.rgb+=res.a*hi*(uLit*.42+uShade*.5); res.a*=1.-hi;
  }
  float fade=smoothstep(.012,.06,d.y); res=mix(vec4(0.,0.,0.,1.),res,fade);
  gl_FragColor=res;
}`;

export function clouds(scene, ctx) {
  const { look } = ctx, W = 2304, H = 1296;
  const target = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const u = {
    tBox: { value: noiseBox() }, uView: { value: new THREE.Matrix4() }, uHalf: { value: new THREE.Vector2() }, uFrom: { value: new THREE.Vector3() },
    tHeap: { value: heaps(ctx.rng('heaps' + (ctx.options.seed ?? '')), ctx.options.cover ?? look.cloud) }, uDrift: { value: 0 }, uShift: { value: new THREE.Vector2(...(ctx.options.shift ?? [0, 0])) },
    uLit: { value: new THREE.Vector3(...look.cloudLit) }, uShade: { value: new THREE.Vector3(...look.cloudShade) },
  };
  const march = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: u, depthTest: false, depthWrite: false, blending: THREE.NoBlending, fragmentShader: MARCH,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
  }));
  march.frustumCulled = false;
  const studio = new THREE.Scene(); studio.add(march);
  const flat = new THREE.Camera();

  const inv = { value: new THREE.Matrix4() };
  const layer = new THREE.Mesh(new THREE.SphereGeometry(3900, 48, 24), new THREE.ShaderMaterial({
    uniforms: { tCloud: { value: target.texture }, uInv: inv, uHalf: u.uHalf },
    side: THREE.BackSide, depthWrite: false, depthTest: false, // not 'transparent': that would draw it after the land
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.SrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: 'varying vec3 vDir; void main(){ vDir=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }',
    fragmentShader: `varying vec3 vDir; uniform sampler2D tCloud; uniform mat4 uInv; uniform vec2 uHalf;
      void main(){ vec3 v=(uInv*vec4(normalize(vDir),0.)).xyz; vec2 uv=v.xy/max(-v.z,1e-3)/uHalf*.5+.5; gl_FragColor=v.z<0.?texture2D(tCloud,uv):vec4(0.,0.,0.,1.); }`,
  }));
  layer.frustumCulled = false; layer.renderOrder = -800; layer.userData.sky = true;
  scene.add(layer);

  return (f) => {
    if (ctx.sample) return;
    const c = ctx.camera(Math.round(f)), m = new THREE.Matrix4().makeRotationFromQuaternion(c.q), r = ctx.renderer;
    u.uView.value.copy(m); inv.value.copy(m).invert();
    const t = Math.tan(c.fov * Math.PI / 360) * 1.1; u.uHalf.value.set(t * 16 / 9, t);
    u.uFrom.value.copy(c.p); u.uDrift.value = -(ctx.start + f) / 30 * (ctx.options.drift ?? 14);
    const was = r.getRenderTarget();
    r.setRenderTarget(target); r.render(studio, flat); r.setRenderTarget(was);
  };
}
