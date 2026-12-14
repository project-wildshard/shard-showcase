import * as T from 'three';
import {WoodlandSurface,plantWoodlandCrown,makeWoodlandBranch} from './stable-field-windbreak.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const colors=[
 ['#314737','#577350','#96a16b','#a7ab83'],
 ['#354f43','#52755d','#829d79','#abc9a0'],
 ['#485944','#73805e','#acaf7c','#b6b590']
].map(a=>a.map(C));
const strata=[[-88,-75,3.6,5.1],[-78,-64,4.5,6.5],[-61,-46,3.1,5.15],[-46,-32,3.5,5.3],[-34,-18,2.6,4.6]];
function r(k){
 let x=k>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};
}
function paint(old){
 const material=old.clone();
 material.customProgramCacheKey=()=>old.customProgramCacheKey()+'|range-pinebark-sandstone-1';
 material.onBeforeCompile=(s,v)=>{
  old.onBeforeCompile(s,v);
  const header='varying vec3 rangeCrownSurface;\n';
  s.vertexShader=header+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrangeCrownSurface=(modelMatrix*vec4(transformed,1.0)).xyz;');
  s.fragmentShader=header+`
   float rdcH(vec2 p){vec3 q=fract(p.xyx*vec3(.1099,.1031,.1372));q+=dot(q,q.zyx+19.41);return fract((q.x+q.z)*q.y);}
   float rdcN(vec2 p){vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rdcH(q),rdcH(q+vec2(1,0)),f.x),mix(rdcH(q+vec2(0,1)),rdcH(q+vec2(1,1)),f.x),f.y);}
  `+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {
    vec3 w=rangeCrownSurface;
    vec3 n=normalize(cross(dFdx(w),dFdy(w)));
    vec2 p=vec2(w.x+.35*w.z,.52*w.y+.40*w.z);
    float broad=rdcN(p*vec2(.165,.183)),q=rdcN(p*vec2(.47,1.31)),f=rdcN(p*vec2(5.1,7.1));
    float open=smoothstep(.29,.74,broad*.56+q*.44);
    float grade=1.-smoothstep(.4,.9,abs(n.y));
    float exposed=grade*smoothstep(.39,.68,open);
    float line=.5+.5*sin(w.y*9.4+w.x*.79+4.8*rdcN(p*.29)+1.2*q);
    float fracture=smoothstep(.64,.88,line)*smoothstep(.34,.80,q);
    vec3 earthy=mix(vec3(.091,.120,.062),vec3(.168,.182,.089),.21+.42*broad+.38*q);
    vec3 shale=mix(vec3(.163,.153,.123),vec3(.369,.343,.277),.21+.55*q+.22*fracture);
    vec3 col=mix(earthy,shale,.16+.68*exposed);
    float fade=smoothstep(.53,2.7,w.y);
    col*=.82+.27*f+.11*q;
    diffuseColor.rgb=mix(diffuseColor.rgb,col,.86*fade);
    roughnessFactor=mix(roughnessFactor,.92+.05*f,fade*.87);
   }`);
 };
 return material;
}
export function buildRangeBermCrownWoods(scene,base){
 const hill=scene.getObjectByName('Range south berm rounded planted sandstone slope'),
  donor=base.getObjectByName('south_landscape_berm_measured_78_by_12m_crown_10m');
 if(!hill?.isMesh||!donor?.isMesh||hill.geometry.attributes.position.count!==9849)throw Error('The original berm and verified decorative hill are required');
 const native=donor.geometry,geom=hill.geometry,old=hill.material,mat=paint(old);
 const root=new T.Group();root.name='South Range · ridge to field native-rooted woodland';
 const r0=new T.Raycaster(V(0,17,0),V(0,-1,0),0,17.2);
 scene.updateMatrixWorld(true);
 const find=(x,z)=>{r0.ray.origin.set(x,17,z);return r0.intersectObject(hill,false)[0]?.point.y;};
 const trees=[],batchBark=new WoodlandSurface(),batchLeaf=new WoodlandSurface(),batchShrubs=new WoodlandSurface();
 let rays=0,leafCount=0,shrubs=0;
 const locate=(x,z)=>{
  const results=[[0,0],[-.25,0],[.25,0],[0,-.22],[0,.22]].map(([dx,dz])=>find(x+dx,z+dz));
  rays+=5;
  const y=results[0];if(!results.every(Number.isFinite)||y<2.02||y>14.0||Math.max(...results)-Math.min(...results)>1.15)return null;
  return y;
 };
 function stem(x,y,z,ht,theta,tag,tones){
  const pos=V(x,y,z),side=V(Math.cos(theta),0,Math.sin(theta)),at=(a,d)=>pos.clone().add(V(0,a*ht,0)).addScaledVector(side,d*ht);
  const a=at(-.058,0),b=at(.32,.02),c=at(.64,.08),d=at(.93,.12);
  makeWoodlandBranch(batchBark,[a,b,c,d],[.24+ht*.018,.19+ht*.012,.106,.013],tag,10);
  const ran=r(tag);
  for(let i=0;i<10;i++){
   const a=(i*.618+ran()*.25)*Math.PI*2,r=V(Math.cos(a),.17+(i%3)*.092,Math.sin(a)).normalize();
   const s=at(.36+i*.048,.035+i*.009),x=s.clone().addScaledVector(r,ht*(.19+.15*ran()));
   const bend=s.clone().lerp(x,.61).add(V(.03,.17,-.09));
   makeWoodlandBranch(batchBark,[s,bend,x],[.080,.039,.010],tag+73*i,6);
   for(let j=0;j<4;j++){
    const q=x.clone().add(V((ran()-.5)*.94,ran()*.42,(ran()-.5)*.72));
    const fel=ht*(.102+.068*ran());
    plantWoodlandCrown(batchLeaf,q,V(fel*1.13,fel*.69,fel),tones,tag+91*i+j*77,52);
    leafCount+=52;
   }
   if(i<7&&ran()>.15){
    const tilt=i*.29+theta,heavy=x.clone().add(V(Math.sin(tilt)*.40,-.19-.17*ran(),Math.cos(tilt)*.56));
    const v=ht*(.15+.058*ran());
    plantWoodlandCrown(batchLeaf,heavy,V(v*1.29,v*.68,v*1.13),tones,tag+137*i+79,62);
    leafCount+=62;
   }
  }
 }
 for(const [k,[a,b,lo,hi]] of strata.entries()){
  const ran=r(393779+k*8907);let done=0;
  for(let i=0;i<75&&done<4;i++){
   const x=a+(b-a)*ran(),z=158.65+7.0*ran(),y=locate(x,z);
   if(y===null||trees.some(t=>Math.hypot(x-t.x,z-t.z)<2.28))continue;
   const ht=lo+(hi-lo)*ran();stem(x,y,z,ht,ran()*6.2831,8091+k*9144+i*166,colors[(k+i)%colors.length]);
   trees.push({x,z,y,ht});done++;
  }
  if(done!==4)throw Error('A hardwood band lost usable seats '+k);
  for(let i=0;i<43;i++){
   const x=a+(b-a)*ran(),z=157.38+8.0*ran(),y=locate(x,z);
   if(y===null||trees.some(t=>Math.hypot(x-t.x,z-t.z)<1.2)||ran()<.23)continue;
   const ratio=.42+.54*ran(),c=colors[(k+i)%colors.length];
   for(let j=0;j<4;j++){
    const q=V(x+(ran()-.5)*1.08,y+.20+ran()*.37,z+(ran()-.5)*.75);
    const s=V(ratio*.93,ratio*.51,ratio*.75);
    plantWoodlandCrown(batchShrubs,q,s,c,289177+i*213+k*667+j*77,30);
    leafCount+=30;
   }
   shrubs++;
  }
 }
 if(trees.length!==20||shrubs<55)throw Error('Range woodland needs enough rooted depth across the crest');
 const older=scene.getObjectByName('Range coppice · overlapping crowns');
 const oldTrunks=scene.getObjectByName('Range coppice · rooted trunks');
 const keep=[older,oldTrunks].filter(Boolean).map(o=>[o,o.visible]);
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
 root.add(batchBark.mesh(material,'Flared trunks and tapered hardwood limbs',true),
  batchLeaf.mesh(material,'Individual clustered leaves in five slope bands',true),
  batchShrubs.mesh(material,'Low understory at the natural exposed seams',false));
 scene.add(root);
 const toggle=on=>{
  if(hill.geometry!==geom||donor.geometry!==native)throw Error('Never alter either source berm surface');
  hill.material=on?mat:old;root.visible=!!on;for(const [o,v] of keep)o.visible=on?false:v;
 };
 toggle(true);
 return {root,toggle,receipt:{signed78MetreBerm:true,sourceGeometryUntouched:true,crownBands:strata.length,
  hardwoods:trees.length,understoryShrubs:shrubs,nativeRootRaySamples:rays,individuallyFoldedLeaves:leafCount,
  addedColliders:0,addedDraws:3}};
}
