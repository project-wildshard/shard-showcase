import * as T from 'three';
import {buildFrontierUngulate} from './brasswater-oryx.mjs';
import {makeFrontierSurveyor} from './frontier-surveyor.mjs';
import {packAnimalAt,nearPack} from './frontier-pack-route.mjs';
const cloth=new T.MeshStandardMaterial({color:'#9d443b',roughness:.94,side:T.DoubleSide});
const hem=new T.MeshStandardMaterial({color:'#ceb271',roughness:.97,side:T.DoubleSide});
const rope=new T.MeshStandardMaterial({color:'#817257',roughness:.82});
const canvas=new T.MeshStandardMaterial({color:'#a08b6d',roughness:.88});
const wood=new T.MeshStandardMaterial({color:'#75573e',roughness:.93});
const jar=new T.MeshStandardMaterial({color:'#5b8c79',roughness:.55});
const d=()=>{
 const all=[];
 function mesh(g,m,offset,rotation=null){const q=new T.Mesh(g,m);q.castShadow=q.receiveShadow=true;q.position.set(...offset);if(rotation)q.rotation.set(...rotation);all.push(g);return q;}
 function tack(j,bone){
  // Each hem and cargo item is attached to the skinned animal’s spine,
  // not independently translated on the ground.
  const root=new T.Group();root.name='Rolled cloth, strapped cargo and amber fittings';bone.add(root);
  const cells=Array.from({length:17},(_,i)=>i/16),coords=[],F=[];
  for(let v=0;v<=14;v++)for(let i=0;i<17;i++){
   const u=cells[i]*2-1,z=-.46+v/14*.87,x=.56*u,y=1.532+.213*(1-u*u)+.028*Math.sin(z*31)*u*u;
   coords.push(x,y,z);
   if(v&&i){const a=v*17+i,b=a-17;F.push(b-1,a-1,b,b,a-1,a);}
  }
  const base=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(coords,3)).setIndex(F);
  base.computeVertexNormals();root.add(mesh(base,j===1?hem:cloth,[0,0,0]));
  for(const s of [-1,1]){
   const r=.41+s*.012,Z=j===1?.27:0;
   root.add(mesh(new T.CylinderGeometry(.039,.041,.99,8),rope,[s*.405,1.57,Z],[Math.PI/2,0,0]));
   root.add(mesh(new T.CylinderGeometry(.17,.19,.53,13),canvas,[s*.483,1.48,-.21],[0,0,s*.28]));
   for(const yy of [1.35,1.58])root.add(mesh(new T.TorusGeometry(.17,.019,6,16),rope,[s*.483,yy,-.21],[Math.PI/2,0,-s*.2]));
   if(j===1)root.add(mesh(new T.CylinderGeometry(.067,.142,.32,13),jar,[s*.50,1.40,.29],[0,0,s*.23]));
   else{
    root.add(mesh(new T.BoxGeometry(.34,.31,.40,2,2,1),wood,[s*.45,1.40,.23],[0,s*.10,-s*.18]));
    for(const z of [.078,.37])root.add(mesh(new T.BoxGeometry(.356,.329,.026),rope,[s*.45,1.40,z],[0,s*.10,-s*.18]));
   }
  }
  root.add(mesh(new T.CylinderGeometry(.104,.12,.68,12),j===2?cloth:canvas,[0,1.80,-.23],[0,0,Math.PI/2]));
  return root;
 }
 return {tack,dispose(){all.forEach(g=>g.dispose());}};
};
export function makePackTrain(site,road){
 const root=new T.Group();root.name=site.name+' · moving pack train';const kit=d(),actors=[],packs=[];
 for(let j=0;j<3;j++){
  const a=buildFrontierUngulate(j===1?2:0,1.18+j*.04);
  a.mesh.name='Rigged freight oryx';kit.tack(j,a.bones[1]);root.add(a.mesh);packs.push(a);
 }
 const guide=makeFrontierSurveyor();root.add(guide.root);
 let age=0;
 function frame(t,dt){
  age+=dt;
  for(let i=0;i<packs.length;i++){actors[i]=packAnimalAt(road,site,i+1,age);packs[i].pose(actors[i],t);}
  const p=packAnimalAt(road,site,-1,age);
  guide.tick({...p,yaw:p.heading,vy:0},t,dt,p.pace,false);
  actors[3]=p;
 }
 frame(0,0);
 return {root,frame,clear:(s,x,z)=>!nearPack(actors,s,x,z),
  status:()=>({site:site.id,actors:actors.length,skinnedAnimals:packs.length,bonesPerAnimal:packs[0].bones.length,leader:{...actors[3]},first:{...actors[0]},
   attachedLoads:packs.reduce((n,a)=>n+a.bones[1].children.filter(q=>q.isGroup).length,0)}),
  dispose(){kit.dispose();for(const p of packs)p.mesh.skeleton.dispose();guide.root.skeleton.dispose();}
 };
}
