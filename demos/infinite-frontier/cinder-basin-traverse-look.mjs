import * as T from 'three';
import {packCliffMask} from './russet-cliff-path-look.mjs';
import {cliffPathSeat} from './russet-cliff-path.mjs';
import {groundAtWalk,hash} from './world.mjs';
export function buildCinderTrail(trail){
 const root=new T.Group(),geom=new T.CylinderGeometry(.12,.25,1.47,6),ring=new T.TorusGeometry(.163,.041,7,14),
 block=new T.MeshStandardMaterial({color:'#454749',roughness:.89}),
 trim=new T.MeshStandardMaterial({color:'#af8b5f',metalness:.30,roughness:.68});
 const N=Math.floor(trail.length/41),p=new T.InstancedMesh(geom,block,N),r=new T.InstancedMesh(ring,trim,N),o=new T.Object3D();
 const mask=packCliffMask(trail);root.name='Cinder fault survey path and copper markers';
 for(let i=0;i<N;i++){
  const v=cliffPathSeat(trail,28+i*41),side=i%2?-3.59:3.59,x=v.x+side*Math.cos(v.yaw),z=v.z-side*Math.sin(v.yaw),y=groundAtWalk(x,z);
  const tilt=.14*(hash(i,9,375812)-.5);
  o.position.set(x,y+.55,z);o.rotation.set(tilt,v.yaw,.1*Math.sin(i*6.43));o.updateMatrix();p.setMatrixAt(i,o.matrix);
  o.position.set(x,y+1.08,z);o.rotation.set(Math.PI/2+tilt,v.yaw,0);o.updateMatrix();r.setMatrixAt(i,o.matrix);
 }
 p.computeBoundingSphere();r.computeBoundingSphere();p.castShadow=r.castShadow=true;root.add(p,r);
 return {root,raster:mask,trail,status:{length:trail.length,verticalSpan:trail.verticalSpan,peakSlope:trail.maxGrade,marks:N},dispose(){
  p.dispose();r.dispose();geom.dispose();ring.dispose();block.dispose();trim.dispose();mask.tex.dispose();
 }};
}
