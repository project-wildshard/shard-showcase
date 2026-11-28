import assert from 'node:assert/strict';
import test from 'node:test';
import {PerspectiveCamera,Vector3} from 'three';
import {DUEL_CAMERA_AXIS,SPAR_CAMERA_AXIS,DETAIL_SPAR_AXIS,DUEL_CAMERA_FOV,duelDistance} from './duel-camera.mjs';

test('fixed-angle fit covers both body bounds without changing the shoulder azimuth',()=>{

 const poses=[
  [{x:0,z:0,radius:.59,height:2.14},{x:0,z:-2,radius:.55,height:2.21}],
  [{x:-9,z:6,radius:.59,height:2.14},{x:9,z:-6,radius:.70,height:1.16}],
  [{x:7,z:-4,radius:.59,height:2.14},{x:-2,z:8,radius:1.0,height:3.17}],
 ];
 for(const axis of [DUEL_CAMERA_AXIS,SPAR_CAMERA_AXIS])for(const aspect of [360/800,402/874,960/680,1212/680])for(const [a,b] of poses){
  const look=new Vector3(a.x+(b.x-a.x)*.46,.91,a.z+(b.z-a.z)*.46);
  const cam=new PerspectiveCamera(DUEL_CAMERA_FOV,aspect,.09,85);
  cam.position.copy(look).addScaledVector(new Vector3(...axis),duelDistance(look,aspect,[a,b],axis));
  cam.lookAt(look);cam.updateMatrixWorld();
  for(const o of [a,b])for(const x of [o.x-o.radius,o.x+o.radius])for(const z of [o.z-o.radius,o.z+o.radius])for(const y of [.02,o.height+.20]){
   const p=new Vector3(x,y,z).project(cam);
   assert(Math.abs(p.x)<.861&&Math.abs(p.y)<.701&&Math.abs(p.z)<1);
  }
 }
});

test('detail lens frames the locked ring while opening space for the actors',()=>{
 const a={x:0,z:.65,radius:.59,height:2.14},b={x:0,z:-.578,radius:.47,height:1.98},mark={x:0,z:.072};
 for(const aspect of [360/800,402/874,960/680,1212/680]){
  const look=new Vector3(0,.91,a.z+(b.z-a.z)*.46);
  const detail=duelDistance(look,aspect,[a,b],DETAIL_SPAR_AXIS,{minimum:4.85,mark,radius:1.36});
  assert(detail<duelDistance(look,aspect,[a,b],SPAR_CAMERA_AXIS));
  const camera=new PerspectiveCamera(DUEL_CAMERA_FOV,aspect,.09,85);
  camera.position.copy(look).addScaledVector(new Vector3(...DETAIL_SPAR_AXIS),detail);
  camera.lookAt(look);camera.updateMatrixWorld();
  for(let i=0;i<64;i++){
   const t=i/64*Math.PI*2;const q=new Vector3(mark.x+1.36*Math.cos(t),.025,mark.z+1.36*Math.sin(t)).project(camera);
   assert(Math.abs(q.x)<.91&&Math.abs(q.y)<.79);
  }
  for(const o of [a,b])for(const x of [o.x-o.radius,o.x+o.radius])for(const z of [o.z-o.radius,o.z+o.radius])for(const y of [.02,o.height+.20]){
   const q=new Vector3(x,y,z).project(camera);assert(Math.abs(q.x)<.861&&Math.abs(q.y)<.701);
  }
 }
});
