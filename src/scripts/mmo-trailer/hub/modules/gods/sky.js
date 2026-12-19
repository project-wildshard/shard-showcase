// The sky the gods stand in: cloud behind them, cloud in front of them, and
// light between. Both clouds are marched once a frame for the shot's own view
// and laid on by direction, so the lens can swing without smearing them.
//   -950 sky and far cloud   -900 the gods   -850 near cloud   -800 light
import * as THREE from 'three';
import { hub } from '../../core/chunks.js';
import { cell } from '../../core/rng.js';

const S = 72;
/** a repeating box: r swells, g b a billows of finer and finer cells */
function box() {
  const data = new Uint8Array(S * S * S * 4), wrap = (i, n) => ((i % n) + n) % n;
  const h = (x, y, z, n, s) => cell(wrap(x, n) + wrap(y, n) * 61 + s * 733, wrap(z, n) * 137 + s);
  const f = (t) => t * t * t * (t * (t * 6 - 15) + 10), L = (a, b, t) => a + (b - a) * t;
  const value = (x, y, z, n, s) => { const X = x * n, Y = y * n, Z = z * n, i = Math.floor(X), j = Math.floor(Y), k = Math.floor(Z), u = f(X - i), v = f(Y - j), w = f(Z - k);
    return L(L(L(h(i, j, k, n, s), h(i + 1, j, k, n, s), u), L(h(i, j + 1, k, n, s), h(i + 1, j + 1, k, n, s), u), v), L(L(h(i, j, k + 1, n, s), h(i + 1, j, k + 1, n, s), u), L(h(i, j + 1, k + 1, n, s), h(i + 1, j + 1, k + 1, n, s), u), v), w); };
  const P = {}; for (const n of [5, 10, 20]) { P[n] = new Float32Array(n * n * n * 3); for (let i = 0; i < P[n].length; i++) P[n][i] = cell(i, n * 7717 + 3); }
  const worley = (x, y, z, n) => { const X = x * n, Y = y * n, Z = z * n, i = Math.floor(X), j = Math.floor(Y), k = Math.floor(Z), p = P[n]; let best = 9;
    for (let c = -1; c <= 1; c++) for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = ((wrap(k + c, n) * n + wrap(j + b, n)) * n + wrap(i + a, n)) * 3, dx = i + a + p[q] - X, dy = j + b + p[q + 1] - Y, dz = k + c + p[q + 2] - Z, d = dx * dx + dy * dy + dz * dz; if (d < best) best = d; }
    return 1 - Math.min(1, Math.sqrt(best)); };
  for (let k = 0, o = 0; k < S; k++) for (let j = 0; j < S; j++) for (let i = 0; i < S; i++, o += 4) { const x = i / S, y = j / S, z = k / S;
    data[o] = 255 * (value(x, y, z, 4, 1) * 0.55 + value(x, y, z, 8, 2) * 0.3 + value(x, y, z, 16, 3) * 0.15); data[o + 1] = 255 * worley(x, y, z, 5); data[o + 2] = 255 * worley(x, y, z, 10); data[o + 3] = 255 * worley(x, y, z, 20); }
  const t = new THREE.Data3DTexture(data, S, S, S); t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.needsUpdate = true; return t;
}

const PARS = /* glsl */ `
precision highp sampler3D;
varying vec2 vUv; uniform sampler3D tBox; uniform mat4 uView; uniform vec2 uHalf; uniform vec3 uFrom,uSunAt,uLit,uShade,uHigh,uLow,uHot; uniform float uT,uGloom,uVeil,uStorm;
uniform vec4 uEye[8]; uniform vec3 uTint[8]; uniform vec4 uFace[8]; uniform vec2 uHalo[8];
#include <common>
vec3 look(){ return normalize((uView*vec4((vUv*2.-1.)*uHalf,-1.,0.)).xyz); }
vec3 spin(vec3 p){ float a=uT*.0045*(1.+.4*uGloom); float c=cos(a),s=sin(a); return vec3(p.x*c-p.z*s,p.y-uT*9.,p.x*s+p.z*c); }
float billow(vec3 p,float sc,int fine){ vec3 q=p/sc; vec4 a=texture(tBox,q); float d=a.r*.5+a.g*.5; if(fine>0){ vec4 b=texture(tBox,q*3.1+.31); d+=(b.g*.5+b.b*.5-.45)*.34; if(fine>1){ vec4 c=texture(tBox,q*9.7+.7); d+=(c.b*.6+c.a*.4-.45)*.15; } } return d; }
float hg(float c,float g){ return (1.-g*g)/pow(1.+g*g-2.*g*c,1.5)*.0796; }
`;

