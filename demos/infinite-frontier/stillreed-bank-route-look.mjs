import * as T from 'three';
import {packCliffMask} from './russet-cliff-path-look.mjs';
import {cliffPathSeat} from './russet-cliff-path.mjs';
import {groundAtWalk,hash} from './world.mjs';
export function makeStillreedBankRoute(route){
 const root=new T.Group(),raster=packCliffMask(route);raster.tint=[.229,.267,.154];
 const post=new T.CylinderGeometry(.078,.115,2.09,8),shingle=new T.BoxGeometry(.317,.49,.061),
 frame=new T.MeshStandardMaterial({color:'#695641',roughness:.86}),pigment=new T.MeshStandardMaterial({color:'#9ea68a',roughness:.87});
 const count=Math.floor(route.length/35),P=new T.InstancedMesh(post,frame,count),C=new T.InstancedMesh(shingle,pigment,count),w=new T.Object3D();
 for(let i=0;i<count;i++){
  const p=cliffPathSeat(route,22+i*35),s=(i%2?1:-1)*3.49,x=p.x+s*Math.cos(p.yaw),z=p.z-s*Math.sin(p.yaw),y=groundAtWalk(x,z);
  w.position.set(x,y+.94,z);w.rotation.set(.11*Math.sin(i*.87),p.yaw,.08*Math.sin(i*1.93));w.updateMatrix();P.setMatrixAt(i,w.matrix);
  w.position.y=y+1.69;w.rotation.y=p.yaw+(hash(i,6,76100)-.5)*.24;w.updateMatrix();C.setMatrixAt(i,w.matrix);
 }
 P.computeBoundingSphere();C.computeBoundingSphere();P.castShadow=C.castShadow=true;root.add(P,C);root.name='Staked foot track from Stillreed market to the west landing';
 return {root,route,raster,receipt:{length:route.length,descent:route.descent,peakGrade:route.grade,wayposts:count},
  dispose(){P.dispose();C.dispose();post.dispose();shingle.dispose();frame.dispose();pigment.dispose();raster.tex.dispose();}};
}
