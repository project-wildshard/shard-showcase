// The recipe as the hub's shaders use it, and the spirit's materials.
import * as THREE from 'three';
import S from './recipe.json';
import GLSL from './recipe.glsl?raw';

const num = (v) => (Array.isArray(v) ? `vec3(${v.map((x) => x.toFixed(5)).join(',')})` : v.toFixed(5));
export const RECIPE = '\n' + Object.entries(S).map(([k, v]) => `#define S_${k} ${num(v)}`).join('\n') + '\n' + GLSL;

/** light laid over the picture: what it gives, and how much it hides (premultiplied) */
export const OVER = { transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor };
export const DEPTH_ONLY = { colorWrite: false, transparent: true };

const PASS = `if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }`;

// where the limbs are as the light runs: from the heart out, in threads
const THREADS = /* glsl */ `
float threads(vec3 q,float far){
  vec3 a=vec3(q.x*56.,far*.4-uT*.2,q.z*56.); float n=hubNoise3(a)*.65+hubNoise3(a*vec3(2.3,1.7,2.3)+7.)*.35;
  float r=1.-abs(n*2.-1.); r=pow(r,15.);
  float wave=.35+.65*pow(.5+.5*sin(far*5.2-uT*3.1),3.); return r*wave; }
`;

const BODY_VERT = /* glsl */ `
#include <common>
#include <skinning_pars_vertex>
attribute vec4 aux; attribute vec3 lane; varying vec3 vN,vP,vQ; varying vec4 vX;
uniform float uPuff,uT,uSwing; uniform vec2 uFlutter; uniform vec3 uLag;
void main(){
  vec3 objectNormal=normal; vec3 transformed=position+normal*uPuff;
  #include <skinbase_vertex>
  mat4 sk=bindMatrixInverse*(skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW)*bindMatrix;
  vec3 p=(sk*vec4(transformed,1.)).xyz; vN=mat3(sk)*objectNormal;
  if(uFlutter.x>0.){ float loose=1.-smoothstep(0.,.75,aux.w); float w=sin(uT*5.1+position.y*21.+position.x*13.)*.6+sin(uT*8.3+position.z*27.-position.y*9.)*.4; p+=normalize(vN)*w*uFlutter.x*loose*loose+vec3(uHubWindV.x,0.,uHubWindV.y)*uFlutter.y*loose*loose; }
  if(uSwing>0.){ float s=aux.y, k=length(uLag); p+=uSwing*s*(uLag*(1.+1.6*s)+vec3(0.,k*.9*s,0.)+vec3(uHubWindV.x,0.,uHubWindV.y)*.03*(1.+sin(uT*2.3+position.y*6.))+normalize(vN)*(.012+k*.22)*sin(uT*7.-s*7.+position.x*9.)); }
  vP=p; vQ=lane; vX=aux; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`.replace('uniform vec2 uFlutter;', 'uniform vec2 uFlutter; uniform vec2 uHubWindV;');

const HEAD = /* glsl */ `
#include <common>
#include <hub_pars>
varying vec3 vN,vP,vQ; varying vec4 vX;
uniform vec3 uHeart,uFace,uMouth; uniform float uT,uTall,uForm,uGone,uCloth,uGain,uSolid,uPulse,uChest; uniform vec3 uTint; uniform vec4 uWorld;
// the colour of the world they belong to takes over: light stays light, only its hue goes
vec3 ofWorld(vec3 c){ float l=max(c.r,max(c.g,c.b)); return mix(c,(uWorld.rgb*(.5+.65*l)+.10*l*l)*l,uWorld.a); }
${RECIPE}
${THREADS}
// the body comes and goes by a front that runs out from the heart
float front(){ float n=hubFbm3(vQ*9.+vec3(0.,uT*.35,0.))-.5+.35*(hubNoise3(vQ*60.)-.5); return uForm-(vX.z*1.6+n*.34); }
float leaves(){ // the cloth's edge and whatever is going frays into light
  float e=front(); if(uGone>0.) e=min(e,1.6-uGone*2.1-vX.z*1.2+(hubFbm3(vQ*11.+uT*.5)-.5)*.5);
  if(uCloth>.5){ float n=hubFbm3(vec3(vQ.x*26.,vQ.y*7.+uT*.5,vQ.z*26.)); e=min(e,(vX.w*.25-n*mix(.032,.014,smoothstep(.70,.79,vQ.y/uTall))+.008)*3.); } return e; }
`;

