// The hub's light and air, patched into three's own shader chunks, so any
// stock material (Standard, Physical, Lambert, Phong, Toon, Basic) is lit by
// the hub's sun and sky and fades in its haze with no work by the module.
//
// Defines a material may set (material.defines.X = ''):
//   HUB_NOFLIP        keep a double-sided surface's own normal (leaves, grass)
//   HUB_TRANS 0.6     light through a thin surface, with that strength
//   HUB_NOHAZE        no haze
//   HUB_WRAP 0.3      soft wrap of the sun round the edge (cloth, skin)
import * as THREE from 'three';
import { SKY_GLSL } from './sky.js';

const C = THREE.ShaderChunk;

const v3 = (x = 0, y = 0, z = 0) => ({ value: new THREE.Vector3(x, y, z) });

/** one set of uniforms shared by every material of the hub */
export const hub = {
  uHubPass: { value: 0 }, // 0 picture, 1 mask, 2 depth, 3 shadow map
  uHubMask: { value: 1 },
  uHubTime: { value: 0 }, // seconds
  uHubSeed: { value: 0 }, // sub-sample 0..1
  uHubWind: { value: new THREE.Vector4(0.9, -0.42, 1, 1) }, // x, z, strength, speed
  uHubInvProj: { value: new THREE.Matrix4() },
  uHubCamWorld: { value: new THREE.Matrix4() },
  uHubEye: v3(),
  uHubRes: { value: new THREE.Vector2(1920, 1080) },
  uSunDir: v3(0, 1, 0), uSunCol: v3(), // irradiance on a surface facing it
  uSkyDir: v3(0, 1, 0), uSkyCol: v3(), // this sub-sample's piece of sky
  uBounce: v3(),
  uSunNear: { value: null }, uSunFar: { value: null }, uSkyNear: { value: null }, uSkyFar: { value: null },
  uSunNearM: { value: new THREE.Matrix4() }, uSunFarM: { value: new THREE.Matrix4() },
  uSkyNearM: { value: new THREE.Matrix4() }, uSkyFarM: { value: new THREE.Matrix4() },
  uTexel: { value: new THREE.Vector2(0.02, 0.1) }, // metres per shadow texel, near and far
  // haze: density at y=0, 1/scale height, start, cap
  uHaze: { value: new THREE.Vector4(0.0006, 1 / 60, 10, 0.94) },
  uFloor: { value: new THREE.Vector4(0, -26, -60, 0) }, // mist under the land: how much, where it starts, where it is whole, light in it
  uCloudShade: { value: new THREE.Vector4(0, 0.0042, 3.1, 1.7) }, // shadows of clouds on the land: depth, 1/size, shift x, z
  uZenith: v3(), uHorizon: v3(), uHorizonSun: v3(), uGlow: v3(), uBelow: v3(),
};

C.hub_noise = /* glsl */ `
float hubHash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float hubHash3(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float hubNoise(vec2 p){ vec2 i=floor(p),f=p-i; vec2 u=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hubHash(i),hubHash(i+vec2(1,0)),u.x),mix(hubHash(i+vec2(0,1)),hubHash(i+vec2(1,1)),u.x),u.y); }
float hubNoise3(vec3 p){ vec3 i=floor(p),f=p-i; vec3 u=f*f*(3.-2.*f);
  return mix(mix(mix(hubHash3(i),hubHash3(i+vec3(1,0,0)),u.x),mix(hubHash3(i+vec3(0,1,0)),hubHash3(i+vec3(1,1,0)),u.x),u.y),
    mix(mix(hubHash3(i+vec3(0,0,1)),hubHash3(i+vec3(1,0,1)),u.x),mix(hubHash3(i+vec3(0,1,1)),hubHash3(i+vec3(1,1,1)),u.x),u.y),u.z); }
float hubFbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*hubNoise(p); p=mat2(1.616,1.212,-1.212,1.616)*p+7.3; a*=.5; } return s; }
float hubFbm3(vec3 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*hubNoise3(p); p=p.yzx*2.03+vec3(3.1,7.7,1.3); a*=.5; } return s; }
`;