// open sky, then towers of cloud 5 to 13 km off, broken open overhead where the light comes from
const BACK = /* glsl */ `${PARS}
float dens(vec3 p,int fine){ vec3 d=normalize(p); float up=acos(clamp(dot(d,uSunAt),-1.,1.)); vec3 q=spin(p); float n=billow(q*vec3(1.,1.25,1.),7600.,fine);
  float hole=smoothstep(.62,.1,up+.35*(hubNoise3(q/2600.)-.5)); float thr=mix(mix(.62,.43,uStorm),.36,uGloom)+hole*mix(.2,.12,uGloom)-.1*smoothstep(.45,.0,d.y);
  return clamp((n-thr)*4.2,0.,1.); }
void main(){ vec3 d=look(); float sd=max(dot(d,uSunAt),0.); float up=max(d.y,0.);
  vec3 sky=mix(uLow,uHigh,1.-pow(1.-up,2.4)); sky+=uHot*(pow(sd,5.)*.16+pow(sd,26.)*.42+pow(sd,320.)*2.4);
  vec3 res=vec3(0.); float T=1.; const int N=76; float a=5200.,b=13500.,dt=(b-a)/float(N),t=a+dt*hubHash(gl_FragCoord.xy); float c=dot(d,uSunAt); float ph=hg(c,.7)*5.5+hg(c,-.1)*3.4+.22;
  for(int i=0;i<N;i++){ if(T<.01) break; vec3 p=uFrom*0.+d*t; float m=dens(p,2); if(m>0.){ float od=0.,s=150.; vec3 q=p; for(int k=0;k<5;k++){ q+=uSunAt*s; od+=dens(q,k<2?1:0)*s; s*=1.6; }
      float beer=max(exp(-od*.0034),exp(-od*.0008)*.3); vec3 lit=uLit*beer*ph+uShade*(.42+.5*up)*(.7+.6*(1.-m)); float f=1.-exp(-m*dt*.0021); res+=T*f*lit; T*=1.-f; } t+=dt; }
  vec3 c2=res+sky*T; float hz=exp(-up*7.); c2=mix(c2,uLow*(1.+.35*pow(sd,2.)),hz*.62);
  // bright cloud behind each head, with a breath of its own colour in it: that is what draws the outline
  vec3 glow=vec3(0.); float h=0.; for(int k=0;k<8;k++){ float an=acos(clamp(dot(d,uFace[k].xyz),-1.,1.)); float g=exp(-an*an*14.); h=max(h,g*uHalo[k].x); glow+=uTint[k]*uHalo[k].y*exp(-an*an*20.); }
  float lum=dot(c2,vec3(.3,.5,.2)); c2=mix(c2,uLit*(.42+.42*lum),h*.72); c2+=glow*(.4+.6*lum); gl_FragColor=vec4(c2,1.); }`;