const BODY_FRAG = HEAD + /* glsl */ `
void main(){
  float e=leaves(); if(e<0.) discard;
  ${PASS}
  vec3 V=normalize(cameraPosition-vP),N=normalize(vN); if(!gl_FrontFacing) N=-N; float turn=dot(N,V); if(turn<0.) N=normalize(N-V*turn); // in a crease the smooth normal leans away: bend it to the edge, never over
  vec3 n=normalize((viewMatrix*vec4(N,0.)).xyz); float nv=clamp(dot(N,V),0.,1.);
  float form=.5+.5*dot(n,normalize(vec3(.42,.66,.62))); form*=form*.35+.65; form=.10+.90*form; if(uCloth>.5) form=max(form,gl_FrontFacing?mix(.62,.26,smoothstep(0.,.35,turn)):.5); // no dark nicks where it creases
  vec3 ray=normalize(vP-cameraPosition); float heart=length(cross(ray,uHeart-cameraPosition))/uTall; heart/=1.+.06*uPulse;
  float face=length(cross(ray,uFace-cameraPosition))/uTall, skull=uCloth>.5?0.:vX.w; face=mix(9.,face,smoothstep(.2,.6,skull));
  float mark=(vX.x-.5)*(uCloth>.5?1.2:mix(2.,1.5,skull)), thin=1.-smoothstep(.06,.5,vX.y), ear=smoothstep(.041,.047,abs(vQ.x)/uTall);
  if(uCloth>.5) mark=max(mark,-.22); float th=threads(vQ,vX.z*1.6), lips=skull*(1.-smoothstep(.013,.022,length((vQ-uMouth)*vec3(.72,1.1,.8))/uTall)); nv=mix(nv,max(nv,.8),lips); nv=mix(nv,max(nv,.55),skull*smoothstep(.1,-.45,N.y)); // no hard lines in a mouth or under a jaw
  vec4 c=spiritLight(nv,form,mark,heart,face,uCloth>.5?.25:thin*(1.-skull),th*(1.-.8*skull)*(1.-.75*uCloth),0.);
  if(skull>0.){ // a face is the same light as the body, only closer to solid; the chest lights it from below, and the sun comes through what is thin
    c=mix(spiritLight(nv,form,mark,heart,9.,0.,th*.2,0.),c,mix(1.,.78,skull)); c*=mix(1.,mix(.975,.86,ear)/max(c.a,.01),skull);
    vec3 H=uHeart-vP; float hd=length(H)/uTall, low=max(0.,dot(N,normalize(H))*.62+.38)*smoothstep(0.,.45,nv)*(1.-.75*lips); c.rgb+=mix(S_gold,S_warm,.45)*low*low*skull*uChest*.055/(hd*hd+.012)*(.5+.5*form)+mix(S_rose,S_warm,.5)*ear*skull*.30; }
  // the sun catches the side that is turned to it
  c.rgb+=S_gold*uSunCol*.16*pow(1.-nv,2.4)*smoothstep(-.1,.7,dot(N,uSunDir))*c.a;
  if(uCloth>.5) c*=uSolid*smoothstep(0.,.12,e)*(1.+1.2*smoothstep(.3,.0,e));
  if(uCloth>.5){ float d=vX.w*.25, hem=smoothstep(.016,.019,d)*(1.-smoothstep(.026,.029,d))+.6*smoothstep(.033,.035,d)*(1.-smoothstep(.037,.039,d)); c.rgb+=mix(S_pale,S_gold,.35)*hem*.42*(.4+form); } // a woven edge
  float ring=exp(-e*26.); c.rgb+=mix(S_pale,S_gold,.65)*ring*1.7*step(uForm,2.2)+S_pale*ring*.5*uCloth; // the front burns as it runs
  c.rgb=ofWorld(c.rgb*uGain*mix(vec3(1.),uTint,uCloth>.5?1.:.4)); gl_FragColor=vec4(c.rgb,min(c.a,1.)); // over 1 it would take away more than there is, and leave black
}`;

