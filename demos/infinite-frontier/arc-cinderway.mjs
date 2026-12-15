// The Cinderway links the first shoulder of the Eastern Arc to its upper
// saddle. Coordinates are in the exact same frame as the surveyed massif.
const table=[
 [17200,5869,187],[17440,5850,204],[17730,5790,228],[17990,5700,244],
 [18260,5520,250],[18540,5524,231],[18865,5640,249],[19225,5660,277],
 [19550,5700,305],[19860,5785,352.57]];
const clamp=(v,l=0,h=1)=>Math.min(h,Math.max(l,v));
const smooth=(a,b,x)=>{const n=clamp((x-a)/(b-a));return n*n*(3-2*n);};
let distance=0;
const segments=table.slice(1).map((b,i)=>{
 const a=table[i],x=b[0]-a[0],z=b[1]-a[1],length=Math.hypot(x,z),first=distance;
 distance+=length;return {a,b,x,z,length,first};
});
export const CINDERWAY_LENGTH=distance;
export function cinderwayPoint(m){
 m=clamp(m,0,distance);const k=segments.find(a=>m<=a.first+a.length)??segments.at(-1),t=(m-k.first)/k.length;
 return {u:k.a[0]+k.x*t,v:k.a[1]+k.z*t,y:k.a[2]+(k.b[2]-k.a[2])*t,sx:-k.z/k.length,sz:k.x/k.length};
}
export function cinderwayNear(u,v){
 if(u<17155||u>19905||v<5473||v>5916)return null;
 let best=null,r=Infinity;
 for(const k of segments){
  if(u<k.a[0]-45||u>k.b[0]+45)continue;
  const du=u-k.a[0],dv=v-k.a[1],t=clamp((du*k.x+dv*k.z)/(k.length*k.length)),
   q=(du-t*k.x)**2+(dv-t*k.z)**2;
  if(q<r){r=q;best={distance:Math.sqrt(q),at:k.first+t*k.length,y:k.a[2]+(k.b[2]-k.a[2])*t};}
 }
 return best;
}
export function cinderwayBed(u,v,original){
 const q=cinderwayNear(u,v);
 if(!q||q.distance>=40)return original;
 const blend=(1-smooth(10,40,q.distance))*smooth(0,16,q.at)*(1-smooth(distance-16,distance,q.at));
 return original+(q.y+.31*smooth(3.7,11,q.distance)-original)*blend;
}
