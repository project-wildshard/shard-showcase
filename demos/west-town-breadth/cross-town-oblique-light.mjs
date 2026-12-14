// One physically consistent sun and moving observer for the entire West Town
// north-south rail. The optional look changes illumination, never buildings or walking.
import * as T from 'three';
const target=new T.Vector3(-96.4,3,1.2),offset=new T.Vector3(-41,44,-57);
const shadowBounds={left:-83,right:83,top:68,bottom:-68,near:.6,far:200};
export function composeCrossTownObliqueLight(scene,sun,renderer,route){
 const h=scene.children.find(o=>o.isHemisphereLight),sh=sun?.shadow,pc=sh?.camera;
 if(!h?.isHemisphereLight||!pc?.isOrthographicCamera||route?.length!==142||route.samples!==693)throw Error('Signed cross-town light and route required');
 const original={
  background:scene.background?.clone?.()??scene.background,
  fog:scene.fog, fogColor:scene.fog?.color?.clone(),fogNear:scene.fog?.near,fogFar:scene.fog?.far,
  intensity:sun.intensity,color:sun.color.clone(),normalBias:sh.normalBias,bias:sh.bias,
  oldTarget:sun.target.position.clone(),oldSun:sun.position.clone(),shadowSize:sh.mapSize.clone(),
  hemi:h.color.clone(),ground:h.groundColor.clone(),ambient:h.intensity,env:scene.environmentIntensity,
  exposure:renderer.toneMappingExposure,auto:renderer.shadowMap.autoUpdate,
  bounds:Object.fromEntries(Object.keys(shadowBounds).map(k=>[k,pc[k]]))
 };
 const res=Math.min(3072,renderer.capabilities.maxTextureSize);
 let active=false;
 function place(){
  if(!active)return false;
  sun.target.position.copy(target);
  sun.position.copy(target).add(offset);
  return true;
 }
 function toggle(on,refresh=true){
  on=!!on;
  if(active===on){
   if(refresh)renderer.shadowMap.needsUpdate=true;
   return;
  }
  active=on;
  Object.assign(pc,on?shadowBounds:original.bounds);pc.updateProjectionMatrix();
  const newSize=on?new T.Vector2(res,res):original.shadowSize;
  if(!sh.mapSize.equals(newSize)){
   sh.map?.dispose();sh.map=null;sh.mapSize.copy(newSize);
  }
  sh.bias=on?-.000149:original.bias;
  sh.normalBias=on?.031:original.normalBias;
  sun.intensity=on?3.08:original.intensity;sun.color.set(on?'#ffe3bc':original.color);
  h.color.set(on?'#a8c8e4':original.hemi);
  h.groundColor.set(on?'#927b67':original.ground);
  h.intensity=on?.95:original.ambient;
  scene.environmentIntensity=on?.27:original.env;
  renderer.toneMappingExposure=on?1.005:original.exposure;
  if(original.fog?.isFog){
   scene.fog=original.fog;
   scene.fog.color.set(on?'#bdcbd0':original.fogColor);
   scene.fog.near=on?58:original.fogNear;
   scene.fog.far=on?207:original.fogFar;
  }
  if(!on){sun.target.position.copy(original.oldTarget);sun.position.copy(original.oldSun);}
  else place();
  renderer.shadowMap.autoUpdate=on?false:original.auto;
  renderer.shadowMap.needsUpdate=true;
 }
 toggle(true);
 return {toggle,place,get active(){return active;},receipt:{
  sharedShadowOrigin:target.toArray(),worldSunOffset:offset.toArray(),shadowCoverage:[166,136],shadowResolution:res,
  fixedForWholeWalk:true,originalRailMeters:route.length,originalFloorSamples:route.samples,fog:[58,207],
  originalGeometriesUntouched:true,originalCollisionRetained:true,newDrawBatches:0}};
}
