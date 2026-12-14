import * as T from 'three';
const pivot=new T.Vector3(-93,3.4,-117);
const side=new T.Vector3(-88,40,-24);
const fields={left:-86,right:87,top:84,bottom:-91,near:.86,far:238};
// This is a preview mood for the complete ride, not a replacement for
// day/night, publisher, weapon cues, or the original route collider.
export function setNorthRidingLight(scene,sun,renderer){
 const hemi=scene.children.find(o=>o.isHemisphereLight),shadow=sun?.shadow,camera=shadow?.camera;
 if(!hemi||!camera?.isOrthographicCamera||!renderer.shadowMap)throw Error('North scene lost its native sky rig');
 const old={
  map:shadow.mapSize.clone(),sha:sun.color.clone(),direct:sun.intensity,shade:hemi.groundColor.clone(),sky:hemi.color.clone(),fill:hemi.intensity,
  exposure:renderer.toneMappingExposure,env:scene.environmentIntensity,cinema:renderer.shadowMap.autoUpdate,enabled:shadow.autoUpdate,
  camera:Object.fromEntries(Object.keys(fields).map(k=>[k,camera[k]])),
  bias:shadow.bias,normal:shadow.normalBias,position:sun.position.clone(),look:sun.target.position.clone()
 };
 const res=Math.min(4096,renderer.capabilities.maxTextureSize),v=new T.Vector2(res,res);
 let active=false,dirty=false;
 function toggle(on){
  on=!!on;if(active===on)return;active=on;
  Object.assign(camera,on?fields:old.camera);camera.updateProjectionMatrix();
  const size=on?v:old.map;
  if(!shadow.mapSize.equals(size)){shadow.map?.dispose();shadow.map=null;shadow.mapSize.copy(size);}
  sun.color.set(on?'#ffdfb5':old.sha);sun.intensity=on?3.68:old.direct;
  hemi.color.set(on?'#a0c6e2':old.sky);hemi.groundColor.set(on?'#887969':old.shade);hemi.intensity=on?.91:old.fill;
  scene.environmentIntensity=on?.23:old.env;renderer.toneMappingExposure=on?1.00:old.exposure;
  shadow.bias=on?-.000163:old.bias;shadow.normalBias=on?.043:old.normal;
  shadow.autoUpdate=on?false:old.enabled;renderer.shadowMap.autoUpdate=on?false:old.cinema;
  if(!on){sun.position.copy(old.position);sun.target.position.copy(old.look);}
  dirty=on;renderer.shadowMap.needsUpdate=true;shadow.needsUpdate=true;
 }
 function place(){
  if(!active)return false;
  sun.target.position.copy(pivot);sun.position.copy(pivot).add(side);
  if(dirty){shadow.needsUpdate=true;renderer.shadowMap.needsUpdate=true;}
  return true;
 }
 function after(){
  if(!active)return;
  dirty=false;shadow.needsUpdate=false;renderer.shadowMap.needsUpdate=false;
 }
 toggle(true);
 return {toggle,place,after,invalidate:()=>{dirty=active;},receipt:{existingSunAndSkyReused:true,shadowAnchor:pivot.toArray(),sunOffset:side.toArray(),fixedWorldShadow:true,
  shadowAtlas:[res,res],newPasses:0,signedRouteUnchanged:true,addedColliders:0}};
}
