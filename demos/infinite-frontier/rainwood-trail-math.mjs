import {rainwoodTrail} from './rainwood-trail-data.mjs';
const clip=t=>Math.max(0,Math.min(1,t));
export const trailBounds={loX:326,hiX:1168,loZ:3426,hiZ:3766};
export const trailSegments=rainwoodTrail.slice(1).map((p,i)=>{
 const a=rainwoodTrail[i],dx=p[0]-a[0],dz=p[1]-a[1];
 return {x:a[0],z:a[1],dx,dz,square:dx*dx+dz*dz};
});
export const trailMetres=trailSegments.reduce((a,b)=>a+Math.sqrt(b.square),0);
export function nearestRainwoodTrail(x,z){
 if(x<trailBounds.loX||x>trailBounds.hiX||z<trailBounds.loZ||z>trailBounds.hiZ)return {distance:Infinity,index:-1,along:0};
 let min=Infinity,index=-1,chain=0,target=0;
 for(const [i,q] of trailSegments.entries()){
  const dx=x-q.x,dz=z-q.z,t=clip((dx*q.dx+dz*q.dz)/q.square),d=(dx-q.dx*t)**2+(dz-q.dz*t)**2,len=Math.sqrt(q.square);
  if(d<min){min=d;index=i;target=chain+t*len;}
  chain+=len;
 }
 return {distance:Math.sqrt(min),index,along:target};
}
export const rainwoodTrailDistance=(x,z)=>nearestRainwoodTrail(x,z).distance;
