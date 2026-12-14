import {canopyRouteDistance} from './reedwater-canopy-route.mjs';
import {hash,groundAtWalk,WATER} from './world.mjs';
import {localRookery,rookeryWidth} from './reedwater-crossing.mjs';
export const cypressBasin={x:24812,z:-16863,rx:238,rz:331};
export function cypressField(){
 const out=[],S=19.6,{x:X,z:Z,rx,rz}=cypressBasin;
 for(let j=-17;j<=17;j++)for(let i=-13;i<=13;i++){
  const a=i+13,b=j+17,pr=hash(a,b,706291),r=hash(b,a,706301);
  const x=X+(i+.84*(pr-.5))*S,z=Z+(j+.85*(r-.5))*S;
  if(canopyRouteDistance(x,z)<8.1)continue;
  const radial=Math.hypot((x-X)/rx,(z-Z)/rz);if(radial>.99)continue;
  const h=groundAtWalk(x,z);if(h<WATER-5.1||h>WATER+10.3)continue;
  const q=localRookery(x,z);
  if(q.v>-34&&q.v<246&&Math.abs(q.u)<rookeryWidth(q.v)+8.6)continue;
  const glade=.58+.18*Math.sin((z-Z)*.072)+.16*Math.cos((x-X)*.077);
  if(hash(a,b,706357)>glade*(1.08-radial*.32))continue;
  const h2=groundAtWalk(x+2.8,z+1.5);if(Math.abs(h2-h)>3.0)continue;
  const shape=hash(b,a,706381),age=hash(a,b,706393);
  out.push({x,z,y:h-.17,h:8.6+16.1*age,s:.71+.77*shape,turn:r*Math.PI*2,kind:shape>.61?1:0,dry:h>=WATER+1.7});
 }
 return out.sort((a,b)=>a.x-b.x||a.z-b.z);
}
export const inCypressBasin=(x,z)=>Math.hypot(x-cypressBasin.x,z-cypressBasin.z)<1460;
