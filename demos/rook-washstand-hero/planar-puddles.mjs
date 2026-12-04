import * as T from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';

// One low-resolution reflected camera for four shallow depressions. The
// reflector itself is not in the world, so no extra collision or draw plane.
export function planarPuddles(surface){

 const width=512,height=320,reflectionLayer=19;
 const reflector=new Reflector(new T.PlaneGeometry(1,1),{textureWidth:width,textureHeight:height,multisample:0,clipBias:.002});
 reflector.position.y=surface.position.y;
 reflector.rotation.x=-Math.PI/2;
 reflector.updateMatrixWorld();
 const localFromWorld=reflector.matrixWorld.clone().invert();
 const worldProject=new T.Matrix4();
 const visibilityMatrix=new T.Matrix4();
 const frustum=new T.Frustum();
 const bounds=new T.Box3(new T.Vector3(-8.28,surface.position.y-.014,-5.34),new T.Vector3(.25,surface.position.y+.014,-3.54));
 const target=reflector.getRenderTarget();
 const uniforms={rookMirror:{value:target.texture},rookMirrorMatrix:{value:worldProject},rookRippleTime:{value:0}};
 const proof={width,height,passesThisFrame:0,lastReflectionDraws:0,lastReflectionTriangles:0,depthClip:true,localMeshes:null};
 let selected=false;
 const neighborhood=new T.Box3(new T.Vector3(-14,.057,-14.0),new T.Vector3(6,30,-2.9));
 const b=new T.Box3();
 function selectLocalMeshes(scene){
  scene.updateMatrixWorld(true);
  let count=0;
  scene.traverse(o=>{
   if(o.isLight){o.layers.enable(reflectionLayer);return;}
   if(!o.isMesh||o===surface)return;
   if(o.isInstancedMesh){
    if(!o.boundingBox)o.computeBoundingBox();
    b.copy(o.boundingBox);
   }else{
    if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
    b.copy(o.geometry.boundingBox);
   }
   b.applyMatrix4(o.matrixWorld);
   if(neighborhood.intersectsBox(b)){
    o.layers.enable(reflectionLayer);count++;
   }
  });
  proof.localMeshes=count;selected=true;
 }
 return {uniforms,proof,
  render(renderer,scene,camera,time){
   uniforms.rookRippleTime.value=time;
   camera.updateMatrixWorld();
   proof.passesThisFrame=proof.lastReflectionDraws=proof.lastReflectionTriangles=0;
   visibilityMatrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
   if(!frustum.setFromProjectionMatrix(visibilityMatrix).intersectsBox(bounds))return;
   if(!selected)selectLocalMeshes(scene);
   reflector.getReflectionCamera(camera).layers.set(reflectionLayer);
   const old=surface.visible;
   surface.visible=false; // Prevent sampling the render target during its own pass.
   try{
    reflector.onBeforeRender(renderer,scene,camera);
    proof.passesThisFrame=1;
    proof.lastReflectionDraws=renderer.info.render.calls;
    proof.lastReflectionTriangles=renderer.info.render.triangles;
    worldProject.copy(reflector.material.uniforms.textureMatrix.value).multiply(localFromWorld);
   } finally {
    surface.visible=old;
   }
  },
 };
}
