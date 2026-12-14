import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(...p)=>new T.Vector3(...p);
const A=-157, Z=-103, H=18.8, degree=Math.PI*2;
const mat=(color,roughness,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const grain=`
float jlh(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
float jln(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(jlh(i),jlh(i+vec2(1.,0.)),a.x),mix(jlh(i+vec2(0.,1.)),jlh(i+1.),a.x),a.y);}
`;
const coating=`
 vec3 e=-vViewPosition;
 vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,e),dot(viewMatrix[1].xyz,e),dot(viewMatrix[2].xyz,e));
 vec2 d=w.xz-vec2(-157.,-103.);
 float oldMark=smoothstep(.84,1.,max(abs(d.x)/\$X,abs(d.y)/\$Z));
 float age=jln(w.xz*vec2(1.1,2.65)+w.y*.46),chips=jln(w.xz*14.);
 float dp=max(length(dFdx(d)),length(dFdy(d)));
 float narrow=1.-smoothstep(.029,.081+dp*.15,abs(fract(w.x*.55+w.z*.049)-.5));
 vec3 verdigris=mix(vec3(.145,.167,.133),vec3(.321,.278,.183),age);
 vec3 workingSteel=mix(vec3(.132,.141,.115),vec3(.309,.282,.202),age*.79);
 vec3 finish=mix(workingSteel,verdigris,.45)*(.87+.22*chips*(1.-smoothstep(.038,.168,dp))-.27*narrow);
 diffuseColor.rgb=mix(finish,diffuseColor.rgb,oldMark*.93);
 roughnessFactor=mix(.73+.11*age,roughnessFactor,oldMark);
`;
function compose(old,sx,sz){
 const m=old.clone();m.name=old.name+' · Junction lift slab';
 m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/junction-lift-cap-slab-r2/'+sx;
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  const k='#include <normal_fragment_begin>';
  const fx=coating.replace('$X',String(sx)).replace('$Z',String(sz));
  if(!s.fragmentShader.includes(k))throw Error('Lift material PBR stage absent');
  s.fragmentShader=grain+s.fragmentShader.replace(k,'{'+fx+'}\n'+k);
 };return m;
}
function batchStaticParts(root){
 const groups=new Map();
 for(const o of [...root.children]){
  if(!o.isMesh||o.isInstancedMesh)continue;
  const key=o.material.uuid; o.updateMatrix();
  if(!groups.has(key))groups.set(key,{material:o.material,geometry:[]});
  groups.get(key).geometry.push(o.geometry.clone().applyMatrix4(o.matrix));root.remove(o);
 }
 for(const {material,geometry} of groups.values()){
  const joined=mergeGeometries(geometry,false);
  if(!joined)throw Error('Cannot batch static Junction parts');
  for(const g of geometry)g.dispose();
  joined.computeBoundingSphere();
  const m=new T.Mesh(joined,material);m.receiveShadow=true;root.add(m);
 }
 return root.children.length;
}
export function buildJunctionLiftHeadhouse(scene,base){
 base.updateMatrixWorld(true);
 const head=base.getObjectByName('MOVERS_|_Station5_lift_head_beam'),floor=base.getObjectByName('MOVERS_|_Station5_lift_cage_floor_STATIC_at6m');
 if(!head?.isMesh||!floor?.isMesh)throw Error('Native Station 5 slabs absent');
 const cg=new T.Box3().setFromObject(floor,true),hg=new T.Box3().setFromObject(head,true);
 if(Math.abs(cg.max.y-6)>.004||Math.abs(hg.max.y-H)>.004||Math.abs(hg.min.x+160)>.006)throw Error('Native lift envelope no longer matches');
 const original=[head,floor].map((o,i)=>[o,o.material,o.geometry,compose(o.material,i===0?3.01:2.76,i===0?4.01:3.11)]);
 const out=new T.Group();out.name='Movers lift upper bearing house and exterior cable guides';
 const rib=mat('#495644',.84,.28),turned=mat('#867148',.71,.48),shaft=mat('#5c5947',.79,.35),
 film=mat('#77765d',.84,.32),cab=mat('#425953',.77,.37),line=mat('#38372c',.87,.10),tile=mat('#485848',.85,.31);
 const shared=new T.BoxGeometry(1,1,1),up=V(0,1,0);
 let wheelCount=0,bolts=0,roofPanels=0,cables=0;
 function box(p,s,m){const o=new T.Mesh(shared,m);o.position.set(...p);o.scale.set(...s);o.receiveShadow=true;out.add(o);return o;}
 const rod=(a,b,r,m,n=9)=>{
  const d=b.clone().sub(a),g=new T.CylinderGeometry(r,r,d.length(),n),o=new T.Mesh(g,m);
  o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(up,d.normalize());o.receiveShadow=true;out.add(o);return o;
 };
 // The entire headhouse sits above the top of an existing solid, not
 // over the landable station-six deck to its west.
 for(const x of [A-2.51,A+2.51])for(const z of [Z-3.31,Z+3.31]){
  box([x,H+.095,z],[.55,.19,.55],turned);box([x,H+.94,z],[.26,1.53,.26],rib);
  for(const dx of [-.16,.16])for(const dz of [-.16,.16]){box([x+dx,H+.202,z+dz],[.063,.06,.063],shaft);bolts++;}
 }
 for(const x of [A-2.52,A+2.52]){
  box([x,H+1.66,Z],[.23,.27,7.02],rib);
  for(const z of [Z-3.23,Z+3.23])rod(V(x,H+.62,z),V(x,H+1.59,Z+(z-Z)*.73),.051,turned,7);
 }
 for(const z of [Z-2.05,Z+2.05]){
  const center=V(A,H+.84,z);
  rod(V(A-2.57,H+.84,z),V(A+2.57,H+.84,z),.084,shaft);
  for(const x of [A-1.44,A+1.44]){
   for(const d of [-.18,.18]){
    const o=new T.Mesh(new T.TorusGeometry(.588,.073,8,25),turned);
    o.position.set(x+d,center.y,z);o.rotation.y=Math.PI/2;out.add(o);
   }
   rod(V(x-.24,center.y,z),V(x+.24,center.y,z),.222,shaft,14);
   for(let i=0;i<7;i++){
    const a=i*degree/7;
    rod(V(x,center.y,z),V(x,center.y+.554*Math.cos(a),z+.554*Math.sin(a)),.038,rib,6);
   }
   wheelCount++;
  }
 }
 // Raised seam sheets slope away from the center; drip rails protect the equipment.
 for(const side of [-1,1]){
  const theta=side*.190;
  for(let i=0;i<12;i++){
   const z=Z-3.62+(i+.5)*7.24/12;
   const o=box([A+side*1.58,H+2.086,z],[3.29,.095,.62],i%3===0?cab:tile);
   o.rotation.z=-theta;roofPanels++;
   const seam=box([A+side*1.58,H+2.142,z-.294],[3.29,.041,.043],film);seam.rotation.z=-theta;
  }
  rod(V(A+side*3.17,H+1.785,Z-3.69),V(A+side*3.17,H+1.785,Z+3.69),.087,rib,9);
 }
 box([A,H+2.392,Z],[.19,.14,7.47],film);
 for(const x of [A-2.60,A+2.60])for(const z of [-106.66,-99.34]){
  const r=.032;
  if(z>=cg.min.z-.32&&z<=cg.max.z+.32)throw Error('Lift cable would cross the original cage envelope');
  rod(V(x,H-.02,z),V(x,.51,z),r,line,7);
  for(const y of [1.08,5.08,9.08,13.08,17.65])box([x,y,z],[.16,.14,.11],film);
  cables++;
 }
 const originalPieces=out.children.length,drawBatches=batchStaticParts(out);
 scene.add(out);
 const toggle=on=>{out.visible=!!on;for(const [o,m,g,newM] of original){
  if(o.geometry!==g)throw Error('An original lift envelope was modified');o.material=on?newM:m;
 }};
 toggle(true);
 return {root:out,toggle,receipt:{sceneryOnly:true,nativeLiftUnchanged:true,existingCuesUnchanged:true,cageHeight:+cg.max.y.toFixed(2),oldHeadHeight:+hg.max.y.toFixed(2),overheadPulleys:wheelCount,visibleGuideCables:cables,roofPanels,bolts,geometriesVisible:originalPieces,drawBatches}};
}
