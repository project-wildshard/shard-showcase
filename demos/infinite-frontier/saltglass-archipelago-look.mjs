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
export const saltglassWaterDecl=`
 uniform sampler2D saltglassSoundings;
 uniform float saltglassWet,saltglassWake;
 float sgHash(vec2 p){vec3 v=fract(vec3(p.x,p.y,p.x)*vec3(.1173,.1031,.1099));v+=dot(v,v.yzx+27.13);return fract((v.x+v.y)*v.z);}
 float sgNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(sgHash(i),sgHash(i+vec2(1,0)),f.x),mix(sgHash(i+vec2(0,1)),sgHash(i+vec2(1)),f.x),f.y);
 }
`;
export const saltglassWaterHook=`
 if(saltglassWet>.001){
  vec2 ll=p-vec2(${SALTGLASS.x.toFixed(1)},${SALTGLASS.z.toFixed(1)});
  vec2 q=vec2(dot(ll,vec2(.90896575,.4168708)),dot(ll,vec2(-.4168708,.90896575)));
  float m=(1.-smoothstep(1540.,2380.,abs(q.x)))*(1.-smoothstep(1860.,2465.,abs(q.y)));
  if(m>.001){
   vec2 uv=clamp(q/5200.+.5,.004,.996);
   float depth=max(0.,texture2D(saltglassSoundings,uv).r*23.-9.);
   float fine=1.-smoothstep(.20,2.35,max(length(dFdx(q)),length(dFdy(q))));
   float wide=1.-smoothstep(1.1,14.,max(length(dFdx(q)),length(dFdy(q))));
   vec2 bend=vec2(sgNoise(q*.035+15.),sgNoise(q*.025-26.))*4.8;
   vec3 waves=vec3(dot(q+bend,vec2(.49,.34)),dot(q-bend,vec2(-.73,.69)),dot(q+1.8*bend,vec2(1.35,.91))) - clock*vec3(.71,-1.24,1.78);
   vec2 chord=.064*vec2(.82,.57)*cos(waves.x)*wide+.036*vec2(-.73,.69)*cos(waves.y)*fine+.018*vec2(1.35,.91)*cos(waves.z)*fine;
   vec3 N=normalize(vec3(chord.x,1.,chord.y)),eye=normalize(cameraPosition-surf);
   float reflectance=.022+.56*pow(max(0.,1.-dot(N,eye)),4.);
   float ripple=.54*sin(waves.x)*wide+.30*sin(waves.y)*fine+.16*sin(waves.z)*fine;
   float shallows=1.-smoothstep(.42,6.85,depth);
   float grain=sgNoise(q*.031)*.57+sgNoise(q*.074-39.)*.28+sgNoise(q*.129+11.)*.15;
   float eelField=smoothstep(.43,.76,grain)*smoothstep(.85,2.45,depth)*(1.-smoothstep(4.3,6.7,depth));
   vec3 pigment=mix(vec3(.012,.152,.221),vec3(.208,.508,.397),shallows*.90);
   pigment=mix(pigment,vec3(.427,.625,.435),pow(shallows,4.)*.69);
   pigment=mix(pigment,vec3(.077,.258,.232),eelField*.48);
   pigment*=.96+.105*grain+.044*ripple;
   float wash=(1.-smoothstep(.35,1.06,depth))*smoothstep(.47,.81,grain+.13*wide*ripple);
   float shimmer=pow(max(.0,dot(reflect(-eye,N),normalize(waterSun))),44.);
   vec3 ink=mix(pigment,skyReflection,reflectance*.78);
   ink+=vec3(.74,.80,.64)*wash*(.11+.04*fine*ripple)+vec3(.94,.76,.51)*shimmer*.43;
   rgb=mix(rgb,ink,m*.94);
   if(saltglassWake>.001&&boatWet>.5){
    vec2 delta=p-boatShell.xy;
    float stern=-dot(delta,boatShell.zw)-3.20,side=dot(delta,vec2(boatShell.w,-boatShell.z));
    if(stern>0.&&stern<92.&&abs(side)<37.){
     float cutoff=smoothstep(0.,3.5,stern)*(1.-smoothstep(57.,92.,stern));
     float width=.57+stern*.064,edge=abs(side)-.325*stern-.80;
     float arm=exp(-edge*edge/max(.39,width*width));
     float central=exp(-side*side/max(.7,1.2+stern*.19))*exp(-stern*.056);
     float ph=stern*1.34+sgNoise(delta*.32+clock*.11)*3.2+clock*4.28;
     float tracer=.38+.62*pow(max(0.,sin(ph)),2.4);
     float flecks=smoothstep(.31,.79,sgNoise(delta*.81+vec2(clock*.72,0.)));
     float wake=cutoff*(arm*(.30+.53*tracer)+central*(.37+.63*flecks))*saltglassWake;
     rgb=mix(rgb,vec3(.77,.88,.83),wake*(.35+.20*fine));
     rgb+=vec3(.084,.112,.088)*cutoff*arm*(1.-tracer)*saltglassWake;
    }
   }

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