// scraps and banks 0.9 to 2.9 km off, thick round the waist of the gods, parting before an open eye
const FRONT = /* glsl */ `${PARS}
float dens(vec3 p,int fine){ vec3 d=normalize(p); vec3 q=spin(p*1.); q.xz+=uT*vec2(26.,11.); float n=billow(q*vec3(1.,1.5,1.),2900.,fine);
  float el=asin(clamp(d.y,-1.,1.)); float bank=smoothstep(.5,.16,el), open=smoothstep(.95,1.35,el);
  float thr=.645-.155*bank*uVeil+.07*open+.05*smoothstep(.3,.6,el)+.2*(1.-uVeil)-.01*uGloom; float ragged=(hubNoise3(q/520.)-.5)*.07+(hubNoise3(q/190.)-.5)*.025; for(int i=0;i<8;i++){ float g=dot(d,uFace[i].xyz)+ragged; thr+=uFace[i].w*smoothstep(.9,.995,g); }
  return clamp((n-thr)*3.6,0.,1.); }
void main(){ vec3 d=look(); if(d.y<-.06){ gl_FragColor=vec4(0.,0.,0.,1.); return; }
  vec3 res=vec3(0.); float T=1.; const int N=60; float a=900.,b=2900.,dt=(b-a)/float(N),t=a+dt*hubHash(gl_FragCoord.xy+7.); float c=dot(d,uSunAt); float ph=hg(c,.72)*4.2+hg(c,-.1)*2.2+.2;
  for(int i=0;i<N;i++){ if(T<.02) break; vec3 p=d*t; float m=dens(p,2); if(m>0.){ float od=0.,s=70.; vec3 q=p; for(int k=0;k<4;k++){ q+=uSunAt*s; od+=dens(q,k<2?1:0)*s; s*=1.7; }
      float beer=max(exp(-od*.006),exp(-od*.0014)*.32); vec3 lit=uLit*beer*ph*mix(1.15,.72,uGloom)+uShade*(.36+.4*d.y);
      for(int k=0;k<8;k++){ if(uEye[k].w<=.001) continue; vec3 e=uEye[k].xyz-p; float r=length(e); float g=dot(e/r,d); lit+=uTint[k]*uEye[k].w*(.008+.75*pow(max(g,0.),18.))*(1400.*1400.)/(r*r+500.*500.); }
      float f=1.-exp(-m*dt*.0046); res+=T*f*lit; T*=1.-f; } t+=dt; }
  float low=smoothstep(-.06,.05,d.y); gl_FragColor=vec4(res*low,mix(1.,T,low)); }`;

// light that comes round the gods: the bright of the sky behind them, smeared away from its middle; and beams out of each eye
const SHAFT = /* glsl */ `${PARS}
uniform sampler2D tBack,tShape; uniform mat4 uInv; uniform float uBeam;
vec2 at(vec3 d){ vec3 v=(uInv*vec4(d,0.)).xyz; return v.xy/max(-v.z,1e-3)/uHalf*.5+.5; }
void main(){ vec3 d=look(); vec3 v=(uInv*vec4(uSunAt,0.)).xyz; float on=smoothstep(.02,.3,-v.z); vec3 c=vec3(0.);
  if(on>0.){ vec2 s=at(uSunAt); float j=hubHash(gl_FragCoord.xy); vec2 to=(s-vUv); float w=0.; for(int i=0;i<52;i++){ float k=(float(i)+j)/52.; vec2 q=vUv+to*k*.9; float g=1.-k*.75; w+=g; vec2 in2=smoothstep(vec2(0.),vec2(.1),q)*smoothstep(vec2(0.),vec2(.1),1.-q); g*=in2.x*in2.y; if(g<=0.) continue; vec3 b=texture2D(tBack,q).rgb*(1.-texture2D(tShape,q).r); float l=max(b.r,max(b.g,b.b)); c+=b*smoothstep(.45,1.8,l)*g; } c*=on/w*exp(-1.1*length(to*vec2(1.6,1.))); }
  vec3 e=vec3(0.);
  for(int k=0;k<8;k++){ float p=uEye[k].w; if(p<=.001) continue; vec3 f=normalize(uEye[k].xyz); float ca=dot(d,f), an=acos(clamp(ca,-1.,1.)); vec3 u=normalize(cross(f,vec3(.01,1.,.02))),w=cross(f,u); float th=atan(dot(d,w),dot(d,u));
    float ray=hubNoise(vec2(th*2.3+float(k)*9.,uT*.3+float(k)))*.72+hubNoise(vec2(th*7.+float(k)*5.,uT*.5))*.28; ray=smoothstep(.42,.95,ray);
    float mist=.5+.9*hubNoise3(spin(d*1900.)/420.); e+=uTint[k]*p*mist*(ray*.12*exp(-an*5.)*smoothstep(.03,.16,an)+.13*exp(-an*9.)); }
  gl_FragColor=vec4(c*uBeam+e,1.); }`;

const COVER = 1.12; // how much wider than the picture the sky is marched

