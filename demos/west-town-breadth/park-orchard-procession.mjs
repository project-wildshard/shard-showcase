import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const {lerp:L,smoothstep:S}=T.MathUtils;
const R=(a,b)=>{const x=Math.sin(a*91.17+b*147.43+22.55)*47852.46;return x-Math.floor(x);};
const palette=['#a29478','#a89a80','#96896f','#b0a086'].map(C);
const green=['#627958','#738663','#797c50','#84926e','#8d9163'].map(C);
const routes=[
 [[-106.2,94.2],[-112.4,91.9],[-119.2,85.4],[-124.9,83.8],[-128.7,85.3],[-128.6,86.4]],
 [[-105.8,91.7],[-111.5,90.0],[-117.4,85.3],[-123.05,83.7],[-128.4,84.5],[-128.6,86.4]],
 [[-108.2,95.1],[-113.7,94.1],[-119.3,89.2],[-124.7,85.9],[-128.6,84.7],[-128.6,86.4]],
 [[-108.4,79.7],[-115.2,81.9],[-120.6,83.06],[-125.3,83.1],[-128.2,84.55],[-128.6,86.4]]
];
function surface(a,i){
 const meshes=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(a,3)).setIndex(i);
 meshes.computeVertexNormals();return meshes;
}
export function buildParkOrchardProcession(scene,base,floorY){
 const stem=base.getObjectByName('WIP_precinct_ground'),house=scene.getObjectByName('Park orchard · vaulted propagation house');
 if(!house?.isGroup||!stem?.isMesh)throw Error('Missing Park conservatory or original precinct floor');
 const terrain=stem.geometry,panes=new T.Box3(),protectedMeshes=[];
 scene.updateMatrixWorld(true);
 for(const glass of house.children)if(glass.isMesh&&glass.material?.isMeshPhysicalMaterial)panes.union(new T.Box3().setFromObject(glass,true));
 const houseX=(panes.min.x+panes.max.x)/2;
 if(Math.abs(houseX+128.6)>.013||Math.abs(panes.min.z-94.2)>.013)throw Error('This designed walk uses the signed Park conservatory site');
 scene.traverseVisible(o=>{
  if(!o.isMesh||!o.geometry||o===stem)return;
  if(!/house|pillar|post|trunk|column|bench|wall|wallhead|stair|loggia|plinth|door|basin|fence|copper|shed|support|tower|scarp|range|native|zipline|landing|beam/i.test(o.name+' '+o.parent?.name))return;
  const b=new T.Box3().setFromObject(o,true),d=b.getSize(V(0,0,0));
  if(b.max.x>-132&&b.min.x<-102&&b.max.z>77&&b.min.z<97&&b.max.y>.14&&b.min.y<2.35&&d.z<23&&d.x<22)
   protectedMeshes.push({o,b});
 });
 const ray=new T.Raycaster(),down=V(0,-1,0),cache=new Map();
 function get(x,z,threshold=.14){
  const q=x.toFixed(4)+','+z.toFixed(4)+','+threshold;
  if(cache.has(q))return cache.get(q);
  const y=floorY(x,z);
  if(!Number.isFinite(y)||y<-.18||y>.37){cache.set(q,null);return null;}
  const blocks=protectedMeshes.filter(({b})=>x>=b.min.x-.025&&x<=b.max.x+.025&&z>=b.min.z-.025&&z<=b.max.z+.025).map(({o})=>o);
  ray.set(V(x,2.7,z),down);ray.far=2.90;
  const hit=ray.intersectObjects(blocks,false).some(t=>t.point.y>y+threshold);
  cache.set(q,hit?null:y);return hit?null:y;
 }
 let curve=null,routeIndex=-1,checked=0,risers=0;
 for(const [i,p] of routes.entries()){
  const line=new T.CatmullRomCurve3(p.map(([x,z])=>V(x,0,z)),false,'centripetal',.35);
  let got=0,max=0,prior=null;
  for(let j=0;j<=62;j++){
   const t=j/62,c=line.getPointAt(t),a=line.getTangentAt(t);
   for(const d of [-.80,-.48,0,.48,.80]){
    const z=c.z+a.x*d,x=c.x-a.z*d;
    const y=get(x,z);
    if(y===null)continue;
    got++;if(d===0&&prior!==null)max=Math.max(max,Math.abs(y-prior));
    if(d===0)prior=y;
   }
  }
  if(got===315&&max<.087){curve=line;routeIndex=i;checked=got;risers=max;break;}
 }
 if(!curve)throw Error('No continuous original footings could be established on the Park orchard approach');
 const d=drafter(),root=new T.Group(),length=curve.getLength();
 root.name='Park conservatory · orchard walk and planted shoulders';
 function seat(t,drift,pad=.038){
  const p=curve.getPointAt(t),a=curve.getTangentAt(t);
  const x=p.x-a.z*drift,z=p.z+a.x*drift,y=get(x,z);
  return y===null?null:[x,y+pad,z];
 }
 let stones=0,plants=0;
 const cols=7,count=Math.ceil(length/.46);
 for(let k=0;k<count;k++){
  const s0=k/count,s1=(k+1)/count,s=(s0+s1)*.5;
  const span=1.12+.15*Math.sin(s*5.21)+.10*Math.cos(s*12.84);
  for(let i=0;i<cols;i++){
   const u=L(-span,span,i/cols),v=L(-span,span,(i+1)/cols),g=.019+R(k,i)*.015;
   const x=s0+g/length,y=s1-g/length;
   const contours=[[x,u+g],[x,v-g],[y,v-g],[y,u+g]].map(([t,d])=>seat(t,d,.023+.016*Math.sin(s*Math.PI)));
   if(contours.some(p=>!p)){
    if(Math.abs((i+0.5)/cols-.5)<.22)throw Error('The paved working route lost seat support');
    continue;
   }
   const tint=palette[Math.floor(R(k,i)*4)].clone().multiplyScalar(.84+.21*R(k,i+47));
   const vtx=contours.flat();
   // The winding normal follows the curve's original direction.
   d.add('limestone',surface(vtx,[0,1,2,0,2,3]),tint,null,.024);stones++;
  }
 }
 for(const side of [-1,1])for(let n=0;n<22;n++){
  const k=n+side*71,t=.07+n/25,p=seat(t,side*(1.64+.22*Math.sin(t*8+side)),0);
  if(!p||R(n,side)<.20)continue;
  const [x,y,z]=p;
  for(let j=0;j<7;j++){
   const k2=k*63+j,angle=j*2.39996+R(k,j),step=.16+.27*R(k2,18),u=x+Math.sin(angle)*step,v=z+Math.cos(angle)*step,y0=get(u,v,.12);
   if(y0===null||Math.abs(y0-y)>.13)continue;
   const rows=[],ix=[],h=.13+.27*R(k2,7);
   for(let n=0;n<5;n++){
    const a=n*2.39996+angle,p=rows.length/3,len=h*(.32+.53*R(k2,n)),dx=Math.cos(a)*len,dz=Math.sin(a)*len;
    rows.push(u,y0-.012,v,u+dx*.38-Math.sin(a)*.034,y0+len*.63,v+dz*.48+Math.cos(a)*.033,
      u+dx*.38+Math.sin(a)*.034,y0+len*.65,v+dz*.52-Math.cos(a)*.034,u+dx*.84,y0+len*.90,v+dz);
    ix.push(p,p+1,p+2,p+1,p+3,p+2);plants++;
   }
   const tint=green[Math.floor(R(k2,11)*5)].clone().multiplyScalar(.81+.27*R(k2,9));
   d.add('bed',surface(rows,ix),tint,null,.053);
  }
 }
 if(terrain!==stem.geometry||stones<240||plants<700)throw Error('Authored Park avenue or plant shoulders are incomplete '+[stones,plants]);
 const stats=d.attach(root);const leaves=root.getObjectByName('Rebuilt block bed');
 if(leaves)leaves.material.side=T.DoubleSide;
 scene.add(root);
 const nodes=curve.getSpacedPoints(Math.ceil(length*3)),start=nodes[4],aim=nodes[8];
 function pathDistance(x,z){
  let m=Infinity;
  for(let j=1;j<nodes.length;j++){
   const a=nodes[j-1],b=nodes[j],dx=b.x-a.x,dz=b.z-a.z;
   const u=Math.min(1,Math.max(0,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz)));
   m=Math.min(m,Math.hypot(x-a.x-u*dx,z-a.z-u*dz));
  }
  return m;
 }
 function walkingSurface(x,z){
  // The original signed native flooring sets walking height; these new
  // pavers are low visual material only.
  return pathDistance(x,z)<=.80?get(x,z):null;
 }
 function clearTufts(){
  const plant=scene.getObjectByName('Park meadow verge staggered grass blades');
  if(!plant?.isMesh)return null;
  const old=plant.geometry,p=old.attributes.position;
  if(old.index||p.count%45||!old.attributes.normal||!old.attributes.color)
   throw Error('Park meadow tuft source no longer uses five nine-vertex blades');
  const keep=[],take=[];
  plant.updateWorldMatrix(true,false);
  for(let i=0;i<p.count;i+=45){
   const v=V(0,0,0);
   for(let j=0;j<5;j++){
    const a=V(p.getX(i+j*9),p.getY(i+j*9),p.getZ(i+j*9));
    const b=V(p.getX(i+j*9+1),p.getY(i+j*9+1),p.getZ(i+j*9+1));
    v.add(a).add(b);
   }
   v.multiplyScalar(.1).applyMatrix4(plant.matrixWorld);
   (v.x>=-130.3&&v.x<=-104.8&&v.z>=78.0&&v.z<=96.7&&pathDistance(v.x,v.z)<=1.17?take:keep).push(i);
  }
  if(!take.length)return null;
  if(take.length>130)throw Error('Unscoped grass removal on the Park approach '+take.length);
  const alt=new T.BufferGeometry();
  for(const [k,a] of Object.entries(old.attributes)){
   const rd=a.itemSize,data=new a.array.constructor(keep.length*45*rd);
   for(const [i,v] of keep.entries())data.set(a.array.subarray(v*rd,(v+45)*rd),i*45*rd);
   alt.setAttribute(k,new T.BufferAttribute(data,rd,a.normalized));
  }
  alt.computeBoundingBox();alt.computeBoundingSphere();
  return {plant,old,alt,cleared:take.length,preserved:keep.length};
 }
 const decorative=clearTufts();
 const experience={
  origin:{x:start.x,z:start.z,yaw:Math.atan2(aim.x-start.x,aim.z-start.z),pitch:0},
  surface:walkingSurface,label:'Walk to the conservatory',controlsLabel:'Park orchard walk controls',
  progress(p){return p.x>-115?'Park Gate road. Follow the stone path into the orchard.':p.x>-123?'Orchard bend. Follow the planted edge toward the glasshouse.':'Conservatory forecourt. The staged walk ends at the working yard.';}
 };
 const toggle=on=>{root.visible=!!on;
  if(decorative){const {plant,old,alt}=decorative;plant.geometry=on?alt:old;}
 };toggle(true);
 return {toggle,experience,originalCurve:curve,receipt:{sceneryOnly:true,unchangedOriginalGround:true,closestOriginalHouse:[-128.6,94.2],chosenApproach:routeIndex,
  supportedWalkingWidth:1.6,nativeSamples:checked,maxOriginalRise:Math.round(risers*1000)/1000,
  lengthMeters:+length.toFixed(2),pavers:stones,blades:plants,clearedPlantedTufts:decorative?.cleared??0,retainedOriginalPlantedTufts:decorative?.preserved??null,drawBatches:Object.keys(stats).length,addedColliders:0}};
}
