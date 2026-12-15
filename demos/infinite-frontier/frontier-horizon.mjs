import {frostglassZone} from './frostglass-inlet-field.mjs';
import {thunderglassZone} from './thunderglass-basin-field.mjs';
import {EMBERBRAID,emberBraidZone,emberLocal,emberAxis} from './emberbraid-fan-field.mjs';
import {NACRE,nacreZone} from './nacre-sound-field.mjs';
import {isKestrelGates,kestrelSeat} from './kestrel-gates.mjs';
import {cloudRootSeat,cloudRootShelter} from './cloudroot-vale.mjs';
import {crownSeat} from './arc-crown-cirque.mjs';
import {GLASSCOIL,glassCoilLocal} from './glasscoil-caldera.mjs';
// The walk mesh stops at the streamed window; these sparse distance bands
// read the same geological field out to 24 km without creating collision,
// trees or physics outside the active chunk window.
import * as T from 'three';
import {land,TILE,WATER,tileHeight,renderedHeight,FAR} from './world.mjs';
import {climate} from './frontier-climate.mjs';
import {glassArcAxis} from './glasscoil-volcanic-arc.mjs';
const radii=[5.5*TILE,6.25*TILE,7.4*TILE,9.1*TILE,11.4*TILE,14.3*TILE,17.8*TILE,22.3*TILE,27.4*TILE,33*TILE,41*TILE,51*TILE,64*TILE,78*TILE,94*TILE];
const cuts=176;
const crownCentre=crownSeat(0,0),cloudCentre=cloudRootSeat(0,0),kestrelCentre=kestrelSeat(0,0);
const wide=[5.5,5.82,6.14,6.51,6.95,7.51,8.18,8.96,9.91,11.03,12.36,13.97,15.88,18.3,21.6,27.4,33,41,51,64,78,94].map(x=>x*TILE);
const terra=['#687c67','#b08758','#657e67','#877b6b'].map(v=>new T.Color(v));
const emberDune=new T.Color('#af8770'),emberRock=new T.Color('#a06b54'),emberSalt=new T.Color('#c4a790');
const frost=new T.Color('#afc5ca'),sea=new T.Color('#527f8b'),grass=new T.Color('#657651'),slate=new T.Color('#747d82');
const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false});
const horizonCache=new Map();
const kestrelRubble=new T.Color('#8d8a71'),kestrelSlate=new T.Color('#61757b');
const valeMoss=new T.Color('#576b48'),valeRock=new T.Color('#5e6455');
const arcAsh=new T.Color('#8a7761'),arcHigh=new T.Color('#665b58'),arcGlass=new T.Color('#586164');
const fade=(a,b,x)=>{const q=Math.min(1,Math.max(0,(x-a)/(b-a)));return q*q*(3-2*q);};
const emberHorizonOrigin={value:new T.Vector2()};
const E1=Math.cos(EMBERBRAID.yaw).toFixed(9),E2=Math.sin(EMBERBRAID.yaw).toFixed(9);
const emberHorizonCut=`
 vec2 oceanP=farSceneP.xz+emberHorizonOrigin-vec2(${Number(EMBERBRAID.x).toFixed(1)},${Number(EMBERBRAID.z).toFixed(1)});
 if(abs(oceanP.x)<13510.&&abs(oceanP.y)<11400.){
  vec2 loc=vec2(dot(oceanP,vec2(${E1},-${E2})),dot(oceanP,vec2(${E2},${E1})));
  float s=loc.x;
  if(abs(s)<11380.){
   float a=207.*sin(s*.000716+.33)+121.*sin(s*.00169-1.24)+46.*sin(s*.00398+.10);
   float A=sin(s*.00115+.60),B=sin(s*.00383+.83),main=44.+17.*A*A+15.*B*B;
   float ep=smoothstep(.34,.61,sin(s*.000283+.72)),wp=smoothstep(.35,.71,cos(s*.000419-1.12));
   float eastern=(205.+83.*sin(s*.00108+.52)+106.*sin(s*.000412+.61))*ep;
   float western=(182.+45.*sin(s*.00139+2.25)+102.*cos(s*.00038+.62))*wp;
   float ew=(38.+14.*sin(s*.00176))*ep,ww=(36.+11.*cos(s*.00171))*wp;
   float bu=loc.y-a, taper=1.-smoothstep(10200.,11380.,abs(s));
   float bed=min(abs(bu)-main*(.78+.35*taper),min(ew>5.?abs(bu-eastern)-ew*1.09:999.,ww>5.?abs(bu+western)-ww*1.09:999.));
   if(bed<0.&&taper>.045&&farSceneP.y<43.)discard;
  }
 }
`;
mat.onBeforeCompile=s=>{
 s.uniforms.emberHorizonOrigin=emberHorizonOrigin;
 s.uniforms.horizonMist={value:new T.Color('#a8b7ba')};
 s.uniforms.horizonLight={value:new T.Color('#fff0db')};
 mat.userData.uniforms=s.uniforms;
 s.vertexShader='varying vec3 farSceneP; varying vec3 farSmoothN;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n farSceneP=(modelMatrix*vec4(transformed,1.)).xyz;\n farSmoothN=normalize(mat3(modelMatrix)*normal);');
 s.fragmentShader='varying vec3 farSceneP; varying vec3 farSmoothN; uniform vec3 horizonMist; uniform vec3 horizonLight; uniform vec2 emberHorizonOrigin;\n'+s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 ${emberHorizonCut}
 vec3 q=farSceneP-cameraPosition;
 float d=length(q.xz);
 float low=smoothstep(75.,515.,farSceneP.y);
 float haze=clamp(1.-exp(-d*(.00011-.000026*low)),0.,.92);
 vec3 N=normalize(farSmoothN+vec3(0.,.0001,0.));
 N*=N.y<0.?-1.:1.;
 float lit=.67+.33*max(0.,dot(N,normalize(vec3(-.58,.57,-.36))));
 diffuseColor.rgb=mix(diffuseColor.rgb*lit*horizonLight,horizonMist,haze);
 `);
};
mat.customProgramCacheKey=()=>'frontier-terrain-horizon-with-exact-ember-beds-4';
export function horizonRingPoint(cx,cz,ri,j,steps=cuts,levels=radii){
 const t=4*(j%steps)/steps,face=Math.floor(t),f=(t-face)*2-1,r=levels[ri],u=[f,1,-f,-1][face],v=[-1,f,1,-f][face];
 return {x:(cx+.5)*TILE+r*u,z:(cz+.5)*TILE+r*v};
}
function farSurface(x,z){
 const a=Math.round(x/32)*32,b=Math.round(z/32)*32,key=a+':'+b;
 let q=horizonCache.get(key);
 if(q)return q;
 const h=land(a,b),loc=climate(a,b,h),c=grass.clone();
 for(let i=0;i<4;i++)c.lerp(terra[i],(loc.macro?.blend[i]??0)*.76);
 c.lerp(slate,fade(110,340,h.y)*.59).lerp(frost,fade(200,355,h.y)*Math.max(.13,loc.w[0]));
 const arc=glassCoilLocal(a,b);
 if(arc.u>6700&&arc.u<71100){
  const flank=1-fade(11000,20700,Math.abs(arc.v-glassArcAxis(arc.u)));
  const mass=fade(6700,13400,arc.u)*(1-fade(60900,71100,arc.u))*flank;
  if(mass>.004){
   const tint=arcAsh.clone().lerp(arcHigh,fade(190,425,h.y))
    .lerp(arcGlass,fade(490,775,h.y)*.47);
   c.lerp(tint,mass*.92);
   const wet=cloudRootShelter(arc.u,arc.v);
   if(wet>.001){
    const humid=valeMoss.clone().lerp(valeRock,fade(245,468,h.y)*.83);
    c.lerp(humid,wet*.93);
   }

  }
 }

 if(isKestrelGates(a,b))c.lerp(kestrelRubble.clone().lerp(kestrelSlate,fade(128,440,h.y)*.92),.87);
 const ember=emberBraidZone(a,b);
 if(ember>.008){
  const q=emberLocal(a,b),e0=Math.abs(q.v-emberAxis(q.s));
  const russet=emberDune.clone().lerp(emberRock,fade(68,210,h.y)*.91)
     .lerp(emberSalt,(1-fade(184,660,e0))*.52);
  c.lerp(russet,ember*.98);
 }
 const thunder=thunderglassZone(a,b);
 if(thunder>.008)c.lerp(new T.Color('#82846b').lerp(new T.Color('#59666d'),fade(83,339,h.y)).lerp(new T.Color('#a4b1ad'),fade(264,427,h.y)*.71),thunder*.95);
 const frostglass=frostglassZone(a,b);
 if(frostglass>.008)c.lerp(new T.Color('#899a8d').lerp(new T.Color('#637f89'),fade(11,196,h.y)),frostglass*.91);
 if(h.y<WATER+1.2)c.lerp(sea,1.-fade(WATER-.4,WATER+1.2,h.y));
 q={y:Math.max(WATER+.038,h.y),bed:h.y,c};
 if(horizonCache.size>=44000)horizonCache.delete(horizonCache.keys().next().value);
 horizonCache.set(key,q);return q;
}
function edge(cx,cz,x,z){
 const a=Math.floor(x/TILE),b=Math.floor(z/TILE),i=Math.round((x/TILE-a)*FAR),j=Math.round((z/TILE-b)*FAR);
 return tileHeight(a,b,i,j,FAR)-.07;
}
// The nearest horizon bands use the same detailed material as the walking
// tiles. Cut its river coverage too, but only on this horizon-only clone.
function emberNearCutMaterial(ground){
 const m=ground.clone();
 m.onBeforeCompile=(s,r)=>{
  ground.onBeforeCompile(s,r);
  s.uniforms.emberHorizonOrigin=emberHorizonOrigin;
  s.vertexShader='varying vec3 emberHorizonP;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n emberHorizonP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 emberHorizonP; uniform vec2 emberHorizonOrigin;\n'+s.fragmentShader.replace('#include <color_fragment>',
   '#include <color_fragment>\n'+emberHorizonCut.replaceAll('farSceneP','emberHorizonP'));
 };
 m.customProgramCacheKey=()=>ground.customProgramCacheKey()+':horizon-only-ember-channel';
 return m;
}
export function makeFrontierHorizon(){
 const root=new T.Group();root.name='Sparse same-field frontier horizon';let mesh,current='',groundMat=null,emberGroundMat=null,glassMode=false,crownMode=false,cloudMode=false,kestrelMode=false,nacreMode=false,emberMode=false,thunderMode=false,frostglassMode=false;
 return {root,detailWith(m,origin){groundMat=m;if(emberGroundMat)emberGroundMat.dispose();emberGroundMat=null;if(origin)emberHorizonOrigin.value=origin;},update(cx,cz,enabled,mist){
  root.visible=enabled;
  if(mat.userData.uniforms)mat.userData.uniforms.horizonMist.value.copy(mist);
  if(!enabled||current===cx+':'+cz)return;
  current=cx+':'+cz;
  glassMode=!!groundMat&&Math.hypot((cx+.5)*TILE-GLASSCOIL.x,(cz+.5)*TILE-GLASSCOIL.z)<3250;
  crownMode=!!groundMat&&Math.hypot((cx+.5)*TILE-crownCentre.x,(cz+.5)*TILE-crownCentre.z)<3840;
  cloudMode=!!groundMat&&Math.hypot((cx+.5)*TILE-cloudCentre.x,(cz+.5)*TILE-cloudCentre.z)<4530;
  kestrelMode=!!groundMat&&Math.hypot((cx+.5)*TILE-kestrelCentre.x,(cz+.5)*TILE-kestrelCentre.z)<4640;
  nacreMode=!!groundMat&&nacreZone((cx+.5)*TILE,(cz+.5)*TILE)>.48;
  emberMode=!!groundMat&&emberBraidZone((cx+.5)*TILE,(cz+.5)*TILE)>.48;
  thunderMode=!!groundMat&&thunderglassZone((cx+.5)*TILE,(cz+.5)*TILE)>.37;
  frostglassMode=!!groundMat&&frostglassZone((cx+.5)*TILE,(cz+.5)*TILE)>.43;
  const detail=glassMode||crownMode||cloudMode||kestrelMode||nacreMode||emberMode||thunderMode||frostglassMode;
  const levels=detail?wide:radii,count=detail?352:cuts,inner=count*4;
  const P=[],C=[],I=[],nearEnd=emberMode?10:15;let split=0;
  for(let ri=0;ri<levels.length;ri++)for(let j=0;j<(ri===0?inner:count);j++){
   const p=horizonRingPoint(cx,cz,ri,j,ri===0?inner:count,levels),s=farSurface(p.x,p.z);
   const volcanic=(glassMode&&Math.hypot(p.x-GLASSCOIL.x,p.z-GLASSCOIL.z)<5460)||
    (crownMode&&Math.hypot(p.x-crownCentre.x,p.z-crownCentre.z)<6770)||
    (cloudMode&&Math.hypot(p.x-cloudCentre.x,p.z-cloudCentre.z)<7350)||
    (kestrelMode&&Math.hypot(p.x-kestrelCentre.x,p.z-kestrelCentre.z)<7120)||
    (nacreMode&&Math.hypot(p.x-NACRE.x,p.z-NACRE.z)<11200)||
    (frostglassMode&&frostglassZone(p.x,p.z)>.018)||
    (thunderMode&&thunderglassZone(p.x,p.z)>.01)||
    (emberMode&&emberBraidZone(p.x,p.z)>.012&&Math.hypot(p.x-(cx+.5)*TILE,p.z-(cz+.5)*TILE)<11800);
   // The enhanced perimeter has exactly two samples per far-grid
   // interval. Use the actual streamed triangles at both samples, not a
   // rounded vertex height or a vertical offset that leaves a light leak.
   const y=ri===0?(volcanic?renderedHeight(Math.floor(p.x/TILE),Math.floor(p.z/TILE),p.x,p.z,FAR):Math.max(WATER+.029,edge(cx,cz,p.x,p.z))):(volcanic?s.bed:s.y);
   // Coarse eroded triangles may straddle a narrow bend and leave white holes
   // in an otherwise dry bank. Seal those interpolated faces, then let the
   // same analytic channel footprint cut only the correct wet bands.
   const drawY=emberMode&&ri>=1&&emberBraidZone(p.x,p.z)>.025?Math.max(WATER+.035,y):y;

   if(ri===nearEnd&&j===0)split=I.length;
   P.push(p.x,drawY,p.z);C.push(...s.c.toArray());
   if(ri===1){
    const one=j*4,three=inner+j,four=inner+(j+1)%count;
    for(let k=0;k<4;k++)I.push((one+k)%inner,(one+k+1)%inner,three);
    I.push((one+4)%inner,four,three);
   }else if(ri>1){
    const one=inner+(ri-2)*count+j,two=inner+(ri-2)*count+(j+1)%count,three=inner+(ri-1)*count+j,four=inner+(ri-1)*count+(j+1)%count;
    I.push(one,two,three,two,four,three);
   }
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();
  if(detail){g.addGroup(0,split,0);g.addGroup(split,I.length-split,1);}
  if(mesh){root.remove(mesh);mesh.geometry.dispose();}
  if(emberMode&&!emberGroundMat)emberGroundMat=emberNearCutMaterial(groundMat);
  mesh=new T.Mesh(g,detail?[emberMode?emberGroundMat:groundMat,mat]:mat);mesh.receiveShadow=detail;root.add(mesh);
 },receipt(){return {visible:root.visible&&!!mesh,outerRadius:radii.at(-1),triangles:mesh?mesh.geometry.index.count/3:0,retainedHeightSamples:horizonCache.size,calderaDetail:glassMode,crownDetail:crownMode,cloudDetail:cloudMode,kestrelDetail:kestrelMode,nacreDetail:nacreMode,emberDetail:emberMode,emberAnalyticChannels:emberMode,emberNearAnalyticChannels:emberMode&&!!emberGroundMat,thunderDetail:thunderMode,frostglassDetail:frostglassMode};}};
}
