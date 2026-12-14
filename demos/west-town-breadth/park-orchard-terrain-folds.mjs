import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z), C=v=>new T.Color(v);
const tau=Math.PI*2,L=T.MathUtils.lerp;
function rand(i,j){const q=Math.sin(i*31.809+j*79.077+12.77)*43837.;return q-Math.floor(q);}
const slates=['#77684f','#88806d','#9a8a6e','#776f60'].map(C);
const soils=['#665639','#7b6243','#7f6c4f','#62513b'].map(C);
const leaves=['#4a5936','#626b38','#818858','#38553d','#71764d'].map(C);

// This is a low, broken orchard terrace, not a replacement path. Every fold
// fits the existing grade on both of its sides and avoids standing objects.
export function fitOrchardTerrainFolds(scene,floorY,walk){
 const route=walk?.frame;
 if(typeof route!=='function'||typeof floorY!=='function')throw Error('The signed orchard path is required');
 const source=Array.from({length:157},(_,i)=>V(...route(i/156).eye));
 const clearance=1.74,groundTolerance=.52;
 const solids=[],ray=new T.Raycaster(V(0,0,0),V(0,-1,0),0,2.4);
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.material?.transparent||!o.geometry)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.max.x < -150||b.min.x > -91||b.max.z<72||b.min.z>105||b.max.y<.35||b.min.y>1.75)return;
  if(/ground|floor|paving|road|water/i.test(o.name)&&b.max.y<.54)return;
  solids.push([o,b]);
 });
 const root=new T.Group();root.name='Park orchard · broken terrace folds and low spring meadows';
 const draft=drafter(),rows=[];let seats=0,floorChecks=0,rocks=0,foliage=0;
 const away=(x,z)=>Math.min(...source.map(p=>Math.hypot(p.x-x,p.z-z)));
 function checked(x,z){
  const g=floorY(x,z);floorChecks++;
  if(!Number.isFinite(g)||g<-.45||g>.92||away(x,z)<clearance)return null;
  ray.ray.origin.set(x,g+2.35,z);
  const choices=solids.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([o])=>o);
  if(choices.length&&ray.intersectObjects(choices,false).some(r=>r.point.y>=g+.26&&r.point.y<=g+1.75))return null;
  return g;
 }
 function loc(t,off){
  const p=V(...route(t).eye),a=V(...route(Math.max(t-.004,0)).eye),b=V(...route(Math.min(t+.004,1)).eye);
  const v=b.sub(a);v.y=0;v.normalize();
  return p.addScaledVector(V(-v.z,0,v.x),off);
 }
 const blocks=[[.103,.210,-1],[.218,.353,1],[.318,.415,-1],[.415,.504,1],[.468,.548,-1]];
 for(const [k,[start,end,side]] of blocks.entries()){
  let stations=[];
  for(let i=0;i<20;i++){
   const t=L(start,end,i/19),near=loc(t,side*(2.31+.14*Math.sin(i*.35+k))),far=loc(t,side*(3.4+.16*Math.sin(i*.51+k)));
   const a=checked(near.x,near.z),b=checked(far.x,far.z);
   if(a===null||b===null||Math.abs(a-b)>groundTolerance){stations.push(null);continue;}
   near.y=a;far.y=b;stations.push([near,far]);seats++;
  }
  const before=rocks;
  for(let i=1;i<stations.length;i++){
   if(!stations[i-1]||!stations[i])continue;
   const [a,b]=stations[i-1],[q,qb]=stations[i],s=rand(k,i);
   const v=q.clone().sub(a),length=v.length();
   if(length<.09||length>.66)continue;
   const taper=Math.min(1,i*.38,(stations.length-i)*.37);
   const h=(.19+.24*s)*(.40+.60*taper),y=(a.y+q.y)/2;
   const at=a.clone().lerp(q,.50);
   const g=new T.DodecahedronGeometry(1,0).scale(length*.68,h*.76,.27+.13*s)
    .rotateY(Math.atan2(-v.z,v.x)+.26*(s-.5)).translate(at.x,y+h*.35,at.z);
   draft.add('limestone',g,slates[(i+2*k)%4].clone().multiplyScalar(.82+.28*s),null,.046,k*187+i);
   const a2=a.clone().add(V(0,h*.48,0)),q2=q.clone().add(V(0,h*.51,0));
   const p=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([...a2.toArray(),...b.toArray(),...qb.toArray(),...q2.toArray()],3)).setIndex(side>0?[0,2,1,0,3,2]:[0,1,2,0,2,3]);
   p.computeVertexNormals();draft.add('bed',p,soils[(i+k)%4],null,.046,k*233+i);
   rocks++;
   for(let j=0;j<5;j++){
    const at=a.clone().lerp(q,.14+.73*rand(k*57+i,j)).lerp(b,.43+.49*rand(i+j,k));at.y+=.115;
    const angle=tau*rand(j+i*6,k*3),w=.022+.033*rand(i,k+j),h=.18+.22*rand(i*3+j,k+7),dir=V(Math.cos(angle),0,Math.sin(angle)),side=V(-dir.z,0,dir.x);
    const points=[at.clone(),at.clone().addScaledVector(side,w).add(V(0,h*.43,0)),at.clone().addScaledVector(dir,h*.58).add(V(0,h*.83,0)),
     at.clone().addScaledVector(side,-w).add(V(0,h*.44,0)),at.clone().addScaledVector(dir,h*.13).add(V(0,h*.39,0))];
    const blade=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points.concat(points.map(x=>x.clone().add(V(0,-.002,0)))).flatMap(x=>x.toArray()),3))
     .setIndex([0,1,4,1,2,4,2,3,4,3,0,4,5,9,6,6,9,7,7,9,8,8,9,5]);
    blade.computeVertexNormals();draft.add('bed',blade,leaves[(i+j+k)%5],null,.027,k*600+i*10+j);foliage++;
   }
  }
  rows.push({fraction:[start,end],side,stones:rocks-before});
 }
 if(rocks<20||rows.filter(r=>r.stones>=5).length<3)throw Error('Too few safe terrace stations near Park orchard');
 draft.attach(root);
 let edge=Infinity;
 for(const o of root.children)if(o.isMesh){
  const p=o.geometry.attributes.position;
  for(let i=0;i<p.count;i++)edge=Math.min(edge,away(p.getX(i),p.getZ(i)));
 }
 if(edge<1.09)throw Error('Orchard terrace edge obstructs signed walkway '+edge);
 scene.add(root);
 return {root,toggle:on=>{root.visible=!!on;},receipt:{rows,stones:rocks,seats,floorChecks,minSeatSetback:clearance,geometryEdgeSetback:+edge.toFixed(3),foliage,
  originalFloorUntouched:true,addedColliders:0,originalWalkMeters:walk.receipt.meters}};
}
