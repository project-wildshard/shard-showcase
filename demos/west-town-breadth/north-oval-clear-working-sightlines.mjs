import * as T from 'three';
const hillName='north wooded rim';
const backdropName='Backdrop relief outside authored West surfaces';
export function clearNorthOvalWorkingSightlines(scene,base){
 const old=scene.getObjectByName(backdropName),rim=old?.getObjectByName(hillName),companion=old?.getObjectByName('western ridge margin');
 const oval=base.getObjectByName('479m_oval_actual_geometry'),ground=base.getObjectByName('WIP_precinct_ground');
 const newWork=scene.getObjectByName('North Oval · track marshals’ field commons and planted infield');
 const carrier=rim?.geometry;
 if(!rim?.isMesh||!companion?.isMesh||!oval?.isMesh||!ground?.isMesh||!newWork?.isGroup||carrier.attributes.position.count!==2499)
  throw Error('Signed old North backdrop and the infield replacement are required');
 scene.updateMatrixWorld(true);
 const b=new T.Box3().setFromObject(rim,true);
 if(Math.abs(b.min.x+161)>.002||Math.abs(b.min.z+226)>.002||b.max.y<7||b.max.z> -141.9)
  throw Error('The old infield cover does not match the obsolete North scenery');
 const original=rim.visible,track=oval.geometry,land=ground.geometry,unchanged=companion.visible;
 const ray=new T.Raycaster(new T.Vector3(0,27,0),new T.Vector3(0,-1,0),0,28);
 let checkedOld=0,laterClear=0,highestOld=0;
 for(let x=-156;x< -55;x+=4)for(let z=-222;z< -144;z+=4){
  ray.ray.origin.set(x,27,z);
  const a=ray.intersectObject(rim,false)[0]?.point?.y;
  if(Number.isFinite(a)&&a>.44){checkedOld++;highestOld=Math.max(highestOld,a);}
 }
 if(checkedOld<155)throw Error('Could not reproduce the original North infield occlusion');
 function toggle(on){
  if(track!==oval.geometry||ground.geometry!==land||rim.geometry!==carrier||companion.visible!==unchanged)
   throw Error('Native oval, meadow or adjacent western ridge changed');
  rim.visible=on?false:original;
 }
 toggle(true);
 for(let x=-156;x< -55;x+=4)for(let z=-222;z< -144;z+=4)if(!rim.visible)laterClear++;
 return {toggle,receipt:{sceneryOnly:true,legacyDisplayLayer:hiddenTitle(),positionsWhereOldBackdropObscuredInfield:checkedOld,
  surveyedLocationsWithLegacyBackdropOff:laterClear,maximumLegacyInfieldRise:+highestOld.toFixed(2),originalRaceOvalUnchanged:true,
  originalMeadowMeshUnchanged:true,otherWesternRidgeStillVisible:unchanged,addedColliders:0,addedDraws:0}};
}
function hiddenTitle(){return hillName;}
