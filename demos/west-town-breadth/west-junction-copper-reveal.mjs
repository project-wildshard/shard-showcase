import {MathUtils} from 'three';
const {clamp,lerp,smoothstep}=MathUtils;
const cuts=[
 [0,0,0,'Stone road into West Junction'],[.19,.07,0,'The yard appears through the timberwork'],
 [.36,.81,-2.2,'The flume and wheel at work'],[.53,.89,-2.1,'The wheel beside the lifted platforms'],
 [.72,.28,-.66,'Under the recovered copper roof'],[.87,.58,-.99,'Across the old valve bay'],
 [1,.38,-.68,'Return toward the reservoir']
];
export function makeWestJunctionCopperReveal(old,location){
 if(typeof old?.view!=='function'||old.receipt.length!==45.38||!Array.isArray(location)||!location.every(Number.isFinite))
  throw Error('Original West Junction approach and verified wheel required');
 const [x,z]=location,middle=[x,3.15,z],walk=old.view;
 function frame(t){
  t=clamp(t,0,1);const p=walk(t),i=clamp(cuts.findIndex(x=>x[0]>=t),1,cuts.length-1),a=cuts[i-1],b=cuts[i];
  const q=smoothstep(t,a[0],b[0]),m=lerp(a[1],b[1],q);
  return {...p,aim:p.aim.map((v,j)=>lerp(v,middle[j],m)),fov:p.fov+lerp(a[2],b[2],q),
   clock:t*12,chapter:(t===1?b:a)[3]};
 }
 return {frame,receipt:{nativeRouteMetres:45.38,nativeFloorSamples:old.receipt.nativeFloorSamples,lockedOriginalCameraPositions:true,
  movingWheelAndWater:true,stagedSingleScene:true,newColliders:0,noCuts:true}};
}
