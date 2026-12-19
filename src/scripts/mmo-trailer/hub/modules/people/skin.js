// What skin, eyes, hair and cloth do with light.
import * as THREE from 'three';
import { LIT, STONE_GLSL } from '../table/glow.js';

const PARS = '#include <clipping_planes_pars_fragment>';

// After the hub has lit a surface, skin takes some of it back and gives it out
// again softer and redder: red light travels furthest in flesh, so it sees a
// smoother face and a blurred shadow. The sky also glints off it.
const FLESH = /* glsl */ `
#include <lights_fragment_end>
{
  vec3 wp=hubWorldPos(), N=inverseTransformDirection(geometryNormal,viewMatrix), G=inverseTransformDirection(normalize(vNormal)*faceDirection,viewMatrix);
  vec3 Nr=normalize(mix(N,G,.62)), Ng=normalize(mix(N,G,.3));
  // another spot of skin near by for every sub-sample: the sum is a blur
  float a=6.2832*fract(uHubSeed*61.7+.13), q=sqrt(fract(uHubSeed*37.3))*.7; vec3 t=normalize(cross(G,vec3(.31,.2,.93))), b=cross(G,t); vec3 o=(t*cos(a)+b*sin(a))*q;
  vec3 c=diffuseColor.rgb*RECIPROCAL_PI;
  for(int k=0;k<2;k++){
    vec3 L=k==0?uSunDir:uSkyDir, C=k==0?uSunCol*hubCloudShade(wp.xz):uSkyCol;
    float s0,s1,s2;
    if(k==0){ s0=hubShadow(uSunNear,uSunNearM,uSunFar,uSunFarM,wp,N,L); s1=hubShadow(uSunNear,uSunNearM,uSunFar,uSunFarM,wp+o*.0045,G,L); s2=hubShadow(uSunNear,uSunNearM,uSunFar,uSunFarM,wp+o*.0016,G,L); }
    else { s0=hubShadow(uSkyNear,uSkyNearM,uSkyFar,uSkyFarM,wp,N,L); s1=hubShadow(uSkyNear,uSkyNearM,uSkyFar,uSkyFarM,wp+o*.0045,G,L); s2=hubShadow(uSkyNear,uSkyNearM,uSkyFar,uSkyFarM,wp+o*.0016,G,L); }
    float d=max(dot(N,L),0.)*s0; vec3 w=vec3(max((dot(Nr,L)+.22)/1.22,0.)*s1,max((dot(Ng,L)+.08)/1.08,0.)*s2,d);
    reflectedLight.directDiffuse+=c*C*(w-d);
    if(k==1){ vec3 Lv=normalize((viewMatrix*vec4(L,0.)).xyz); reflectedLight.directSpecular+=BRDF_GGX(Lv,geometryViewDir,geometryNormal,material)*saturate(dot(geometryNormal,Lv))*C*s2*SKIN_SHINE; }
  }
  vec3 Vw=normalize(uHubEye-wp); reflectedLight.directDiffuse+=.4*c*(stoneLight(wp,N,.1)*vec3(0.,0.,1.)+stoneLight(wp,Ng,.2)*vec3(0.,1.,0.)+stoneLight(wp,Nr,.35)*vec3(1.,0.,0.)); reflectedLight.directSpecular+=stoneGlint(wp,reflect(-Vw,N),14.)*.0011*(.3+.7*pow(1.-saturate(dot(N,Vw)),3.));
  reflectedLight.directDiffuse*=skinCav; reflectedLight.indirectDiffuse*=skinCav; reflectedLight.directSpecular*=skinCav*skinCav;
}`;

/** maps: { color, normal, rough } where rough holds roughness in red and openness in green */
export function skin(ctx, maps, { shine = 0.85, normal = 1 } = {}) {
  const m = new THREE.MeshStandardMaterial({ map: maps.color, normalMap: maps.normal, roughness: 1 });
  m.normalScale.setScalar(normal);
  Object.assign(m.defines, { SKIN_SHINE: shine.toFixed(2), ...(maps.rough ? { SKIN_MAP: '' } : {}) });
  ctx.patch(m, `skin-${shine}-${maps.rough ? 1 : 0}`, (s) => {
    s.uniforms.tRough = { value: maps.rough ?? null }; Object.assign(s.uniforms, LIT);
    s.fragmentShader = s.fragmentShader.replace(PARS, PARS + '\n' + STONE_GLSL).replace('#include <common>', '#include <common>\nuniform sampler2D tRough; float skinCav=1.;')
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=.56;
        #ifdef SKIN_MAP
        { vec2 r=texture2D(tRough,vMapUv).rg; roughnessFactor=r.r; skinCav=mix(1.,r.g,.5); }
        #endif`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        { float g=dot(diffuseColor.rgb,vec3(.3,.6,.1)); diffuseColor.rgb=mix(vec3(g),diffuseColor.rgb,.80)*vec3(.99,1.03,1.06); }`)
      .replace('#include <lights_fragment_end>', FLESH);
  });
  return m;
}

