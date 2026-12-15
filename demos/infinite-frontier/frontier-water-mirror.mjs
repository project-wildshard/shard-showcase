import * as T from 'three';
import {Reflector} from '../node_modules/three/examples/jsm/objects/Reflector.js';

// The raised camera sees the real terrain and vegetation reflected. Passes
// are low-resolution and rate limited; fast mode uses only the existing
// analytic reflections. This never participates in navigation or physics.
export function makeFrontierWaterMirror(scene,y){
 const mesh=new Reflector(new T.PlaneGeometry(8,8),{textureWidth:448,textureHeight:252,clipBias:.005,multisample:0,color:0xffffff});
 mesh.rotation.x=-Math.PI/2;
 mesh.position.y=y-.006;
 mesh.visible=false;
 scene.add(mesh);
 const project=new T.Matrix4(),matrixInverse=new T.Matrix4();
 const turn=mesh.onBeforeRender.bind(mesh),stamp=new T.Vector3(),face=new T.Quaternion();
 let updated=-Infinity,n=0,on=false,failed=false;
 return {project,texture:mesh.getRenderTarget().texture,
  refresh(renderer,scene,camera,water,time,wanted,spacing=.205){
   if(failed||!wanted){
    on=false;return false;
   }
   if(camera.position.y<y+.66)return false;
   const recently=time-updated<spacing;
   const same=stamp.distanceToSquared(camera.position)<.0004&&1.-Math.abs(face.dot(camera.quaternion))<.00005;
   if(on&&(recently||same&&time-updated<Math.max(.75,spacing*2.1)))return true;
   const hidden=water.visible;water.visible=false;
   try{
    camera.updateMatrixWorld();scene.updateMatrixWorld(true);
    turn(renderer,scene,camera);
    matrixInverse.copy(mesh.matrixWorld).invert();
    project.copy(mesh.material.uniforms.textureMatrix.value).multiply(matrixInverse);
    updated=time;n++;on=true;
    stamp.copy(camera.position);face.copy(camera.quaternion);
    return true;
   }catch(err){
    failed=true;on=false;return false;
   }finally{
    water.visible=hidden;mesh.visible=false;
   }
  },
  status(){return {active:on,passes:n,resolution:[448,252]};}
 };
}
