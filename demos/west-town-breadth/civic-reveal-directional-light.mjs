import * as T from 'three';
const closeFocus=new T.Vector3(-57.5,6.2,14.9), vector=new T.Vector3(-29,36,-40);
const closeBounds={left:-61,right:61,top:49,bottom:-52,near:.72,far:165};
export function composeCivicRevealLight(scene,sun,renderer,{includeWestGate=false}={}){
 const focus=includeWestGate?new T.Vector3(-81.2,5.5,12.):closeFocus;
 const bounds=includeWestGate?{left:-79,right:79,top:58,bottom:-61,near:.72,far:185}:closeBounds;
 const hemi=scene.children.find(o=>o.isHemisphereLight),p=sun?.shadow?.camera;
 if(!hemi?.color||!p?.isOrthographicCamera||!renderer?.shadowMap)throw Error('The signed plaza lighting rig is required');
 const shadow=sun.shadow,original={
  bounds:Object.fromEntries(Object.keys(bounds).map(k=>[k,p[k]])),dims:shadow.mapSize.clone(),normal:shadow.normalBias,bias:shadow.bias,
  sun:sun.color.clone(),direct:sun.intensity,sky:hemi.color.clone(),ground:hemi.groundColor.clone(),hemi:hemi.intensity,
  env:scene.environmentIntensity,exposure:renderer.toneMappingExposure,auto:renderer.shadowMap.autoUpdate
 };
 const res=Math.min(3072,renderer.capabilities?.maxTextureSize??2048);
 let active=false;
 function tune(on){
  on=!!on;if(active===on)return;
  active=on;
  Object.assign(p,on?bounds:original.bounds);p.updateProjectionMatrix();
  const dims=on?new T.Vector2(res,res):original.dims;
  if(!dims.equals(shadow.mapSize)){shadow.map?.dispose();shadow.map=null;shadow.mapSize.copy(dims);}
  shadow.normalBias=on?.037:original.normal;shadow.bias=on?-.00017:original.bias;
  sun.intensity=on?3.31:original.direct;sun.color.set(on?'#ffdfb6':original.sun);
  hemi.intensity=on?.89:original.hemi;hemi.color.set(on?'#abc6e4':original.sky);hemi.groundColor.set(on?'#8a7561':original.ground);
  scene.environmentIntensity=on?.265:original.env;
  renderer.toneMappingExposure=on?1.005:original.exposure;
  renderer.shadowMap.autoUpdate=on?true:original.auto;
  renderer.shadowMap.needsUpdate=true;
 }
 function place(){
  if(!active)return false;
  sun.target.position.copy(focus);sun.position.copy(focus).add(vector);return true;
 }
 tune(true);
 return {toggle:tune,place,receipt:{sourceDirectionalLightReused:true,stableWorldShadowOrigin:focus.toArray(),sunDirection:vector.toArray(),
  shadowWorldSize:[bounds.right-bounds.left,bounds.top-bounds.bottom],shadowResolution:res,shaderPassesAdded:0,collidersAdded:0}};
}
