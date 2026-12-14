import * as T from 'three';
const focus=new T.Vector3(-123.2,0,97.1),direction=new T.Vector3(-36.4,24.6,-22.8);
const cameraBounds={left:-48,right:48,top:43,bottom:-33,near:.65,far:142};

// The Park path runs from bright gate yards into shade and back out at the
// nursery. One fixed sunlight pool gives it continuity, independent of view.
export function composeParkGardenSunbreak(scene,sun,renderer){
 const hemi=scene.children.find(o=>o.isHemisphereLight),shadow=sun?.shadow,p=shadow?.camera,fog=scene.fog;
 if(!p?.isOrthographicCamera||!hemi||!fog?.isFog||!renderer?.shadowMap)
  throw Error('The existing orchard lighting and linear distance fog are required');
 const snapshot={
  camera:Object.fromEntries(Object.keys(cameraBounds).map(x=>[x,p[x]])),
  normalBias:shadow.normalBias,bias:shadow.bias,direct:sun.intensity,sunColor:sun.color.clone(),
  hemi:hemi.intensity,sky:hemi.color.clone(),ground:hemi.groundColor.clone(),
  env:scene.environmentIntensity,exposure:renderer.toneMappingExposure,fog:[fog.near,fog.far,fog.color.clone()],
  target:sun.target.position.clone(),position:sun.position.clone()
 };
 let use=false;
 function toggle(on){
  if(use===!!on)return;
  use=!!on;
  Object.assign(p,use?cameraBounds:snapshot.camera);p.updateProjectionMatrix();
  shadow.normalBias=use?.039:snapshot.normalBias;shadow.bias=use?-.00018:snapshot.bias;
  sun.color.set(use?'#ffcf9f':snapshot.sunColor);sun.intensity=use?3.42:snapshot.direct;
  hemi.color.set(use?'#93b7d1':snapshot.sky);hemi.groundColor.set(use?'#64604d':snapshot.ground);hemi.intensity=use?.72:snapshot.hemi;
  scene.environmentIntensity=use?.21:snapshot.env;
  renderer.toneMappingExposure=use?.995:snapshot.exposure;
  fog.near=use?90:snapshot.fog[0];fog.far=use?305:snapshot.fog[1];fog.color.set(use?'#a2b5be':snapshot.fog[2]);
  if(use)place();
  else{sun.target.position.copy(snapshot.target);sun.position.copy(snapshot.position);}
  renderer.shadowMap.needsUpdate=true;
 }
 function place(){
  if(!use)return false;
  sun.target.position.copy(focus);
  sun.position.copy(focus).add(direction);
  return true;
 }
 toggle(true);
 return {toggle,place,receipt:{originalDirectionalLightReused:true,focus:focus.toArray(),direction:direction.toArray(),
  fogRangeMeters:[90,305],shadowEnvelopeMeters:[96,76],originalShadowMapResolution:shadow.mapSize.toArray(),
  skiesAndNativeWorldGeometryUnchanged:true,additionalDraws:0,additionalColliders:0}};
}
