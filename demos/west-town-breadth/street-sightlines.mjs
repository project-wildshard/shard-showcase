import * as T from 'three';
const dir={north:[0,-1],east:[1,0],south:[0,1],west:[-1,0]};
const select=[10,11,13,14,17,19,20,21,27,28,29,30,32,35,36,37,38,41,43,44];
const idOf=(node,base)=>{
 for(let p=node;p&&p!==base;p=p.parent){const tag=p.name.match(/LOT[^0-9]*([0-9]+)/i);if(tag)return Number(tag[1]);}
 return null;
};
const distances=[16,13,10.5,8,6.6,5.1];
export function streetSightlines({lots,base,floorY,targets=null}){
 const shells=[],lotId=new Map();base.traverse(o=>{if(o.isMesh){shells.push(o);lotId.set(o,idOf(o,base));}});
 const cast=new T.Raycaster(),v=new T.Vector3(),origin=new T.Vector3();
 const targetHit=(from,to,id)=>{
  origin.fromArray(from);v.fromArray(to).sub(origin);
  cast.set(origin,v.clone().normalize());cast.far=v.length()+1.16;
  return lotId.get(cast.intersectObjects(shells,false)[0]?.object)===id;
 };
 const occupied=(x,z)=>lots.some(l=>x>l.x0-.46&&x<l.x1+.46&&z>l.z0-.46&&z<l.z1+.46);
 const shots={},summary=[];
 const entries=targets??select.flatMap(lot=>Object.keys(dir).map(face=>({lot,face})));
 for(const {lot:id,face} of entries){
  const [dx,dz]=dir[face];
  const l=lots[id-1],fx=dx?(dx<0?l.x0:l.x1):(l.x0+l.x1)/2,fz=dz?(dz<0?l.z0:l.z1):(l.z0+l.z1)/2;
  const width=dx?l.z1-l.z0:l.x1-l.x0;
  let best=null, merit=-Infinity;
  for(const reach of distances)for(const skew of [0,-3.8,3.8,-7.1,7.1,-10.5,10.5]){
   const x=fx+dx*reach-dz*skew,z=fz+dz*reach+dx*skew;
   if(x< -127.5||x> -8.35||z< -59.55||z>59.55||occupied(x,z))continue;
   const floor=floorY(x,z);
   if(floor===null||floor<-.07||floor>.27)continue;
   const eye=[x,floor+1.7,z],inspect=(along,y)=>[fx-dx*.39-dz*along,y,fz-dz*.39+dx*along];
   for(const aimOffset of [0,-.21,.21]){
    const shift=aimOffset*width;
    if(!targetHit(eye,inspect(shift,1.38),id)||!targetHit(eye,inspect(shift,3.18),id))continue;
    let lower=0,upper=0;for(const d of [-.35,-.18,0,.18,.35]){
     if(targetHit(eye,inspect(width*d,1.38),id))lower++;
     if(targetHit(eye,inspect(width*d,Math.min(l.h-.48,4.35)),id))upper++;
    }
    if(lower<3||upper<3)continue;
    const position=[fx-dz*shift,Math.min(3.22,l.h*.38),fz+dx*shift];
    const yaw=Math.atan2(Math.abs(skew-shift),reach);
    const q=(lower+upper)*2.45+Math.min(reach,12.5)*.85-yaw*3.8-Math.abs(aimOffset)*3;
    if(q>merit){merit=q;best={eye,aim:position,f:reach<8?72:66,support:floor,reach,skew,lowerRays:lower,upperRays:upper};}
   }
  }
  const key='street-lot-'+String(id).padStart(2,'0')+'-'+face;
  if(best)shots[key]=best;
  summary.push({lot:id,face,key,pose:best});
 }
 return {shots,summary};
}