export function makeSky(scene, ctx, shapes) {
  const T = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...o });
  const back = T(1920, 1080, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), front = T(1920, 1080), shape = T(960, 540, { depthBuffer: true }), shaft = T(960, 540);
  const v = (x = 0, y = 0, z = 0) => ({ value: new THREE.Vector3(x, y, z) });
  const u = {
    tBox: { value: box() }, uView: { value: new THREE.Matrix4() }, uInv: { value: new THREE.Matrix4() }, uHalf: { value: new THREE.Vector2() }, uFrom: v(), uSunAt: v(0, 1, 0), uLit: v(), uShade: v(), uHigh: v(), uLow: v(), uHot: v(),
    uT: { value: 0 }, uGloom: { value: 0 }, uVeil: { value: 1 }, uStorm: { value: 1 }, uHalo: { value: shapes.halo }, uBeam: { value: 1 }, uEye: { value: shapes.eye }, uTint: { value: shapes.tint }, uFace: { value: shapes.face }, tBack: { value: back.texture }, tShape: { value: shape.texture },
  };
  const studio = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), flat = new THREE.Camera(); quad.frustumCulled = false; studio.add(quad);
  const mat = (fragmentShader) => new THREE.ShaderMaterial({ uniforms: u, fragmentShader, depthTest: false, depthWrite: false, blending: THREE.NoBlending, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }' });
  const m = { back: mat(BACK), front: mat(FRONT), shaft: mat(SHAFT) };

  const layer = (texture, order, blend, soft = 0) => { // soft: pixels each sub-sample may stray, which smooths the grain of the march
    const s = new THREE.Mesh(new THREE.SphereGeometry(3900, 48, 24), new THREE.ShaderMaterial({
      uniforms: { tA: { value: texture }, uInv: u.uInv, uHalf: u.uHalf, uHubSeed: hub.uHubSeed, uSoft: { value: soft } }, side: THREE.BackSide, depthWrite: false, depthTest: false, ...blend,
      vertexShader: 'varying vec3 vDir; void main(){ vDir=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }',
      fragmentShader: `varying vec3 vDir; uniform sampler2D tA; uniform mat4 uInv; uniform vec2 uHalf; uniform float uHubSeed,uSoft; void main(){ vec3 v=(uInv*vec4(normalize(vDir),0.)).xyz; vec2 uv=v.xy/max(-v.z,1e-3)/uHalf*.5+.5; float a=uHubSeed*115.; uv+=vec2(cos(a),sin(a))*sqrt(uHubSeed)*uSoft/vec2(1920.,1080.); gl_FragColor=v.z<0.?textureLod(tA,uv,0.):vec4(0.,0.,0.,1.); }`,
    }));
    s.frustumCulled = false; s.renderOrder = order; s.userData.sky = true; scene.add(s); return s;
  };
  const over = { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.SrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };
  const add = { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };
  layer(back.texture, -950, { blending: THREE.NoBlending }); layer(front.texture, -850, over, 3.5); layer(shaft.texture, -800, add);

  const cam = new THREE.PerspectiveCamera(50, 16 / 9, 60, 9000);
  return {
    u, back,
    /** march the clouds for frame f; call once a frame, after the gods are posed */
    paint(f) {
      const c = ctx.camera(f), r = ctx.renderer, was = r.getRenderTarget(), t = Math.tan(c.fov * Math.PI / 360) * COVER;
      u.uView.value.makeRotationFromQuaternion(c.q); u.uInv.value.copy(u.uView.value).invert(); u.uHalf.value.set(t * 16 / 9, t); u.uFrom.value.copy(c.p); u.uT.value = (ctx.start + f) / 30;
      const draw = (material, to) => { quad.material = material; r.setRenderTarget(to); r.render(studio, flat); };
      draw(m.back, back);
      cam.fov = 2 * Math.atan(t) * 180 / Math.PI; cam.position.copy(c.p); cam.quaternion.copy(c.q); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
      r.setRenderTarget(shape); r.setClearColor(0, 1); r.clear(true, true, false); r.render(shapes.scene, cam);
      draw(m.front, front); draw(m.shaft, shaft); r.setRenderTarget(was);
    },
  };
}