// bend a point by the wind: \`amount\` metres at full gust. The same gust field
// crosses grass, leaves, cloth and smoke, so the land moves as one.
C.hub_wind = /* glsl */ `
uniform float uHubTime; uniform vec4 uHubWind;
float hubGust(vec2 xz){ vec2 w=uHubWind.xy; float t=uHubTime*uHubWind.w; vec2 a=xz-w*t*7.; vec2 across=vec2(-w.y,w.x);
  float s=dot(a,w)*.055, c=dot(a,across)*.021;
  float g=hubNoise(vec2(s,c)); float h=hubNoise(vec2(s*3.1,c*4.7)+9.); return (g*g*1.3+h*.35)*uHubWind.z; }
vec2 hubSway(vec3 root,float ph){ float g=hubGust(root.xz); float t=uHubTime*uHubWind.w;
  float f=sin(t*5.2+ph*6.28+root.x*.9)*.5+sin(t*8.7+ph*12.1+root.z*1.1)*.3;
  return uHubWind.xy*(.12+g+f*(.05+.14*g))+vec2(-uHubWind.y,uHubWind.x)*f*(.03+.1*g); }
`;

C.hub_pars = /* glsl */ `
uniform int uHubPass; uniform float uHubMask;
uniform mat4 uHubInvProj; uniform mat4 uHubCamWorld; uniform vec3 uHubEye; uniform vec2 uHubRes;
uniform vec3 uSunDir,uSunCol,uSkyDir,uSkyCol,uBounce;
uniform vec4 uHaze,uFloor,uCloudShade;
${SKY_GLSL}
// where this fragment is in the world (perspective passes)
vec3 hubWorldPos(){ vec4 d=uHubInvProj*vec4(gl_FragCoord.xy/uHubRes*2.-1.,.5,1.); vec3 r=d.xyz/d.w; r/=-r.z;
  return (uHubCamWorld*vec4(r/gl_FragCoord.w,1.)).xyz; }
// the mist under the land, with the light of the gaps in it
vec3 hubFloorCol(vec3 wp){ vec2 g=abs(mod(wp.xz+562.5*.5,vec2(562.5))-562.5*.5); float gap=pow(smoothstep(46.,0.,281.25-max(g.x,g.y)),1.6);
  return uSunCol*.17+mix(uHorizon,uZenith,.45)*.42+vec3(.34,.95,.88)*gap*uFloor.w; }
float hubCloudShade(vec2 xz){ if(uCloudShade.x<=0.) return 1.; return 1.-uCloudShade.x*smoothstep(.53,.66,hubFbm(xz*uCloudShade.y+uCloudShade.zw)); }
// one air for everything: thicker low down, warm toward the sun, blue away
vec3 hubHaze(vec3 col,vec3 wp){
  vec3 v=wp-uHubEye; float dist=length(v); vec3 d=v/max(dist,1e-3);
  float far=max(dist-uHaze.z,0.), k=uHaze.y, dy=d.y*far*k;
  float t=abs(dy)<.001?1.:(1.-exp(-dy))/dy;
  float od=uHaze.x*exp(-max(uHubEye.y,-40.)*k)*far*min(t,40.);
  float f=min(1.-exp(-od),uHaze.w);
  if(uFloor.x>0.){ float m=uFloor.x*smoothstep(uFloor.y,uFloor.z,wp.y); col=mix(col,hubFloorCol(wp),m); }
  return mix(col,hubAir(d),f);
}
vec4 hubPassOut(float a){
  if(uHubPass==2) return vec4(1./gl_FragCoord.w,0.,0.,1.);
  return vec4(uHubMask,uHubMask,uHubMask,1.);
}
`;

const SHADOW = /* glsl */ `
uniform highp sampler2DShadow uSunNear,uSunFar,uSkyNear,uSkyFar;
uniform mat4 uSunNearM,uSunFarM,uSkyNearM,uSkyFarM; uniform vec2 uTexel; uniform float uHubSeed;
float hubShadow(highp sampler2DShadow mapN,mat4 mN,highp sampler2DShadow mapF,mat4 mF,vec3 wp,vec3 n,vec3 l){
  float ndl=clamp(dot(n,l),0.,1.); float off=1.+2.5*(1.-ndl);
  vec3 c=(mN*vec4(wp+n*uTexel.x*off+l*uTexel.x,1.)).xyz; vec3 e=abs(c-.5);
  if(max(e.x,max(e.y,e.z))<.495-.07*uHubSeed) return texture(mapN,vec3(c.xy,c.z));
  c=(mF*vec4(wp+n*uTexel.y*off+l*uTexel.y,1.)).xyz; e=abs(c-.5);
  if(max(e.x,max(e.y,e.z))<.495) return texture(mapF,vec3(c.xy,c.z));
  return 1.;
}
`;

