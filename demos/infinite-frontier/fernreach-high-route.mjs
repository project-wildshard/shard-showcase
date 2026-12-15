// Surveyed west-bank ascent. x and z are the same local coordinates
// as the watershed, not a new map or offset scenery.
export const steps=[
 [-219.52,-420,31.44],[-249.00,-487,34],[-287.92,-525,46],[-328.75,-555,59],
 [-340.00,-600,75],[-316.96,-647,88],[-307.50,-716,104],[-290.36,-785,119],
 [-257.18,-855,130],[-222.42,-953,132],[-197.60,-1116,134],[-187.20,-1274,135],
 [-222.02,-1360,141],[-244.62,-1410,152],[-228.10,-1467,166],[-117.70,-1556,190],
 [-46.20,-1620,204],[63.66,-1732,206]
];
const clip=(q,m=0,M=1)=>Math.max(m,Math.min(M,q));
export const ease=(a,b,x)=>{const q=clip((x-a)/(b-a));return q*q*(3-2*q);};
const meter=steps.slice(1).map((p,i)=>{
 const a=steps[i],dx=p[0]-a[0],dz=p[1]-a[1],dy=p[2]-a[2],L=Math.hypot(dx,dz);
 return {x:a[0], z:a[1], y:a[2],dx,dz,dy,L};
});
let len=0;
for(const a of meter){a.first=len;len+=a.L;}
export const FERN_TRAIL_METRES=len;
export function fernTrailPoint(q){
 const r=clip(q,0,len),a=meter.find(x=>r<=x.first+x.L)??meter.at(-1),f=(r-a.first)/a.L;
 return {u:a.x+a.dx*f,v:a.z+a.dz*f,y:a.y+a.dy*f,sideX:-a.dz/a.L,sideZ:a.dx/a.L};
}
export function fernTrailNear(u,v){
 if(u<-396||u>106||v<-1775||v>-377)return null;
 let best,score=Infinity;
 for(const a of meter){
  if(v<a.z+a.dz-42||v>a.z+42)continue;
  const dx=u-a.x,dz=v-a.z,f=clip((dx*a.dx+dz*a.dz)/(a.L*a.L)),
    dw2=(dx-f*a.dx)**2+(dz-f*a.dz)**2;
  if(dw2<score){best={d:Math.sqrt(dw2),at:a.first+f*a.L,y:a.y+f*a.dy};score=dw2;}
 }
 return best??null;
}
export function furrowFernTrail(u,v,y){
 const q=fernTrailNear(u,v);
 if(!q||q.d>=32)return y;
 const bed=1-ease(10.6,31.5,q.d),end=Math.min(1,Math.max(0,q.at)/7,Math.max(0,len-q.at)/7);
 const shoulder=.28*ease(10.2,16.4,q.d);
 return y+(q.y+shoulder-y)*bed*end;
}
