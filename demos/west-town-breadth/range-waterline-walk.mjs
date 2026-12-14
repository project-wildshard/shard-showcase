import {MathUtils} from 'three';
const {clamp,lerp,smoothstep}=MathUtils;
const normal=0,pool=1,vaults=2;
const choreography=[
 [0,normal,0,0,'Range Gate'],[.21,normal,0,0,'The original southern pavement'],
 [.39,pool,.24,-1.83,'Coppice and first glimpse of rainwater'],[.52,pool,.69,-1.94,'Shallow pool and planted edges'],
 [.66,normal,0,0,'Return to the original sightline'],[.76,vaults,.20,-1.19,'The path turns toward the spring'],
 [.88,vaults,.83,-3.19,'The limestone vaults appear'],[1,vaults,1,-2.35,'South Range overlook']
];
export function makeRangeWaterlineWalk(old,water,mount){
 if(typeof old?.view!=='function'||old.receipt.meters!==98||water?.length!==3||
    !Number.isFinite(mount?.[0])||!Number.isFinite(mount?.[1]))throw Error('Original signed Range approach and spring works required');
 const way=old.view,dx=water[1].centre[0],dz=water[1].centre[1],mx=mount[0],mz=mount[1];
 function frame(t){
  t=clamp(t,0,1);
  const f=way(t),i=clamp(choreography.findIndex(r=>r[0]>=t),1,choreography.length-1);
  const a=choreography[i-1],b=choreography[i],w=smoothstep(t,a[0],b[0]);
  const target=(s)=>{
   const [,which,amount]=s;
   const v=which===pool?[dx,1.16,dz+1.18]:which===vaults?[mx,3.63,mz]:f.aim;
   return f.aim.map((q,j)=>lerp(q,v[j],amount));
  };
  const prev=target(a),next=target(b);
  return {eye:f.eye,aim:prev.map((v,k)=>lerp(v,next[k],w)),fov:f.fov+lerp(a[3],b[3],w),chapter:(t===1?b:a)[4],waterClock:t*25.6};
 }
 return {frame,receipt:{original98MetrePath:true,originalFloorSamples:old.receipt.sourceGroundSamples,
  originalClearanceChecks:old.receipt.clearedSideAndCenterRays,cameraOnly:true,collisionsChanged:false,
  compositionKeyframes:choreography.length,usesCuts:false}};
}