const DEPTH_FRAG = HEAD + /* glsl */ `void main(){ if(leaves()<0.) discard; gl_FragColor=vec4(0.); }`;

const val = (value) => ({ value });
/** the numbers one spirit's materials share */
export const numbers = () => ({
  uHeart: val(new THREE.Vector3()), uFace: val(new THREE.Vector3()), uMouth: val(new THREE.Vector3()), uT: val(0), uTall: val(1.7), uForm: val(9), uGone: val(0), uGain: val(1), uPulse: val(0), uChest: val(1), uHubWindV: val(new THREE.Vector2(0.9, -0.42)),
  uHeadM: val(new THREE.Matrix4()), uLag: val(new THREE.Vector3()), uSun: val(0), uTint: val(new THREE.Vector3(1, 1, 1)), uWorld: val(new THREE.Vector4(1, 1, 1, 0)),
});

export function bodyMaterials(U, { cloth = false, swing = 0 } = {}) {
  const uniforms = { ...U, uCloth: val(cloth ? 1 : 0), uPuff: val(cloth ? 0.004 : 0), uSolid: val(1), uSwing: val(swing), uFlutter: val(cloth ? new THREE.Vector2(0.008, 0.02) : new THREE.Vector2()) };
  const make = (fragmentShader, o) => new THREE.ShaderMaterial({ vertexShader: BODY_VERT, fragmentShader, uniforms, side: cloth ? THREE.DoubleSide : THREE.FrontSide, ...o });
  return { depth: make(DEPTH_FRAG, { ...DEPTH_ONLY, side: swing ? THREE.DoubleSide : THREE.FrontSide }), light: make(BODY_FRAG, { ...OVER, depthWrite: false, depthFunc: THREE.LessEqualDepth }), cast: make(DEPTH_FRAG, { ...DEPTH_ONLY }) };
}

