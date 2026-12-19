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
//   gaze   (i, f) => [right, up] where its eyes look, in half eyes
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

const TILE = 1024, UNIT = 100, FACE = 31, RAD = Math.PI / 180;
const hexless = (a) => new THREE.Vector3(...a);

const POSE = /* glsl */ `
uniform vec3 uOut; uniform vec4 uHead; /* out, up, turn, curl */ uniform float uRoll,uId,uTurn,uArm;
float gHead(float x,float y){ return smoothstep(23.5,28.,y)*(1.-smoothstep(uArm,uArm+1.5,abs(x))); }
vec2 gSpin(vec2 q,float w){ float a=uTurn*w; return vec2(q.x*cos(a)+q.y*sin(a),-q.x*sin(a)+q.y*cos(a)); }
vec3 gFrom(vec3 p,out float th){ float w=gHead(p.x,p.y); p.xz=gSpin(p.xz,w);
  float a=uRoll*w; vec2 q=p.xy-vec2(0.,27.5); p.xy=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a))+vec2(0.,27.5);
  float s=min(p.y-${FACE.toFixed(1)},0.); th=uHead.z+uHead.w*s; vec2 spine=vec2((cos(uHead.z)-cos(th))/uHead.w,(sin(th)-sin(uHead.z))/uHead.w); float over=max(p.y-${FACE.toFixed(1)},0.); spine+=over*vec2(sin(th),cos(th)); spine+=p.z*vec2(cos(th),-sin(th));
  vec3 right=vec3(-uOut.z,0.,uOut.x); return (right*p.x+uOut*(uHead.x-spine.x)+vec3(0.,uHead.y+spine.y,0.))*${UNIT.toFixed(1)}; }
vec3 gTurn(vec3 n,float th,vec3 at){ float w=gHead(at.x,at.y); n.xz=gSpin(n.xz,w); float a=uRoll*w; n.xy=vec2(n.x*cos(a)-n.y*sin(a),n.x*sin(a)+n.y*cos(a));
  vec3 right=vec3(-uOut.z,0.,uOut.x); return normalize(right*n.x-uOut*(n.y*sin(th)+n.z*cos(th))+vec3(0.,n.y*cos(th)-n.z*sin(th),0.)); }
`;

const VERT = /* glsl */ `
varying vec3 vP,vN,vAt,vC; varying float vTh; uniform float uT;
#include <common>
${POSE}
void main(){ vec3 p=position; float far=max(abs(p.x)-7.,0.); p.y+=sin(uT*.5+uId*2.1+p.x*.14)*far*.035; p.xy+=vec2(sin(uT*.31+uId),cos(uT*.27+uId*1.7))*.12*smoothstep(18.,31.,p.y);
  vAt=position; vC=color; float th; vP=gFrom(p,th); vN=normal; vTh=th; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;

const FRAG = /* glsl */ `
precision highp sampler3D;
varying vec3 vP,vN,vAt,vC; varying float vTh;
#include <common>
#include <hub_pars>
${POSE}
uniform sampler2D tBack,tKey; uniform sampler3D tBox; uniform mat4 uInv,uKeyM; uniform vec4 uTile; uniform vec3 uKey; uniform vec2 uHalf,uFade,uOpen; uniform vec3 uLit,uShade,uStone,uTint; uniform float uT,uGloom,uThin,uShow,uHubSeed; uniform vec4 uEyeAt[5];
// what each is made of, as a height: hide, plate, rock, scales, lames, cloth
float skin0(vec3 p){
  if(uId<.5) return hubNoise3(p*vec3(1.9,.45,1.9))*.75+hubNoise3(p*vec3(4.2,.9,4.2))*.25;
  if(uId<1.5){ vec3 g=abs(fract(p/vec3(5.6,4.3,5.6)+vec3(.5,.2,.5))-.5); float s=max(smoothstep(.47,.49,g.y),smoothstep(.478,.492,max(g.x,g.z))); return .5*hubNoise3(p*.8)-.3*s+.16*hubNoise3(p*3.); }
  if(uId<2.5){ float w=hubNoise3(p*.5)*2.6; float k=abs(fract(p.y*.62+w)-.5); return .2*smoothstep(.0,.3,k)+.3*smoothstep(.0,.14,abs(hubNoise3(p*.6+9.)-.5))+.5*hubNoise3(p*vec3(.9,1.8,.9))+.3*hubNoise3(p*2.6); }
  if(uId<3.5) return .8*texture(tBox,p*.085).b;
  if(uId<4.5) return 1.*texture(tBox,p*vec3(.07,.08,.07)).b;
  if(uId<5.5) return .55*texture(tBox,p*.1).b+.4*hubNoise3(p*vec3(.5,.9,.5));
  if(uId<6.5){ if(p.x<-3.4||p.y>27.) return .8*hubNoise3(p*.7)+.2*hubNoise3(p*vec3(1.2,3.,1.2)); float r=p.y/1.5; float c=p.x/1.1+.5*mod(floor(r),2.); return .6*smoothstep(0.,.3,fract(r))+.35*smoothstep(0.,.18,abs(fract(c)-.5)); }
  return hubNoise3(vec3(p.x*1.1+p.z*.5,p.y*.17,p.z*1.1))*1.5+hubNoise3(p*vec3(2.6,.4,2.6))*.35; }
