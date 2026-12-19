// The mad gods: eight figures some 5 km tall, standing round the land behind
// the clouds. It brings its own sky, so a shot lists { name: 'sky',
// clouds: false } before it. options:
//   near   f => 0..1   0 still behind the cloud, 1 come forward
//   show   f => 0..1   out of the cloud: 0 is not there at all
//   look   f => 0..1   head turned away, then to us
//   aura   f => 0..1   its own colour in the cloud behind its head
//          (each of these may give a list of eight, in the order of GODS)
//   reach  f => 1..0.8  their faces closer still
//   eyes   f => [[lid, blaze] x 8] in the order of GODS; left out: shut
//   storm  f => 0..1   a fair day to a heavy sky; gloom f => 0..1 to dark
//   sun    how much sun is left on the land when storm is 1
//   shadows f => [depth, drift]  shadows of cloud that pass over the land
//   veil   f => 0..1.5 cloud round their waists
//   stand  [{ az, near, far }] other places than those in GODS, to try one
//   up, fear   f => 0..1 how the people on the road take it; watchers: false
//          leaves them out; clear: names in the village to hide from this lens
import * as THREE from 'three';
import { hub } from '../../core/chunks.js';
import { figure } from './figures.js';
import { GODS } from './score.js';
import { makeSky } from './sky.js';
import { watchers } from './watchers.js';

const UNIT = 100, FACE = 31, RAD = Math.PI / 180;
const hexless = (a) => new THREE.Vector3(...a);

const POSE = /* glsl */ `
uniform vec3 uOut; uniform vec4 uHead; /* out, up, turn, curl */ uniform float uRoll,uId,uTurn;
vec2 gSpin(vec2 q,float y){ float a=uTurn*smoothstep(23.,28.,y); return vec2(q.x*cos(a)+q.y*sin(a),-q.x*sin(a)+q.y*cos(a)); }
vec3 gFrom(vec3 p,out float th){ p.xz=gSpin(p.xz,p.y);
  float w=smoothstep(23.5,28.,p.y)*1.; float a=uRoll*w; vec2 q=p.xy-vec2(0.,27.5); p.xy=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a))+vec2(0.,27.5);
  float s=min(p.y-${FACE.toFixed(1)},0.); th=uHead.z+uHead.w*s; vec2 spine=vec2((cos(uHead.z)-cos(th))/uHead.w,(sin(th)-sin(uHead.z))/uHead.w); float over=max(p.y-${FACE.toFixed(1)},0.); spine+=over*vec2(sin(th),cos(th)); spine+=p.z*vec2(cos(th),-sin(th));
  vec3 right=vec3(-uOut.z,0.,uOut.x); return (right*p.x+uOut*(uHead.x-spine.x)+vec3(0.,uHead.y+spine.y,0.))*${UNIT.toFixed(1)}; }
vec3 gTurn(vec3 n,float th,float y){ n.xz=gSpin(n.xz,y); float w=smoothstep(23.5,28.,y)*1.; float a=uRoll*w; n.xy=vec2(n.x*cos(a)-n.y*sin(a),n.x*sin(a)+n.y*cos(a));
  vec3 right=vec3(-uOut.z,0.,uOut.x); return normalize(right*n.x-uOut*(n.y*sin(th)+n.z*cos(th))+vec3(0.,n.y*cos(th)-n.z*sin(th),0.)); }
`;

