import * as T from 'three';

const addresses={
 north:[10,11,12,15,16,17,18],
 south:[31,32,39,40,41,44],
 west:[10,13,27,29,31],
 east:[8,9,26,42,43,44]
};
const directions={north:[0,-1,-60],south:[0,1,60],west:[-1,0,-128],east:[1,0,-8]};
function houseOf(node,root){for(let p=node;p&&p!==root;p=p.parent){const m=p.name.match(/LOT[^0-9]*([0-9]+)/i);if(m)return Number(m[1]);}return null;}
export function exteriorSkylineAudit({base,lots,floorY}){
 const targets=[],tags=new Map(),solids=[];
 base.traverse(o=>{if(o.isMesh){solids.push(o);tags.set(o,houseOf(o,base));}});
 const ray=new T.Raycaster(),p0=new T.Vector3(),dir=new T.Vector3();
 const test=(eye,want,id)=>{
  p0.fromArray(eye);dir.fromArray(want).sub(p0);ray.set(p0,dir.clone().normalize());ray.far=dir.length()+1.1;
  const o=ray.intersectObjects(solids,false)[0];
  if(!o||tags.get(o.object)!==id||o.point.y<5.32)return null;
  return {y:o.point.y,hit:o.object.name,tag:id};
 };
 for(const [side,ids] of Object.entries(addresses)){
  const [dx,dz,fixed]=directions[side];
  for(const id of ids){
   const l=lots[id-1],faceX=dx?dx<0?l.x0+.46:l.x1-.46:(l.x0+l.x1)*.5,faceZ=dz?dz<0?l.z0+.46:l.z1-.46:(l.z0+l.z1)*.5;
   const span=dx?l.z1-l.z0:l.x1-l.x0;
   const ds=side==='east'?[6.2,7.65,9.2,10.4]:[8.2,10.5,13,16,19.2];
   let best=null,score=-Infinity;
   for(const reach of ds)for(const slide of [0,-1.7,1.7,-3.8,3.8,-6.4,6.4]){
    const x=dx?fixed+dx*reach:faceX-dz*slide,z=dz?fixed+dz*reach:faceZ+dx*slide;
    const y=floorY(x,z);
    if(y===null||y<-.15||y>.27)continue;
    const eye=[x,y+1.7,z];
    const h=Math.max(5.75,Math.min(l.h-.34,l.h*.79));
    const look=(u,v)=>[faceX-dz*u,v,faceZ+dx*u];
    const vis=[-.32,-.16,0,.16,.32].map(k=>test(eye,look(span*k,h),id));
    if(!vis[2]||vis.filter(x=>x!==null).length<3)continue;
    const top=test(eye,look(0,l.h-.18),id);
    const s=vis.filter(x=>x!==null).length*2.51+Math.min(reach,16)*.33-Math.abs(slide)*.48+(top?1.68:0);
    if(s>score){score=s;best={eye,aim:look(0,h-.18),f:61,support:y,verifiedUpperHits:vis.filter(x=>x!==null),verifiedRoofRim:top,scope:'partial upper exterior only; lower facade occluded by curtain or another lot'};}
   }
   targets.push({lot:id,side,key:'outer-skyline-'+id+'-'+side,pose:best});
  }
 }
 return targets;
}
