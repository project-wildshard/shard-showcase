// Eroded folded schist. Continuous sheets, angled fracture faces and
// asymmetrical moss deposits, not the exposed rounded ash strata of Crown.
import {Color} from 'three';
import {cloudRootLocal,cloudRootBed,cloudFallsWayDistance,cloudPostRoadDistance,isCloudRootVale} from './cloudroot-vale.mjs';
import {hash} from './world.mjs';
const moss=new Color('#4e6341'),damp=new Color('#273b39');
const slate=['#546160','#5c6960','#7c7c6e','#484f4d','#6d7468'].map(x=>new Color(x));
export function cloudSchistSite(u,v,s){
 if(!isCloudRootVale(u,v))return null;
 const p=cloudRootLocal(u,v),d=p.t-cloudRootBed(p.s);
 const bridge=Math.hypot(p.s+1450,d*.78)<86, mill=Math.hypot(p.s+1192,(d-30)*.9)<62;
 // Keep the paths, the water and the two new landmarks free of rock obstructions.
 return {...p,riparian:Math.abs(d)<68,eligible:!bridge&&!mill&&Math.abs(d)>22&&Math.min(cloudPostRoadDistance(p.s,p.t),cloudFallsWayDistance(p.s,p.t))>10&&(Math.abs(d)>68?s>.42:s>.68)};
}
export function addCloudSchist({P,C,I,x,z,cx,cz,h,ground,d,zid,riparian}){
 const rnd=(i,j)=>hash(i,j,662191),sz=rnd(d,zid);
 const heading=1.06+.43*Math.sin(d*.15)+.21*(rnd(zid,d)-.5),cs=Math.cos(heading),sn=Math.sin(heading);
 const width=riparian?1.42+3.55*sz:3.2+8.1*sz**1.7,depth=width*(.30+.18*rnd(d+3,zid)),rise=width*(.30+.26*rnd(zid+1,d));
 const sides=11,segments=6;
 // One fracture profile drives all bedding rows. Mesh is continuous, so
 // strata read as stone splitting along joints, not stacked loose blocks.
 const outline=[];
 for(let i=0;i<sides;i++){
  const a=(i+.47*rnd(d+i,zid+6))*2*Math.PI/sides,j=.81+.29*rnd(d+i,zid+13);
  outline.push([Math.cos(a)*width*j,Math.sin(a)*depth*j]);
 }
 const start=P.length/3;
 for(let s=0;s<segments;s++){
  const layer=s/(segments-1),length=1-.66*layer**1.95,fracture=(s%2?-.035:.072)*layer;
  for(let i=0;i<sides;i++){
   const [ox,oz]=outline[i],peel=1+fracture*(1+Math.cos(i*.91));
   const u=ox*length*peel+width*.35*layer,v=oz*length-.45*depth*layer,
       X=x+u*cs-v*sn,Z=z+u*sn+v*cs;
   const plane=.143*u-.37*v;
   const Y=s===0?ground(X,Z)-.20:h+rise*layer+plane+.20*rise*(rnd(d+i+4,zid+s)-.5);
   P.push(X-cx,Y,Z-cz);
   const tone=slate[(s+Math.floor(3*rnd(d,zid+i)))%slate.length].clone();
   tone.lerp(moss,(.16+.32*layer)*(Math.sin(i*.83+s*.9)*.5+.5)).lerp(damp,riparian?.38:.07).multiplyScalar(.88+.21*rnd(d+i,zid+s));
   C.push(...tone.toArray());
   if(s){const a=start+s*sides+i,b=start+s*sides+(i+1)%sides;I.push(a-sides,b-sides,b,a-sides,b,a);}
  }
 }
 const top=P.length/3;
 P.push(x-cx+width*.31*cs,h+rise*1.08,z-cz+width*.31*sn);C.push(...slate[2].clone().lerp(moss,.36).toArray());
 for(let i=0;i<sides;i++)I.push(start+(segments-1)*sides+i,start+(segments-1)*sides+(i+1)%sides,top);
 return {width,rise,faces:(I.length/3),riparian};
}