/** an eye: white, iris and pupil under a clear wet dome. The ball looks along its own +z. */
export function eyeball(ctx, map, radius) {
  const m = new THREE.MeshStandardMaterial({ map, roughness: 0.09 });
  ctx.patch(m, 'eyeball', (s) => {
    s.uniforms.uR = { value: radius }; Object.assign(s.uniforms, LIT);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying vec3 vTo;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt=position; vTo=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-position;');
    s.fragmentShader = s.fragmentShader.replace(PARS, PARS + '\n' + STONE_GLSL).replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying vec3 vTo; uniform float uR;')
      .replace('#include <map_fragment>', `
        vec3 e=vAt/uR; float th=acos(clamp(normalize(e).z,-1.,1.)); const float IR=.47;
        vec2 dir=normalize(e.xy+1e-6); vec2 uv; float lit=1.;
        if(th<IR*1.15){ // look through the dome to the iris behind it
          vec3 v=-normalize(vTo), n=normalize(e+vec3(0.,0.,.55)); vec3 r=refract(v,n,1./1.33); float k=(e.z-.865)/max(-r.z,.2); vec2 q=e.xy+r.xy*k*.8;
          float rr=length(q)/sin(IR); uv=length(q)>1e-5?normalize(q)*(rr<1.?pow(rr,1.45):min(rr,1.5))*.1113:vec2(0.); lit=mix(.8,.5,smoothstep(.75,1.05,rr)); }
        else uv=dir*(.1113+(th-IR)/(1.5708-IR)*.175);
        vec4 tx=texture2D(map,vec2(.293,1.-.701)+uv*vec2(1.,1.));
        float white=smoothstep(IR*.98,IR*1.16,th); vec3 c=tx.rgb;
        c=mix(c*vec3(.62,.6,.56)*lit, mix(c,vec3(.62,.5,.42),.35)*vec3(.80,.74,.68), white);
        float ring=exp(-pow((th-IR*1.02)/.055,2.)); c=mix(c,vec3(.30,.33,.36),ring*.5); // the pale ring of age
        c*=mix(1.,.55,smoothstep(.75,1.35,th)); diffuseColor.rgb=c;`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        { vec3 wp=hubWorldPos(), N=inverseTransformDirection(geometryNormal,viewMatrix), V=normalize(uHubEye-wp), R=reflect(-V,N);
          // what a wet eye mirrors: the bright sky before the hood's edge, the ground and table below
          float f=.035+.965*pow(1.-saturate(dot(N,V)),5.); float up=smoothstep(-.02,.06,R.y)*(1.-smoothstep(.42,.6,R.y)); vec3 sky=hubSkyBase(normalize(vec3(R.x,max(R.y,.02),R.z)))*2.4;
          reflectedLight.directSpecular+=f*(sky*up+vec3(.16,.17,.09)*(1.-smoothstep(-.1,.02,R.y))); reflectedLight.directSpecular+=f*stoneGlint(wp,R,700.)*.9; reflectedLight.directDiffuse+=BRDF_Lambert(diffuseColor.rgb)*stoneLight(wp,N,.2); }`);
  });
  return m;
}

/** hair as ribbons: light runs along it, whichever way the ribbon is turned */
export function hairs(ctx, { color = 0xcfc8bd, back = 0.5 } = {}) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.42, side: THREE.DoubleSide });
  ctx.patch(m, `hairs-${back}`, (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 along; attribute float shade; varying vec3 vAlong; varying float vShade;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvAlong=normalMatrix*along; vShade=shade;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAlong; varying float vShade;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=mix(vec3(.42,.38,.34),vec3(1.12),vShade);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{ vec3 T=normalize(vAlong), E=normalize(vViewPosition); normal=normalize(E-T*dot(E,T)); }')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        { vec3 T=normalize(vAlong), L=normalize((viewMatrix*vec4(uSunDir,0.)).xyz), E=normalize(vViewPosition); float tl=dot(T,L), s=hubShadow(uSunNear,uSunNearM,uSunFar,uSunFarM,hubWorldPos(),vec3(0.),uSunDir);
          float thru=pow(saturate(dot(-L,E)),6.); reflectedLight.directDiffuse+=diffuseColor.rgb*uSunCol*s*sqrt(max(0.,1.-tl*tl))*(.06+thru*${back.toFixed(2)}); }`);
  });
  return m;
}
