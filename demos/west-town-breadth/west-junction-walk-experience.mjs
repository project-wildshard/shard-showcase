import {junctionPosition,junctionApproachLength,planWestJunctionWalk} from './west-junction-approach-walk.mjs';

const verifiedLeft=-1.57,verifiedRight=1.04,body=.253;
const density=Math.ceil(junctionApproachLength/.26);
const samples=Object.freeze(Array.from({length:density+1},(_,i)=>junctionPosition(i/density)));
const select=(x,z)=>{
 let min=Infinity,at=0,offset=Infinity;
 for(let i=1;i<samples.length;i++){
  const [a,b]=samples[i-1],[c,d]=samples[i],dx=c-a,dz=d-b;
  // Limit coplanar probes on the long road before doing segment math.
  if(x<Math.min(a,c)-1.4||x>Math.max(a,c)+1.4||z<Math.min(b,d)-1.4||z>Math.max(b,d)+1.4)continue;
  const p=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));
  const rr=(x-a-p*dx)**2+(z-b-p*dz)**2;
  if(rr<min){min=rr;at=(i-1+p)/density;offset=(-dz*(x-a)+dx*(z-b))/Math.hypot(dx,dz);}
 }
 return {distSquared:min,at,offset};
};

export function westJunctionExperience(floorY){
 const display=planWestJunctionWalk(floorY),route=Object.freeze({end:[-192.3,-95.5]});
 const [a,b]=junctionPosition(.050),[x,z]=junctionPosition(.011);
 let seats=0;
 for(let i=0;i<=density;i++)for(const radius of [verifiedLeft,-.72,0,.55,verifiedRight]){
  const [u,v]=junctionPosition(i/density,radius);
  if(!Number.isFinite(floorY(u,v)))throw Error('Original West lookout route floor is missing');
  seats++;
 }
 return {
  origin:{x,z,y:floorY(x,z),yaw:Math.atan2(a-x,b-z),pitch:.015},
  surface(x,z){
   const hit=select(x,z);
   if(hit.distSquared>1.75||hit.offset<verifiedLeft+body||hit.offset>verifiedRight-body)return null;
   const y=floorY(x,z);
   return Number.isFinite(y)&&y>=-.12&&y<=.47?y:null;
  },
  progress(p){
   const {at}=select(p.x,p.z);
   if(at>.965)return 'Reservoir apron. Turn back along the same lower road.';
   if(at>.60)return 'Valve bay. The filtration court is across the original bridge corridor.';
   if(at>.27)return 'Reservoir approach. Follow the bend past the oak shelter.';
   return 'Observation lane. Follow the original road toward the reservoir.';
  },
  controlsLabel:'West Junction walk controls',
  label:'Walk to the reservoir',
  adaptiveTime:true,
  renderOnlyWhenMoved:true,
  proof:{scope:'Local staged first-person keyboard or touch walk, not the live shooter.',
   routeMeters:display.receipt.length,verifiedNativeEnvelopeWidth:+(verifiedRight-verifiedLeft).toFixed(2),safeOffsetInterval:[+(verifiedLeft+body).toFixed(3),+(verifiedRight-body).toFixed(3)],
   nativeFloorSeats:seats,routeChange:false,starts:[x,z],ends:route.end}
 };
}
