import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';

const C=x=>new T.Color(x);
const V=(...a)=>new T.Vector3(...a);
const {lerp:L,smoothstep:S}=T.MathUtils;
const hash=(i,j=0)=>{const m=Math.sin(i*57.81+j*39.47+3.91)*42321.299;return m-Math.floor(m);};
const SOURCE='launch_wall_east_45m_1',face=-207,z0=120,z1=165,baseY=0,topY=4.5;
const ROOT='Eastern launch wall · inset sandstone courses';

export function rebuildParkLaunchWallFacing({scene,base}){
 const donor=base.getObjectByName(SOURCE);
 if(!donor?.isMesh||Array.isArray(donor.material))throw Error('Missing native East launch wall mesh');
 donor.updateWorldMatrix(true,false);
 const b=new T.Box3().setFromObject(donor,true);
 const ought=[-214.5,0,120,-207,4.5,165];
 for(const [i,v] of [...b.min.toArray(),...b.max.toArray()].entries())if(Math.abs(v-ought[i])>.015)throw Error('Native launch wall bounds have moved');
 const old=donor.material,geometry=donor.geometry,patched=old.clone(),d=drafter(),root=new T.Group();
 patched.customProgramCacheKey=()=>old.customProgramCacheKey()+'/east-launch-facing-mask-v1';
 patched.onBeforeCompile=(s,renderer)=>{
  old.onBeforeCompile(s,renderer);
  s.vertexShader='varying vec3 launchFacePoint;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n launchFacePoint=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 launchFacePoint;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
  if(launchFacePoint.x>-207.018&&launchFacePoint.y>.033&&launchFacePoint.y<4.47&&launchFacePoint.z>120.045&&launchFacePoint.z<164.955)discard;`);
 };
 const strata=C('#9c8d71'),sand=C('#b9a986'),brown=C('#716a58'),bronze=C('#7d846d');
 let blocks=0,facets=0;
 const within=(x,y,z)=> x<=face+.0005&&x>=b.min.x&&y>=baseY-.0005&&y<=topY+.0005&&z>=z0&&z<=z1;
 const rhythm=z=>Math.abs(Math.sin((z-z0-1.15)*Math.PI/6.3));
 const shell=(z,y)=>face-.087-.24*S(rhythm(z),.23,.82)-.065*Math.sin(z*.52+y*1.9)**2;
 function bevel(za,zb,y0,y1,zi,course){
  const sep=.029+.028*hash(course,zi);
  const zA=za+sep,zB=zb-sep,yA=y0+.020,yB=y1-.017;
  const center=(zA+zB)/2,f=shell(center,(yA+yB)/2),bz=.075+.019*hash(zi,course);
  const depth=.73+.27*hash(course*82,zi);
  const arr=[f,yA+.067,zA+bz,f,yA+.067,zB-bz,f,yB-.054,zB-bz,f,yB-.054,zA+bz];
  for(const a of [[f-.072,yA,zA],[f-.072,yA,zB],[f-.072,yB,zB],[f-.072,yB,zA]])arr.push(...a);
  for(const a of [[f-depth,yA,zA],[f-depth,yA,zB],[f-depth,yB,zB],[f-depth,yB,zA]])arr.push(...a);
  const ids=[0,1,2,0,2,3,4,5,1,4,1,0,1,5,6,1,6,2,3,2,6,3,6,7,4,0,3,4,3,7,4,8,9,4,9,5,5,9,10,5,10,6,7,6,10,7,10,11,4,7,11,4,11,8];
  for(let i=0;i<arr.length;i+=3)if(!within(...arr.slice(i,i+3)))throw Error('Facing vertex exceeds native wall envelope');
  for(let j=0;j<ids.length;j+=3)[ids[j],ids[j+1]]=[ids[j+1],ids[j]];
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(arr,3)).setIndex(ids);geo.computeVertexNormals();
  const tone=strata.clone().lerp(sand,.21+.59*hash(zi+course,91)).lerp(brown,(course<2?.28:.13)+.22*hash(zi,19));
  d.add('limestone',geo,tone,null,.035,zi*511+course);
  blocks++;facets+=ids.length/3;
 }
 const bands=[.05,.36,.72,1.13,1.57,2.04,2.54,3.06,3.48,3.85,4.15,4.43];
 for(let course=1;course<bands.length;course++){
  let z=z0+.058,zi=0;
  while(z<z1-.16){
   const size=.88+.94*hash(zi+17,course)+.19*Math.sin(zi*3+course);
   const end=Math.min(z1-.058,z+(zi===0&&course%2===0?size*.56:size));
   if(end-z>.12)bevel(z,end,bands[course-1],bands[course],zi,course);
   z=end;zi++;
  }
 }
 // Coloured joints and small flush alloy markers, deliberately recessed.
 d.box('limestone',.17,4.39,44.9,face-.963,2.24,(z0+z1)/2,brown);
 for(let i=0;i<7;i++){
  const z=z0+2.5+i*6.33;
  d.box('limestone',.235,.132,2.48,face-.252,3.884,z,brown);
  d.box('iron',.086,.067,1.34,face-.115,3.893,z,bronze);
 }
 root.name=ROOT;d.attach(root);scene.add(root);
 const toggle=visible=>{root.visible=!!visible;donor.material=visible?patched:old;};
 toggle(true);
 if(donor.geometry!==geometry)throw Error('Facing must not modify source collision geometry');
 return {toggle,receipt:{source:SOURCE,sourceBounds:[b.min.toArray(),b.max.toArray()],length:45,courses:bands.length-1,blocks,facets,sceneryOnly:true}};
}
