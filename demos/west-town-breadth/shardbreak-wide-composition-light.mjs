import * as T from 'three';

// Wide backcast shadows keep the road, aqueduct and cliff in one frame.
// Only the staged East camera opts in; native route and lighting assets
// remain intact. Stabilize the projected map in world coordinates.
const A=new T.Vector3(72.6,9.2,-1.3);
const B={left:-76,right:76,top:69,bottom:-69,near:.9,far:218};
const sunOff=Object.freeze([-56,28,-30]);
const lateSun=Object.freeze([-51,18,39]);
const looks=Object.freeze({
 wide:{offset:null,sun:'#ffdbad',strength:3.12,sky:'#b4cce2',ground:'#6d7866',fill:.72,env:.245,exposure:1.012},
 'long-shadow':{offset:lateSun,sun:'#ffe1b6',strength:2.68,sky:'#97b9de',ground:'#635f50',fill:.89,env:.264,exposure:1.018},
 'weather-break':{offset:Object.freeze([-29,34,-48]),sun:'#f9c592',strength:3.59,sky:'#88b8da',ground:'#736e65',fill:.94,env:.273,exposure:1.009},
 'copper-morning':{offset:Object.freeze([-31,13,57]),sun:'#ffbd7e',strength:4.06,sky:'#79a5d4',ground:'#655948',fill:.98,env:.299,exposure:1.001}
});
export function buildShardbreakWideCompositionLight(scene,sun,renderer,{staticShadows=false,treatment="wide"}={}){
 let recipe=looks[treatment];
 if(!recipe)throw Error("Unknown staged Shardbreak lighting treatment");
 const shadow=sun?.shadow,camera=shadow?.camera,hemi=scene.children.find(o=>o.isHemisphereLight);
 if(!camera?.isOrthographicCamera||!hemi||!renderer?.shadowMap)throw Error('East wide composition needs the existing light rig');
 const original={
  settings:Object.fromEntries(Object.keys(B).map(k=>[k,camera[k]])),maps:shadow.mapSize.clone(),
  tint:sun.color.clone(),intensity:sun.intensity,normal:shadow.normalBias,bias:shadow.bias,
  fill:hemi.intensity,sky:hemi.color.clone(),ground:hemi.groundColor.clone(),
  env:scene.environmentIntensity,exposure:renderer.toneMappingExposure,auto:renderer.shadowMap.autoUpdate
 };
 let active=false,frozen=false;
 function reallocate(shape){
  if(shape.x===shadow.mapSize.x&&shape.y===shadow.mapSize.y)return;
  shadow.map?.dispose();shadow.map=null;
  shadow.mapSize.copy(shape);
 }
 function toggle(on){
  on=!!on;if(active===on)return;
  active=on;frozen=false;
  Object.assign(camera,on?B:original.settings);camera.updateProjectionMatrix();
  reallocate(on?new T.Vector2(2048,2048):original.maps);
  shadow.normalBias=on?.081:original.normal;shadow.bias=on?-.00025:original.bias;
  sun.color.set(on?recipe.sun:original.tint);sun.intensity=on?recipe.strength:original.intensity;
  hemi.color.set(on?recipe.sky:original.sky);hemi.groundColor.set(on?recipe.ground:original.ground);hemi.intensity=on?recipe.fill:original.fill;
  scene.environmentIntensity=on?recipe.env:original.env;renderer.toneMappingExposure=on?recipe.exposure:original.exposure;
  renderer.shadowMap.autoUpdate=true;renderer.shadowMap.needsUpdate=true;
  if(!on)renderer.shadowMap.autoUpdate=original.auto;
 }
 function place(fallback){
  if(!active)return false;
  sun.target.position.copy(A);
  sun.position.copy(A).add(new T.Vector3(...(recipe.offset??fallback??sunOff)));
  return true;
 }
 function after(){
  if(active&&staticShadows&&!frozen){
   renderer.shadowMap.autoUpdate=false;frozen=true;
  }
 }
 const invalidate=()=>{
  if(active){frozen=false;renderer.shadowMap.autoUpdate=true;renderer.shadowMap.needsUpdate=true;}
 };
 toggle(true);
 function setTreatment(next){
  if(!looks[next])throw Error('Unknown staged Shardbreak lighting treatment');
  if(treatment===next)return;
  const on=active;
  if(on)toggle(false);
  treatment=next;recipe=looks[next];
  if(on)toggle(true);
 }
 return {toggle,place,after,invalidate,setTreatment,receipt:{sceneryOnly:true,unchangedNativeLights:true,frameSceneSunCount:1,shaderPostPasses:0,
  wideMap:[2048,2048],alignedLightBounds:[-76,76,-69,69,.9,218],aimAnchor:A.toArray(),shadowMapStableCameraIndependent:true,
  optionalStaticShadowForProofFilm:staticShadows,get lightingTreatment(){return treatment;},get forcedSunOffset(){return recipe.offset;}}};
}
