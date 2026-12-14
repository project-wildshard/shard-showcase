import * as T from 'three';

const shade=`
float swvT(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));a+=dot(a,a.yxz+19.19);return fract((a.x+a.y)*a.z);}
float swvN(vec2 p){vec2 i=floor(p),s=fract(p);s=s*s*(3.-2.*s);return mix(mix(swvT(i),swvT(i+vec2(1,0)),s.x),mix(swvT(i+vec2(0,1)),swvT(i+vec2(1.)),s.x),s.y);}
float swvRow(vec2 p,float x,float z,vec2 wh){vec2 a=(p-vec2(x,z))/wh;return 1.-smoothstep(.51,1.15,length(a));}
`;
const terrain=`
  float mask=smoothstep(-68.,-59.,w.x)*(1.-smoothstep(-18.,-9.,w.x))*smoothstep(-143.,-129.,w.z)*(1.-smoothstep(-72.,-57.,w.z));
  if(mask>.001){
   float lo=swvN(w.xz*vec2(.073,.092)),wet=swvN(w.xz*vec2(.19,.12)),dry=swvN(w.xz*.58);
   float turf=swvN(w.xz*3.9),grain=swvN(w.xz*27.1)*pix;
   float lines=.5+.5*sin(w.z*.42+w.x*.23+1.3*lo);
   vec3 lime=mix(vec3(.105,.137,.078),vec3(.234,.252,.139),lo*.51+.19*wet+.24*lines);
   float hay=swvRow(w.xz,-56.5,-102.3,vec2(11.7,27.4))*.69+swvRow(w.xz,-21.1,-103.8,vec2(9.13,18.6))*.43;
   vec3 dust=mix(vec3(.193,.159,.089),vec3(.351,.293,.160),.20+.32*lo+.42*dry);
   vec3 sod=mix(lime,dust,hay*.92);
   float shortGrass=(.5+.5*sin(w.x*1.37+w.z*.48+wet*2.9))*(.38+.62*dry);
   sod*=.82+.16*turf+.17*shortGrass+.11*grain;
   vec2 center=vec2(mix(-38.,-36.,smoothstep(-91.,-69.,w.z)),w.z);
   float close=1.-smoothstep(3.7,7.4,abs(w.x-center.x));
   sod=mix(sod,dust*.83,close*(.31+.28*wet));
   float passes=1.-smoothstep(.23,.43,abs(abs(w.x-center.x)-5.8+.24*sin(w.z*.33)));
   sod=mix(sod,sod*vec3(.69,.76,.71),passes*.63*wet);
   diffuseColor.rgb=mix(diffuseColor.rgb,sod,mask*.88);
   roughnessFactor=mix(roughnessFactor,.94-.12*wet,mask);
  }
`;
const walk=`
  float x0=mix(-38.,-36.,smoothstep(-90.,-70.,w.z));
  float x=w.x-x0+.15*sin(w.z*.63)+.24*sin(w.z*.167);
  float region=smoothstep(-146.,-135.,w.z)*(1.-smoothstep(-66.,-59.,w.z));
  float apron=smoothstep(-91.,-72.,w.z);
  float grain=swvN(w.xz*24.51)*pix,avg=swvN(w.xz*vec2(1.92,.78)),face=swvN(w.xz*.29);
  float rut=exp(-18.*pow(abs(x)-1.17,2.));
  vec3 dust=mix(vec3(.172,.134,.084),vec3(.336,.271,.164),.24+.59*face);
  float rockMix=smoothstep(.62,.89,avg*.75+grain*.26);
  vec3 road=mix(dust,vec3(.340,.318,.242),rockMix*.63);
  vec2 c=w.xz/vec2(.67,.47)+vec2(.39*mod(floor(w.z/.47),2.),0.);
  vec2 f=min(fract(c),1.-fract(c))*vec2(.67,.47);
  float away=min(f.x,f.y)+.015*swvN(w.xz*18.);
  float grout=1.-smoothstep(.015,.062,away);
  float chip=swvT(floor(c)),weather=swvN(w.xz*4.1);
  vec3 stone=mix(vec3(.215,.207,.154),vec3(.407,.360,.263),.11+.69*chip+.18*face);
  stone=mix(stone,stone*.58,grout*.79);
  float wear=mix(.33,.67,swvN(vec2(w.x*.31,w.z*.84)));
  road=mix(road,stone,apron*.94*(.49+.51*wear));
  float verge=smoothstep(2.22,3.51,abs(x))*swvN(w.xz*vec2(.62,1.17));
  road=mix(road,dust*.82,verge*.53);
  road*=.88+.16*avg+.12*grain+.06*weather-.19*rut;
  diffuseColor.rgb=mix(diffuseColor.rgb,road,region*.97);
  roughnessFactor=mix(roughnessFactor,.92-.20*rut-.08*apron,region);
`;
function wrap(old,key,src){
 const edited=old.clone();
 edited.customProgramCacheKey=()=>old.customProgramCacheKey()+'|stable-working-verge-1|'+key;
 edited.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  const k='#include <normal_fragment_begin>';
  const vars=`
  vec3 viewP=-vViewPosition,w=cameraPosition+vec3(dot(viewMatrix[0].xyz,viewP),dot(viewMatrix[1].xyz,viewP),dot(viewMatrix[2].xyz,viewP));
  float pix=1.-smoothstep(.026,.093,max(length(dFdx(w.xz)),length(dFdy(w.xz))));`;
  if(!s.fragmentShader.includes(k))throw Error('Original stable material shader stage is unavailable');
  s.fragmentShader=shade+s.fragmentShader.replace(k,'{'+vars+src+'}\n'+k);
 };
 return edited;
}
export function buildStableWorkingVergeFabric(scene,base){
 const field=base.getObjectByName('WIP_precinct_ground'),track=base.getObjectByName('Paddock_central_route'),
  olderRoad=base.getObjectByName('Stable_to_paddock_approach'),ovalChute=base.getObjectByName('Paddock_to_oval_chute_12m'),
  banks=scene.getObjectByName('Stable paddock scalloped turf banks beyond the hoof track');
 if(!banks||[field,track,olderRoad,ovalChute].some(q=>!q?.isMesh||!q.material?.isMeshStandardMaterial))throw Error('Stable work verges need the original paddock and course footprints');
 const rows=[field,...banks.children,track,olderRoad,ovalChute].map((o,i)=>{
  const old=o.material,pasture=i<=banks.children.length;
  return {o,geo:o.geometry,old,newMat:wrap(old,pasture?'turf':'hoof-road',pasture?terrain:walk)};
 });
 function toggle(on){
  for(const {o,geo,old,newMat} of rows){if(o.geometry!==geo)throw Error('Original paddock road or new cosmetic banks moved');o.material=on?newMat:old;}
 }
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,originalFootingUnchanged:true,threeStableRouteSurfaces:true,terrainAndBermSurfaces:1+banks.children.length,
  sourceObjects:rows.map(r=>r.o.name),paintSpanMeters:87,nativePathAxesRetained:true,addedDraws:0,addedColliders:0}};
}