const VERT = /* glsl */ `
varying vec3 vP,vN,vAt,vC; uniform float uT;
#include <common>
${POSE}
void main(){ vec3 p=position; float far=max(abs(p.x)-7.,0.); p.y+=sin(uT*.5+uId*2.1+p.x*.14)*far*.035; p.xy+=vec2(sin(uT*.31+uId),cos(uT*.27+uId*1.7))*.12*smoothstep(18.,31.,p.y);
  vAt=position; vC=color; float th; vP=gFrom(p,th); vN=gTurn(normal,th,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;

const FRAG = /* glsl */ `
varying vec3 vP,vN,vAt,vC;
#include <common>
#include <hub_pars>
uniform sampler2D tBack; uniform mat4 uInv; uniform vec2 uHalf; uniform vec3 uSunAt,uLit,uShade,uStone,uTint; uniform float uT,uGloom,uId,uThin,uShow,uHubSeed; uniform vec2 uFade; uniform vec4 uEyeAt[5]; uniform vec2 uOpen;
void main(){
  // half out of the cloud: there in half of the sub-samples. The dither is only for the soft edge of uFade, where it would show steps
  float out1=smoothstep(uFade.x,uFade.y,vAt.x+5.*(hubFbm3(vAt*.16+uT*.05)-.5)); if(fract(uHubSeed*17.)+(hubHash(gl_FragCoord.xy)-.5)/48.*step(out1,.999)>=1.005*uShow*out1) discard;
  if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }
  vec3 V=normalize(uHubEye-vP), N=normalize(vN); if(dot(N,V)<0.) N=-N;
  // a shape first: dark and nearly flat, with just enough form to be solid
  float big=hubFbm3(vAt*.4+uId*9.), fine=hubFbm3(vAt*vec3(2.,.9,2.)+uId*5.); N=normalize(N+(vec3(hubNoise3(vAt*1.3),hubNoise3(vAt*1.3+17.),hubNoise3(vAt*1.3+41.))-.5)*.4);
  vec3 base=uStone*mix(vec3(1.),vC,.45)*(.75+.5*big)*(.82+.36*fine);
  float nl=max(dot(N,uSunAt),0.); float edge=pow(1.-max(dot(N,V),0.),3.);
  vec3 c=base*(uLit*nl*.46+uShade*(.75+.45*N.y)*1.15)+uLit*edge*mix(.012,.1,uGloom)+uTint*edge*uOpen.y*.03;
  for(int i=0;i<5;i++){ if(uEyeAt[i].w<=0.) continue; vec3 e=(uEyeAt[i].xyz-vAt)/sqrt(uEyeAt[i].w); c*=1.-.7*exp(-dot(e.xy,e.xy)*.55)*step(0.,vAt.z-1.); }
  // what its own eyes throw on its own face
  for(int i=0;i<5;i++){ if(uEyeAt[i].w<=0.||uOpen.y<=0.) continue; vec3 e=uEyeAt[i].xyz-vAt; float r=length(e*vec3(1.,1.,.8)); c+=uStone*mix(vec3(1.),vC,.6)*uTint*uOpen.y*smoothstep(.08,.7,uOpen.x)*min(uEyeAt[i].w,.95)*(1.7/(.5+r*r*.6))*(.55+.8*fine); }
  // the air: the farther ones are paler, and all of them go down into cloud
  vec3 d=-V; vec3 v=(uInv*vec4(d,0.)).xyz; vec2 uv=v.xy/max(-v.z,1e-3)/uHalf*.5+.5; vec3 air=textureLod(tBack,uv,6.5).rgb;
  float mist=hubFbm3(vP/620.+vec3(uT*.035,-uT*.012,uT*.02)); float low=smoothstep(1500.,350.,vP.y+900.*(mist-.5));
  c=mix(c,air,clamp(uThin+low*.8*(1.-uThin),0.,1.));
  gl_FragColor=vec4(c,1.); }`;

const EYE_VERT = /* glsl */ `
attribute vec4 aEye; varying vec2 vE; varying vec3 vP; varying float vK; uniform float uT;
#include <common>
${POSE}
void main(){ vec3 p=position; p.xy+=vec2(sin(uT*.31+uId),cos(uT*.27+uId*1.7))*.12*smoothstep(18.,31.,p.y); vE=aEye.xy; vK=aEye.z; float th; vP=gFrom(p,th); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
// an eye: lids that part from the middle, a ring of fire, and a dark pupil, each kind its own shape
const EYE_FRAG = /* glsl */ `
varying vec2 vE; varying vec3 vP; varying float vK; uniform vec3 uTint; uniform float uT,uId,uFix,uPass0; uniform vec2 uOpen,uGaze;
#include <common>
#include <hub_pars>
void main(){ float o=uOpen.x; if(o<=.001) discard; vec2 e=vE; float lidU=sqrt(max(1.-e.x*e.x,0.)); float heavy=vK<.5?.6+.12*e.x*e.x:.72; float top=vK>2.5?(abs(e.x)<.98?.7:0.):lidU*heavy, bot=vK>2.5?(abs(e.x)<.98?.82:0.):lidU*.84; float y=e.y+.05*(hubNoise(vec2(e.x*4.,uId*3.))-.5); if(y>top*o||y<-bot*o) discard;
  if(vK>2.5&&o<.4&&abs(e.x)>.7) discard;
  if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }
  vec2 g=e-uGaze; float asp=vK>2.5?1.3:vK>1.5?1.45:vK>.5?1.75:1.12; vec2 q=vec2(g.x*asp,g.y); float r=length(q), a=atan(q.y,q.x);
  float fib=hubNoise(vec2(a*9.,r*3.-uT*.7))*.55+hubNoise(vec2(a*25.,r*2.))*.45; float iris=smoothstep(.98,.86,r); float shrink=mix(1.,.72,uFix);
  float pup=vK>2.5?length(vec2(g.x*1.75,g.y))/.5:vK>1.5?pow(pow(abs(q.x)/.66,3.)+pow(abs(q.y)/.24,3.),.333):vK>.5?length(q/vec2(.15+.05*abs(q.y),.95)):r/.36; pup/=shrink; float hole=smoothstep(.8,1.3,pup), rim=exp(-pow((pup-1.35)*2.6,2.));
  vec3 hot=mix(uTint,vec3(1.,.97,.9),.3); float ember=smoothstep(1.,.3,r); vec3 c=uTint*(.13+1.75*fib*fib)*iris*(.55+.9*ember)*(vK>2.5?.25+.75*smoothstep(.1,.26,abs(fract(e.y*3.2)-.5)):1.)+hot*rim*1.25*iris+uTint*(vK>2.5?.006:.12)*(1.-iris); float lidS=smoothstep(0.,.3,min(top*o-y,y+bot*o)); c*=(.3+.7*lidS); c*=mix(.015,1.,hole); c+=uTint*(vK>2.5?.0:.05);
  gl_FragColor=vec4(c*uOpen.y*3.1,1.); }`;

export default {
  async build(scene, ctx) {
    const o = ctx.options, shapes = { scene: new THREE.Scene(), eye: GODS.map(() => new THREE.Vector4()), tint: GODS.map((g) => hexless(g.color)), face: GODS.map(() => new THREE.Vector4()), halo: GODS.map(() => new THREE.Vector2()) };
    const sky = makeSky(scene, ctx, shapes), s = sky.u, gods = [];
    const stand = GODS.map((g, i) => ({ ...g, ...o.stand?.[i] }));
    stand.forEach((g, id) => {
      const { mesh, eyes } = figure(g.zone, ctx.rng('god-' + g.zone)); for (const q of eyes) { let z = -9; for (let k = 0; k < mesh.p.length; k += 3) if (Math.abs(mesh.p[k] - q.at[0]) < q.w * 0.8 && Math.abs(mesh.p[k + 1] - q.at[1]) < q.h * 0.8 && mesh.p[k + 2] < 5.5) z = Math.max(z, mesh.p[k + 2]); if (z > 0) q.at[2] = z; }
      const geometry = mesh.geometry({ normals: 'smooth' }), a = g.az * RAD;
      const own = { uOut: { value: new THREE.Vector3(Math.sin(a), 0, -Math.cos(a)) }, uHead: { value: new THREE.Vector4() }, uRoll: { value: g.roll * RAD }, uTurn: { value: 0 }, uId: { value: id }, uStone: { value: hexless(g.stone) }, uTint: { value: shapes.tint[id] }, uOpen: { value: new THREE.Vector2() }, uGaze: { value: new THREE.Vector2() }, uFix: { value: 0 }, uThin: { value: 0.5 }, uShow: { value: 1 }, uFade: { value: new THREE.Vector2(...(g.fade ?? [-1e4, -9e3])) },
        uEyeAt: { value: Array.from({ length: 5 }, (_, k) => (eyes[k] ? new THREE.Vector4(...eyes[k].at, eyes[k].w * eyes[k].h) : new THREE.Vector4())) } };
      const uniforms = { ...hub, ...own, uT: s.uT, uGloom: s.uGloom, uSunAt: s.uSunAt, uLit: s.uLit, uShade: s.uShade, uInv: s.uInv, uHalf: s.uHalf, tBack: s.tBack };
      const body = new THREE.Mesh(geometry, new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, vertexColors: true }));
      // the eyes: one patch each, a little proud of the face
      const p = [], e = [], ix = []; for (const q of eyes) { const n = p.length / 3, c = Math.cos(q.roll), d = Math.sin(q.roll); for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const X = x * q.w, Y = y * q.h; p.push(q.at[0] + X * c - Y * d, q.at[1] + X * d + Y * c, q.at[2] + 0.25); e.push(x, y, q.kind, 0); } ix.push(n, n + 1, n + 2, n, n + 2, n + 3); }
      const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); eg.setAttribute('aEye', new THREE.Float32BufferAttribute(e, 4)); eg.setIndex(ix);
      const lamp = new THREE.Mesh(eg, new THREE.ShaderMaterial({ uniforms, vertexShader: EYE_VERT, fragmentShader: EYE_FRAG, side: THREE.DoubleSide }));
      const parts = [body, lamp];
      for (const m of parts) { m.frustumCulled = false; m.userData.sky = true; m.userData.maskSolid = true; m.name = g.zone; m.renderOrder = -900; scene.add(m); }
      const shade = new THREE.Mesh(geometry, new THREE.ShaderMaterial({ uniforms, side: THREE.DoubleSide, vertexColors: true, vertexShader: VERT, fragmentShader: 'void main(){ gl_FragColor=vec4(1.); }' })); shade.frustumCulled = false; shapes.scene.add(shade);
      gods.push({ ...g, own, eyes, middle: eyes.slice(0, 2).reduce((q, w, _, l) => q.map((v, k) => v + w.at[k] / l.length), [0, 0, 0]) });
      ctx.log(`god ${g.zone}: ${Math.round(mesh.triangles / 1000)}k triangles`);
    });

    const lerp = ctx.lerp, mix3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t)), P = new THREE.Vector3();
    const set = (f) => {
      const each = (v, i) => (Array.isArray(v) ? v[i] : v), nears = o.near?.(f) ?? 0, shows = o.show?.(f) ?? 1, looks = o.look?.(f) ?? 1, auras = o.aura?.(f) ?? 0, storm = o.storm?.(f) ?? 1, gloom = o.gloom?.(f) ?? 0, lids = o.eyes?.(f);
      s.uGloom.value = gloom; s.uStorm.value = storm; s.uVeil.value = o.veil?.(f) ?? 1; s.uBeam.value = lerp(0.5, 0.3, gloom);
      const at = o.light ?? { az: 186, el: 76 }; s.uSunAt.value.set(Math.sin(at.az * RAD) * Math.cos(at.el * RAD), Math.sin(at.el * RAD), -Math.cos(at.az * RAD) * Math.cos(at.el * RAD));
      const fair = { lit: [1.9, 1.75, 1.5], shade: [0.3, 0.38, 0.52], high: [0.075, 0.205, 0.56], low: [0.46, 0.68, 0.98], hot: [0.7, 0.6, 0.42] }, mood = { lit: [1.5, 1.26, 0.96], shade: [0.12, 0.17, 0.265], high: [0.045, 0.115, 0.3], low: [0.3, 0.39, 0.5], hot: [1.9, 1.45, 0.95] }, dark = { lit: [0.36, 0.4, 0.52], shade: [0.016, 0.022, 0.04], high: [0.01, 0.016, 0.036], low: [0.03, 0.04, 0.066], hot: [0.55, 0.6, 0.78] };
      for (const [k, q] of [['uLit', 'lit'], ['uShade', 'shade'], ['uHigh', 'high'], ['uLow', 'low'], ['uHot', 'hot']]) s[k].value.fromArray(mix3(mix3(fair[q], mood[q], storm), dark[q], gloom));
      gods.forEach((g, i) => {
        const near = each(nears, i), show = each(shows, i), [up, off, bent] = mix3(g.far, g.near, near), e = up * RAD, w = g.own; const away = off * (o.reach?.(f) ?? 1); w.uHead.value.set(away * Math.cos(e), away * Math.sin(e), e, bent * e / FACE); w.uThin.value = g.pale * lerp(1, 0.6, gloom); w.uShow.value = show; w.uTurn.value = g.turn * RAD * (1 - each(looks, i));
        const [lid, fire, fix = 0] = lids?.[i] ?? [0, 0]; w.uOpen.value.set(lid, fire); w.uFix.value = fix; w.uGaze.value.set(0, 0);
        // where the eyes are, in the world: the face is square to us, so it lies flat across the line of sight
        const a = g.az * RAD, c = Math.cos(w.uRoll.value), d = Math.sin(w.uRoll.value), x0 = g.middle[0], y0 = g.middle[1] - 27.5, x = x0 * c - y0 * d, y = x0 * d + y0 * c + 27.5 - FACE, z = g.middle[2];
        const inward = y * Math.sin(e) + z * Math.cos(e), rise = y * Math.cos(e) - z * Math.sin(e), R = w.uHead.value.x - inward; P.set(Math.cos(a) * x + Math.sin(a) * R, w.uHead.value.y + rise, Math.sin(a) * x - Math.cos(a) * R).multiplyScalar(UNIT);
        shapes.eye[i].set(P.x, P.y, P.z, fire * lid); P.normalize(); shapes.face[i].set(P.x, P.y, P.z, 0.2 * show); shapes.halo[i].set(show * lerp(1, 0.12, gloom) * (g.halo ?? 1), show * each(auras, i));
      });
    };
    // the light on the land: each sub-frame is lit by one lamp, the veiled sun or one god's eyes, so each throws its own true shadows
    const sun0 = { dir: ctx.sun.dir.clone(), color: [...ctx.sun.color], power: ctx.sun.power, size: ctx.sun.size }, look0 = { ...ctx.look };
    const DARK = { zenith: [0.006, 0.009, 0.02], horizon: [0.022, 0.028, 0.046], horizonSun: [0.03, 0.034, 0.05], bounce: [0.02, 0.022, 0.03], below: [0.04, 0.05, 0.08], glow: [0, 0, 0] }, MOOD = { zenith: [0.1, 0.17, 0.33], horizon: [0.38, 0.47, 0.6], horizonSun: [0.6, 0.6, 0.6], bounce: look0.bounce.map((q) => q * 0.6), below: [0.4, 0.5, 0.62], glow: [0.2, 0.18, 0.12] };
    const lamps = (f, i, n) => {
      const g = o.gloom?.(f) ?? 0, storm = o.storm?.(f) ?? 1, day = sun0.power * lerp(1, o.sun ?? 0.55, storm), L = ctx.look, S = ctx.sun, own = i % 3 !== 0, k = [0, 4, 2, 6, 1, 5, 3, 7][Math.floor(i / 3) * 2 % 8 + (i % 3) - 1];
      for (const q of Object.keys(DARK)) L[q] = mix3(mix3(look0[q], MOOD[q], storm), DARK[q], g); L.light = look0.light;
      for (const [u, q] of [['uZenith', 'zenith'], ['uHorizon', 'horizon'], ['uHorizonSun', 'horizonSun'], ['uGlow', 'glow'], ['uBelow', 'below'], ['uBounce', 'bounce']]) hub[u].value.fromArray(L[q]);
      hub.uFloor.value.w = lerp(0.8, 0.25, g); if (o.shadows) { const [deep, drift] = o.shadows(f); hub.uCloudShade.value.set(deep, hub.uCloudShade.value.y, 3.1, 1.7 + drift); }
      if (g < 0.2 || !lids0(f) || n < 24) { S.dir.copy(sun0.dir); S.color = mix3(sun0.color, [0.6, 0.7, 1], g); S.power = lerp(day, 0.1, g); S.size = sun0.size; return; }
      if (!own) { S.dir.copy(sun0.dir); S.color = [0.6, 0.7, 1]; S.power = 3 * lerp(day, 0.1, g); S.size = 3; return; }
      S.dir.set(shapes.eye[k].x, shapes.eye[k].y, shapes.eye[k].z).normalize(); S.color = [...GODS[k].color]; S.power = 12 * (o.throw ?? 2) * shapes.eye[k].w / (1 + 1.3 * shapes.eye.reduce((q, w) => q + w.w, 0)); S.size = 1.4;
    };
    for (const name of o.clear ?? []) scene.parent.traverse((m) => { if (m.name === name) m.visible = false; }); // things of the village that would stand too near the lens
    const lids0 = (f) => o.eyes && o.eyes(f).some((q) => q[0] > 0);
    const crowd = o.watchers === false ? null : await watchers(scene, ctx);
    return { gods, set, lamps, crowd, paint: sky.paint, uniforms: s, eye: shapes.eye, tint: shapes.tint };
  },
  update(f, ctx) {
    const { set, paint, lamps, crowd } = ctx.parts.gods, o = ctx.options; set(f);
    if (ctx.sample === 0) { const whole = Math.round(f); set(whole); paint(whole); set(f); }
    lamps(f, ctx.sample, ctx.samples); crowd?.((ctx.start + f) / 30, o.up?.(f) ?? 1, o.fear?.(f) ?? 0);
  },
};