/** eyes: a soft ball in the lids' shade, a wide dark iris lit from below, a deep pupil and one spark of the sun */
export function eyeMaterial(U) {
  return new THREE.ShaderMaterial({
    uniforms: U, ...OVER, depthWrite: true,
    vertexShader: `varying vec3 vE,vN,vP; void main(){ vE=normalize(position); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*position); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `#include <common>
      #include <hub_pars>
      varying vec3 vE,vN,vP; uniform float uForm,uGain,uT;
      ${RECIPE}
      void main(){ if(uForm<.75) discard; ${PASS}
        float th=acos(clamp(vE.z,-1.,1.)), a=atan(vE.y,vE.x); const float I=.68; vec3 V=normalize(cameraPosition-vP), n=normalize((viewMatrix*vec4(vN,0.)).xyz);
        vec3 white=mix(vec3(.50,.50,.70),vec3(.74,.71,.82),.5+.4*n.y)*(1.-.5*smoothstep(.80,1.3,th));
        float k=th/I, fib=.75+.5*hubNoise(vec2(a*9.,k*2.5));
        float low=.5-.5*sin(a); vec3 iris=mix(vec3(.014,.085,.30),mix(vec3(.06,.31,.80),S_gold*.7,smoothstep(.78,.46,k)*.7),low)*fib; iris=mix(iris,S_deep*.25,smoothstep(.74,1.,k));
        vec3 c=mix(iris,white,smoothstep(.95,1.12,k)); c=mix(S_deep*.08,c,smoothstep(.33,.43,k));
        vec3 R=reflect(-V,vN), r=normalize((viewMatrix*vec4(R,0.)).xyz); c+=vec3(1.,.95,.84)*3.2*smoothstep(.990,.996,dot(n,normalize(vec3(.17,.10,.98))));
        c*=mix(1.,.55,smoothstep(.16,.5,n.y)); // the lid's shade
        gl_FragColor=vec4(c*uGain,1.)*.97; }`,
  });
}

/** brows and lashes: thin dark strokes with a little light in them */
export function browMaterial(U, map) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, tBrow: val(map) }, ...OVER, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; uniform mat4 uHeadM; void main(){ vUv=uv; vec4 w=uHeadM*vec4(position,1.); w.xyz+=normalize(cameraPosition-w.xyz)*.0012; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `#include <common>
      #include <hub_pars>
      varying vec2 vUv; uniform sampler2D tBrow; uniform float uForm,uGain;
      ${RECIPE}
      void main(){ if(uForm<.8||uHubPass!=0) discard; float a=texture2D(tBrow,vUv).r; a*=vUv.x<.5?.58:.85; gl_FragColor=vec4((S_deep*.6+S_body*.03)*uGain*a,a); }`,
  });
}

/** hair: strands that stand in the air as if it were water */
export function hairMaterial(U, { width = 0.0011 } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uWide: val(width) }, ...OVER, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `#include <common>
      #include <hub_wind>
      attribute vec3 tan_; attribute vec3 at_; varying float vU,vS,vK,vG; varying vec3 vP; uniform mat4 uHeadM; uniform vec3 uLag; uniform float uWide,uT;
      void main(){ float u=at_.y,s=at_.z; vec3 p=(uHeadM*vec4(position,1.)).xyz, t=mat3(uHeadM)*tan_; float b=u*u;
        vec2 g=hubSway(p,s); vec3 curl=vec3(sin(uT*1.9+p.y*17.+s*9.),sin(uT*1.5+p.x*21.+s*5.)*.6,cos(uT*1.7+p.y*15.+s*7.))*.5; vec3 push=uLag*b+vec3(g.x,.10,g.y)*.030*b+curl*.010*b;
        p+=push; t=normalize(t+push*2.*u/.12); vec3 V=cameraPosition-p; float d=length(V); V/=d; vec3 side=normalize(cross(t,V)); float w=uWide*(1.-.72*u)*(.6+.8*s);
        vK=sqrt(max(0.,1.-pow(dot(t,normalize(normalize(vec3(.42,.66,.62))*mat3(viewMatrix)+V)),2.))); vU=u; vS=s; vP=p; vec3 c=(uHeadM*vec4(position,1.)).xyz-uHeadM[3].xyz; vG=0.; p+=side*at_.x*w; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: `#include <common>
      #include <hub_pars>
      varying float vU,vS,vK,vG; varying vec3 vP; uniform float uForm,uGain,uGone,uT; uniform vec3 uTint; uniform vec4 uWorld;
      // the colour of the world they belong to takes over: light stays light, only its hue goes
      vec3 ofWorld(vec3 c){ float l=max(c.r,max(c.g,c.b)); return mix(c,(uWorld.rgb*(.5+.65*l)+.10*l*l)*l,uWorld.a); }
      ${RECIPE}
      void main(){ if(uHubPass!=0) discard; float grow=smoothstep(.30,.80,uForm)*(1.-smoothstep(.3,.9,uGone)); if(vU>grow) discard;
        float shine=pow(vK,14.), back=pow(max(dot(normalize(vP-cameraPosition),uSunDir),0.),5.); vec3 c=mix(S_deep*2.4,S_body*1.05,.2+.6*vS); c=mix(c,S_pale,.18+shine*.8*vS+.35*vU); c+=mix(S_pale,S_gold,.5)*(shine*.45+pow(vU,2.5)*1.1)+S_gold*uSunCol*back*(.06+.22*vU)*(.4+.9*vS);
        float a=(.50-.26*vU)*smoothstep(1.,.66,vU)*(.45+.55*vS)+.02; gl_FragColor=vec4(ofWorld(c*uGain*uTint)*a,a); }`,
  });
}