// and the small things, ten metres across, by which the eye tells that it is big
float fine(vec3 p){ return hubNoise3(p*6.1)*.6+hubNoise3(p*13.7+4.)*.4; }
float skin(vec3 p){ return skin0(p)+.17*fine(p); }
float puff(vec3 p){ vec3 q=p/5200.; return texture(tBox,q).g*.5+texture(tBox,q).r*.3+texture(tBox,q*2.7+.3).g*.28+texture(tBox,q*7.+.6).b*.1; }
void main(){
  // half out of the cloud: there in half of the sub-samples. The dither is only for the soft edge of uFade, where it would show steps
  float out1=smoothstep(uFade.x,uFade.y,vAt.x+5.*(hubFbm3(vAt*.16+uT*.05)-.5)); if(fract(uHubSeed*17.)+(hubHash(gl_FragCoord.xy)-.5)/48.*step(out1,.999)>=1.005*uShow*out1) discard;
  if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }
  vec3 V=normalize(uHubEye-vP), n=normalize(vN), N0=gTurn(n,vTh,vAt); if(dot(N0,V)<0.){ n=-n; N0=-N0; }
  float h=skin(vAt); const float E=.1; vec3 g=vec3(skin(vAt+vec3(E,0.,0.)),skin(vAt+vec3(0.,E,0.)),skin(vAt+vec3(0.,0.,E)))-h; g/=E; vec3 nl=normalize(n-.42*(g-n*dot(g,n))); vec3 N=gTurn(nl,vTh,vAt);
  // one sun, high on the right: a lit side and a dark one, and its own shadow
  vec4 q=uKeyM*vec4(vP+N0*16.,1.); float own=1.; if(all(greaterThan(q.xy,vec2(.004)))&&all(lessThan(q.xy,vec2(.996)))) own=mix(uId>3.5&&uId<4.5||uId>1.5&&uId<3.5?.5:.22,1.,step(q.z-.0016,texture2D(tKey,uTile.xy+q.xy*uTile.zw).r)); // where its own coils or crown are over the face, light still comes through the cloud
  float lamb=max(dot(N,uKey)*.88+.12,0.)*own; float rimK=pow(1.-max(dot(N0,V),0.),2.); float side=smoothstep(-.25,.7,dot(N0,uKey))*mix(.35,1.,own);
  float big=hubFbm3(vAt*.3+uId*9.); vec3 base=uStone*mix(vec3(1.),vC,.4)*(.55+.6*big)*(.62+.45*h)*(.5+1.*fine(vAt))*(.72+.5*hubNoise3(vAt*vec3(3.4,.33,3.4)+uId*5.)); // stains that run down it
  float day=1.-uGloom; vec3 c=base*(uLit*lamb*mix(3.1,1.7,uGloom)+uShade*(.56+.3*N.y+.6*dot(N,uKey))*mix(.62,1.1,uGloom)*(.35+.8*pow(max(dot(N,V),0.),1.4)))+uLit*rimK*side*mix(.24,.09,uGloom);
  for(int i=0;i<5;i++){ if(uEyeAt[i].w<=0.) continue; vec3 e=(uEyeAt[i].xyz-vAt)/sqrt(uEyeAt[i].w); c*=1.-.72*exp(-dot(e.xy,e.xy)*.5)*step(0.,vAt.z-1.); } // sockets
  // what its own eyes throw on its own face: from a little in front of them, so it finds the lids, the brow and the muzzle
  for(int i=0;i<5;i++){ if(uEyeAt[i].w<=0.||uOpen.y<=0.) continue; vec3 e=uEyeAt[i].xyz+vec3(0.,0.,1.5)-vAt; float r2=dot(e,e); float f=max(dot(nl,e)/sqrt(r2)*.85+.15,0.); c+=(uStone*mix(vec3(1.),vC,.5)+.02)*uTint*uOpen.y*smoothstep(.08,.7,uOpen.x)*min(uEyeAt[i].w,1.3)*f*(7.5/(1.1+r2*.62)); }
  // the air: the farther ones are paler, all of them go down into cloud, and banks of it stand before one part and behind the next
  vec3 d=-V; vec3 v=(uInv*vec4(d,0.)).xyz; vec2 uv=v.xy/max(-v.z,1e-3)/uHalf*.5+.5; vec3 air=textureLod(tBack,uv,6.5).rgb, bank=textureLod(tBack,uv,4.).rgb;
  float mist=hubFbm3(vP/620.+vec3(uT*.035,-uT*.012,uT*.02)); float low=smoothstep(1500.,350.,vP.y+900.*(mist-.5));
  vec3 w=vec3(uT*38.,-uT*6.,uT*21.)+uId*1700.; float depth=0.; for(int k=0;k<5;k++){ depth+=smoothstep(.6,.86,puff(vP+V*(60.+150.*float(k))+w)); } vec2 face=(vAt.xy-vec2(0.,31.5))/vec2(6.5,6.); float clear=uId>.5&&uId<1.5?smoothstep(.8,1.5,min(length(face),length((vAt.xy-vec2(-11.5,26.))/vec2(6.,6.5)))):uId>5.5&&uId<6.5?smoothstep(.8,1.5,min(length(face),length((vAt.xy-vec2(-11.5,29.))/vec2(8.,8.)))):smoothstep(.8,1.6,length(face));
  float swallow=(1.-exp(-depth*.62))*clear*.86;
  c=mix(c,air,clamp(uThin+low*.8*(1.-uThin),0.,1.)); c=mix(c,mix(air,bank,.6)*(1.+.12*lamb),swallow);
  gl_FragColor=vec4(c,1.); }`;

// the same body from the sun, as far as it is out of the cloud: how deep the first surface lies
const KEY_FRAG = 'void main(){ gl_FragColor=vec4(gl_FragCoord.z,0.,0.,1.); }';

const EYE_VERT = /* glsl */ `
attribute vec4 aEye; varying vec2 vE; varying vec3 vP; varying float vK,vS; uniform float uT;
#include <common>
${POSE}
void main(){ vec3 p=position; p.xy+=vec2(sin(uT*.31+uId),cos(uT*.27+uId*1.7))*.12*smoothstep(18.,31.,p.y); vE=aEye.xy; vK=aEye.z; vS=aEye.w; float th; vP=gFrom(p,th); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
// an eye: a heavy upper lid that cuts the iris, low toward the nose; light out of what is left. aEye.w is which way the nose is not
const EYE_FRAG = /* glsl */ `
varying vec2 vE; varying vec3 vP; varying float vK,vS; uniform vec3 uTint; uniform float uT,uId,uFix,uShow,uHubSeed; uniform vec2 uOpen,uGaze;
#include <common>
#include <hub_pars>
void main(){ float o=uOpen.x; if(o<=.001||fract(uHubSeed*17.)>=1.005*uShow) discard; vec2 e=vE; bool lamp=vK>2.5&&vK<3.5, rock=vK>3.5; float lens=max(1.-e.x*e.x,0.); float jag=hubNoise(vec2(e.x*5.+uId*7.,uId*3.))-.5;
  float top=(.3+.34*e.x*vS)*pow(lens,.45), bot=.6*lens; if(rock){ top=.34*pow(lens,.6)+.16*jag; bot=.5*pow(lens,.8)+.16*(hubNoise(vec2(e.x*4.+3.,2.))-.5); } if(lamp){ top=abs(e.x)<.96?.42+.2*e.x*vS:0.; bot=abs(e.x)<.96?.62:0.; } top*=1.-.22*uFix; bot*=1.-.12*uFix;
  float y=e.y+(rock?0.:.03*jag); float mid=-.08-.3*lens*(1.-smoothstep(.05,.5,o))*(lamp||rock?0.:1.); if(y>mid+(top-mid)*o||y<mid-(bot+mid)*o) discard;
  if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }
  float edge=min(mid+(top-mid)*o-y,y-mid+(bot+mid)*o); vec3 hot=mix(uTint,vec3(1.,.97,.9),.4); vec3 c;
  if(lamp){ // a lamp set back behind slats: they close a little more on us
    vec2 g=e-vec2(uGaze.x*.7,uGaze.y*.5); float core=exp(-dot(g*vec2(1.5,1.9),g*vec2(1.5,1.9))*mix(1.6,4.5,uFix)); float slat=smoothstep(mix(.16,.25,uFix),mix(.24,.34,uFix),abs(fract(e.y*3.1+.2)-.5)*-1.+.5); float post=1.-smoothstep(.055,.03,abs(abs(e.x)-.34)); c=(uTint*(.1+.5*core)+hot*core*core*1.7)*(.04+.96*slat)*post; }
  else { vec2 g=e-uGaze; float asp=rock?2.1:vK<.5?1.5:1.6; vec2 q=vec2(g.x*asp,g.y*1.05); float r=length(q), a=atan(q.y,q.x);
    float fib=hubNoise(vec2(a*9.,r*3.-uT*.7))*.5+hubNoise(vec2(a*27.,r*2.))*.5; float iris=smoothstep(1.,.8,r);
    float pup=vK<.5?r/mix(.34,.13,uFix):length(q/vec2(mix(rock?.3:.24,.07,uFix)*(1.-.35*abs(q.y)),1.15)); float hole=smoothstep(.75,1.2,pup);
    c=uTint*(.1+1.5*fib*fib+.55*smoothstep(.9,.2,r))*iris+hot*.9*exp(-pow((pup-1.3)*1.7,2.))*iris+uTint*.05; c*=mix(mix(1.,.01,smoothstep(.12,.4,o)),1.,hole);
    if(vK>1.5&&!rock) c=mix(uTint*.35,hot*1.5,exp(-dot(g*vec2(1.5,2.3),g*vec2(1.5,2.3))*mix(1.4,3.2,uFix)));
    c*=mix(.16,1.,smoothstep(.02,.34,mid+(top-mid)*o-y)); } // the lid's shadow
  c*=.25+.75*smoothstep(0.,.14,edge); gl_FragColor=vec4(c*uOpen.y*3.1,1.); }`;

export default {
  async build(scene, ctx) {
    const o = ctx.options, shapes = { scene: new THREE.Scene(), eye: GODS.map(() => new THREE.Vector4()), tint: GODS.map((g) => hexless(g.color)), face: GODS.map(() => new THREE.Vector4()), halo: GODS.map(() => new THREE.Vector2()) };
    const sky = makeSky(scene, ctx, shapes), s = sky.u, gods = [];
    const key = new THREE.WebGLRenderTarget(TILE * 4, TILE * 2, { format: THREE.RedFormat, type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); key.scissorTest = true;
    const stand = GODS.map((g, i) => ({ ...g, ...o.stand?.[i] }));
    stand.forEach((g, id) => {
      const { mesh, eyes } = figure(g.zone, ctx.rng('god-' + g.zone)); for (const q of eyes) { let z = -9; for (let k = 0; k < mesh.p.length; k += 3) if (Math.abs(mesh.p[k] - q.at[0]) < q.w * 0.8 && Math.abs(mesh.p[k + 1] - q.at[1]) < q.h * 0.3 && mesh.p[k + 2] < 5.5) z = Math.max(z, mesh.p[k + 2]); if (z > 0) q.at[2] = z; }
      const nose = eyes.length > 1 && eyes[0].kind === eyes[1].kind ? (eyes[0].at[0] + eyes[1].at[0]) / 2 : null; eyes.forEach((q, k) => { q.side = nose === null || k > 1 ? (q.kind === 4 ? 0 : 0.8) : Math.sign(q.at[0] - nose); });
      const geometry = mesh.geometry({ normals: 'smooth' }), a = g.az * RAD;
      const own = { uOut: { value: new THREE.Vector3(Math.sin(a), 0, -Math.cos(a)) }, uHead: { value: new THREE.Vector4() }, uRoll: { value: g.roll * RAD }, uTurn: { value: 0 }, uArm: { value: g.arm ?? 1e3 }, uKey: { value: new THREE.Vector3() }, uKeyM: { value: new THREE.Matrix4() }, uTile: { value: new THREE.Vector4((id % 4) / 4, Math.floor(id / 4) / 2, 1 / 4, 1 / 2) }, uId: { value: id }, uStone: { value: hexless(g.stone) }, uTint: { value: shapes.tint[id] }, uOpen: { value: new THREE.Vector2() }, uGaze: { value: new THREE.Vector2() }, uFix: { value: 0 }, uThin: { value: 0.5 }, uShow: { value: 1 }, uFade: { value: new THREE.Vector2(...(g.fade ?? [-1e4, -9e3])) },
        uEyeAt: { value: Array.from({ length: 5 }, (_, k) => (eyes[k] ? new THREE.Vector4(...eyes[k].at, eyes[k].w * eyes[k].h) : new THREE.Vector4())) } };
      const uniforms = { ...hub, ...own, uT: s.uT, uGloom: s.uGloom, uSunAt: s.uSunAt, uLit: s.uLit, uShade: s.uShade, uInv: s.uInv, uHalf: s.uHalf, tBack: s.tBack, tBox: s.tBox, tKey: { value: key.texture } };
      const body = new THREE.Mesh(geometry, new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, vertexColors: true }));
      // the eyes: one patch each, a little proud of the face
      const p = [], e = [], ix = []; for (const q of eyes) { const n = p.length / 3, c = Math.cos(q.roll), d = Math.sin(q.roll); for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const X = x * q.w, Y = y * q.h; p.push(q.at[0] + X * c - Y * d, q.at[1] + X * d + Y * c, q.at[2] + 0.25); e.push(x, y, q.kind, q.side); } ix.push(n, n + 1, n + 2, n, n + 2, n + 3); }
      const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); eg.setAttribute('aEye', new THREE.Float32BufferAttribute(e, 4)); eg.setIndex(ix);
      const lamp = new THREE.Mesh(eg, new THREE.ShaderMaterial({ uniforms, vertexShader: EYE_VERT, fragmentShader: EYE_FRAG, side: THREE.DoubleSide }));
      const parts = [body, lamp];
      for (const m of parts) { m.frustumCulled = false; m.userData.sky = true; m.userData.maskSolid = true; m.name = g.zone; m.renderOrder = -900; scene.add(m); }
      const shade = new THREE.Mesh(geometry, new THREE.ShaderMaterial({ uniforms, side: THREE.DoubleSide, vertexColors: true, vertexShader: VERT, fragmentShader: 'void main(){ gl_FragColor=vec4(1.); }' })); shade.frustumCulled = false; shapes.scene.add(shade);
      const block = new THREE.Mesh(geometry, new THREE.ShaderMaterial({ uniforms, side: THREE.DoubleSide, vertexColors: true, vertexShader: VERT, fragmentShader: KEY_FRAG })); block.frustumCulled = false; const alone = new THREE.Scene(); alone.add(block);
      gods.push({ ...g, alone, own, eyes, middle: eyes.slice(0, 2).reduce((q, w, _, l) => q.map((v, k) => v + w.at[k] / l.length), [0, 0, 0]) });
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
        const near = each(nears, i), show = each(shows, i), [up, off, bent] = mix3(g.far, g.near, near), e = up * RAD, w = g.own; const away = off * (1 - (1 - (o.reach?.(f) ?? 1)) * (g.lunge ?? 1)); w.uHead.value.set(away * Math.cos(e), away * Math.sin(e), e, bent * e / FACE); w.uThin.value = g.pale * lerp(1, 0.6, gloom); w.uShow.value = show; w.uTurn.value = g.turn * RAD * (1 - each(looks, i));
        const [lid, fire, fix = 0] = lids?.[i] ?? [0, 0]; w.uOpen.value.set(lid, fire); w.uFix.value = fix; w.uGaze.value.set(...(o.gaze?.(i, f) ?? [0, -0.12]));
        // where the eyes are, in the world: the face is square to us, so it lies flat across the line of sight
        const a = g.az * RAD, c = Math.cos(w.uRoll.value), d = Math.sin(w.uRoll.value), x0 = g.middle[0], y0 = g.middle[1] - 27.5, x = x0 * c - y0 * d, y = x0 * d + y0 * c + 27.5 - FACE, z = g.middle[2];
        const inward = y * Math.sin(e) + z * Math.cos(e), rise = y * Math.cos(e) - z * Math.sin(e), R = w.uHead.value.x - inward; P.set(Math.cos(a) * x + Math.sin(a) * R, w.uHead.value.y + rise, Math.sin(a) * x - Math.cos(a) * R).multiplyScalar(UNIT);
        shapes.eye[i].set(P.x, P.y, P.z, fire * lid); P.normalize(); shapes.face[i].set(P.x, P.y, P.z, 0.2 * show); shapes.halo[i].set(show * lerp(1, 0.12, gloom) * (g.halo ?? 1), show * each(auras, i));
      });
    };
    // each god's shadow on itself, from a wide soft sun up on the right of whoever it faces: one throw in each sub-frame
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 9000), at = new THREE.Vector3(), L = new THREE.Vector3(), fit = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    const shadows = (i) => {
      const r = ctx.renderer, was = r.getRenderTarget(), a = i * 2.39996, q = Math.sqrt(((i * 0.61803) % 1)) * 0.13;
      gods.forEach((g, id) => {
        if (g.own.uShow.value <= 0) return;
        const O = g.own.uOut.value, k = [0.66 + q * Math.cos(a), 0.62 + q * Math.sin(a), 0.42]; L.set(-O.z * k[0] - O.x * k[2], k[1], O.x * k[0] - O.z * k[2]).normalize(); g.own.uKey.value.copy(L);
        const R = (g.zone === 'sky-reach' ? 27 : 19) * UNIT, h = g.own.uHead.value; at.set(O.x * h.x, h.y, O.z * h.x).multiplyScalar(UNIT); at.y -= 2 * UNIT;
        cam.left = cam.bottom = -R; cam.right = cam.top = R; cam.position.copy(at).addScaledVector(L, 4500); cam.lookAt(at); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
        g.own.uKeyM.value.multiplyMatrices(fit, cam.projectionMatrix).multiply(cam.matrixWorldInverse);
        const x = (id % 4) * TILE, y = Math.floor(id / 4) * TILE; key.viewport.set(x, y, TILE, TILE); key.scissor.set(x, y, TILE, TILE); r.setRenderTarget(key); r.setClearColor(0xffffff, 1); r.clear(true, true, false); r.render(g.alone, cam);
      });
      r.setRenderTarget(was);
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
    return { gods, set, shadows, lamps, crowd, paint: sky.paint, uniforms: s, eye: shapes.eye, tint: shapes.tint };
  },
  update(f, ctx) {
    const { set, shadows, paint, lamps, crowd } = ctx.parts.gods, o = ctx.options; set(f);
    if (ctx.sample === 0) { const whole = Math.round(f); set(whole); paint(whole); set(f); }
    shadows(ctx.sample);
    lamps(f, ctx.sample, ctx.samples); crowd?.((ctx.start + f) / 30, o.up?.(f) ?? 1, o.fear?.(f) ?? 0);
  },
};