C.common += /* glsl */ `
#ifndef HUB_COMMON
#define HUB_COMMON
#include <hub_noise>
#endif
`;

// vertex shaders: the wind is there for any material that asks for it
C.clipping_planes_pars_fragment += '\n#include <hub_pars>\n';
C.lights_pars_begin += SHADOW;

C.normal_fragment_begin = C.normal_fragment_begin.replace(
  'float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;',
  `#ifdef HUB_NOFLIP
  float faceDirection = 1.0;
  #else
  float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
  #endif`,
);

// masks, depth and shadow maps need no light: leave as soon as alpha is known
const early = `if(uHubPass!=0){ gl_FragColor=hubPassOut(diffuseColor.a); return; }\n`;
for (const k of ['lights_physical_fragment', 'lights_lambert_fragment', 'lights_phong_fragment', 'lights_toon_fragment']) C[k] = early + C[k];

C.lights_fragment_end = /* glsl */ `
#define HUB_LIT
{
  vec3 hubWp=hubWorldPos();
  vec3 hubN=inverseTransformDirection(geometryNormal,viewMatrix);
  IncidentLight hubL; hubL.visible=true;
  #ifndef HUB_AO
  #define HUB_AO 1.
  #endif
  float hubSun=hubShadow(uSunNear,uSunNearM,uSunFar,uSunFarM,hubWp,hubN,uSunDir)*hubCloudShade(hubWp.xz);
  float hubSky=hubShadow(uSkyNear,uSkyNearM,uSkyFar,uSkyFarM,hubWp,hubN,uSkyDir)*HUB_AO;
  hubL.direction=normalize((viewMatrix*vec4(uSunDir,0.)).xyz); hubL.color=uSunCol*hubSun;
  RE_Direct(hubL,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  #ifdef HUB_WRAP
  { float w=HUB_WRAP, d=dot(hubN,uSunDir); reflectedLight.directDiffuse+=BRDF_Lambert(diffuseColor.rgb)*uSunCol*hubSun*(max(0.,(d+w)/(1.+w))-max(d,0.)); }
  #endif
  #ifdef HUB_TRANS
  { // the sun and the sky through a leaf: greener and warmer than off it
    vec3 tc=pow(diffuseColor.rgb,vec3(.8))*vec3(1.3,1.1,.5);
    float through=.35+.65*pow(clamp(dot(normalize(hubWp-uHubEye),uSunDir)*.5+.5,0.,1.),3.);
    reflectedLight.directDiffuse+=BRDF_Lambert(tc)*(uSunCol*hubSun*through+uSkyCol*hubSky*.25)*HUB_TRANS*HUB_AO;
  }
  #endif
  hubL.direction=normalize((viewMatrix*vec4(uSkyDir,0.)).xyz); hubL.color=uSkyCol*hubSky;
  reflectedLight.directDiffuse+=saturate(dot(geometryNormal,hubL.direction))*hubL.color*BRDF_Lambert(diffuseColor.rgb);
  // light back off the sunlit ground, where the ground is open to the sky
  reflectedLight.indirectDiffuse+=uBounce*(.55-.45*hubN.y)*(.25+.75*hubSky)*BRDF_Lambert(diffuseColor.rgb);
}
` + C.lights_fragment_end;

C.opaque_fragment = `if(uHubPass!=0){ gl_FragColor=hubPassOut(diffuseColor.a); return; }
${C.opaque_fragment}
#if defined(HUB_LIT) && !defined(HUB_NOHAZE)
  gl_FragColor.rgb=hubHaze(gl_FragColor.rgb,hubWorldPos());
#endif
`;

/** adds the shared uniforms; a module that needs its own hook calls patch() */
function attach(shader) { Object.assign(shader.uniforms, hub); }
THREE.Material.prototype.onBeforeCompile = attach;

/** run fn(shader) on a material as well as the hub's own hook; key names the variant */
export function patch(material, key, fn) {
  material.onBeforeCompile = (shader, renderer) => { attach(shader); fn(shader, renderer); };
  material.customProgramCacheKey = () => key;
  return material;
}
