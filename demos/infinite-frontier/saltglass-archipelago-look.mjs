import * as T from 'three';
import {SALTGLASS} from './saltglass-archipelago-field.mjs';
export function saltglassSoundings(){
 const w=new Worker(new URL('./saltglass-depth-worker.mjs',import.meta.url),{type:'module'});
 return new Promise((resolve,reject)=>{
  w.onerror=e=>{w.terminate();reject(Error(e.message||'Saltglass bathymetry unavailable'));};
  w.onmessage=({data:{buffer,res}})=>{
   w.terminate();
   const t=new T.DataTexture(new Uint8Array(buffer),res,res,T.RedFormat,T.UnsignedByteType);
   t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;resolve(t);
  };
 });
}
export const saltglassWaterDecl='uniform sampler2D saltglassSoundings; uniform float saltglassWet;';
export const saltglassWaterHook=`
 if(saltglassWet>.001){
  vec2 ll=p-vec2(${SALTGLASS.x.toFixed(1)},${SALTGLASS.z.toFixed(1)});
  vec2 q=vec2(dot(ll,vec2(.90896575,.4168708)),dot(ll,vec2(-.4168708,.90896575)));
  float m=(1.-smoothstep(1540.,2380.,abs(q.x)))*(1.-smoothstep(1860.,2465.,abs(q.y)));
  if(m>.001){
   vec2 uv=clamp(q/5200.+.5,.004,.996);
   float depth=texture2D(saltglassSoundings,uv).r*23.-9.;
   float shallows=1.-smoothstep(.62,6.9,depth);
   float crests=.62*sin(q.x*.105+q.y*.12-clock*1.04)+.31*sin(q.x*.277-q.y*.165+clock*1.23);
   float seagrass=smoothstep(.02,.08,crests*.09+.017)*(1.-shallows);
   vec3 ink=mix(vec3(.021,.220,.259),vec3(.152,.442,.377),shallows*.88);
   ink=mix(ink,vec3(.374,.609,.485),pow(shallows,3.)*.73);
   ink+=vec3(.33,.38,.32)*pow(max(0.,crests),5.)*shallows*.21-vec3(.013,.051,.039)*seagrass;
   ink=mix(ink,skyReflection,f*.28)+vec3(.98,.76,.49)*sun*.44;
   rgb=mix(rgb,ink,m*.93);
  }
 }
`;
export function coatSaltglassSand(m){
 const old=m.onBeforeCompile.bind(m),key=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  old(s);const hook='#include <normal_fragment_maps>';
  s.fragmentShader=s.fragmentShader.replace(hook,hook+`
  {
   vec3 h=pFrontier;vec2 ll=h.xz-vec2(103550.,-134670.);
   vec2 q=vec2(dot(ll,vec2(.90896575,.4168708)),dot(ll,vec2(-.4168708,.90896575)));
   float m=(1.-smoothstep(1460.,2120.,abs(q.x)))*(1.-smoothstep(1840.,2320.,abs(q.y)));
   if(m>.001){
    float shell=.63*lsN(q*.087)+.37*fBm(q*.22),dry=smoothstep(7.7,13.,h.y);
    vec3 silt=mix(vec3(.276,.192,.116),vec3(.442,.350,.222),shell);
    vec3 sand=mix(vec3(.54,.388,.240),vec3(.71,.620,.448),shell);
    vec3 brush=mix(vec3(.091,.180,.119),vec3(.192,.296,.150),shell);
    vec3 tint=mix(mix(silt,sand,dry),brush,smoothstep(18.5,37.,h.y)*.77);
    diffuseColor.rgb=mix(diffuseColor.rgb,tint,.94*m);
   }
  }
  `);
 };m.customProgramCacheKey=()=>key()+':saltglass-sand-1';
}
