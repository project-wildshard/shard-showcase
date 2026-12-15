import assert from 'node:assert/strict';
import {groundAtWalk,WATER} from './world.mjs';
import {coldwaterStep,frostglassLocal,coldwaterAt,COLDWATER_METRES,frostShoreSeat,frostglassSeat} from './frostglass-inlet-field.mjs';
const from=coldwaterStep(0),trail=frostShoreSeat(437);assert.deepEqual(from,trail);let prev=null,grade=0,lo=Infinity,hi=0;
for(let d=0;d<COLDWATER_METRES;d+=1.5){
 const p=coldwaterStep(d),q=frostglassLocal(p.x,p.z),a=coldwaterAt(q.s,q.v),y=groundAtWalk(p.x,p.z);
 assert(a&&Math.abs(a.arc-d)<.005);
 if(prev)grade=Math.max(grade,Math.abs(y-prev.y)/Math.hypot(p.x-prev.x,p.z-prev.z));
 prev={...p,y};lo=Math.min(lo,y);hi=Math.max(hi,y);
}
const lake=frostglassSeat(670,-625);assert(groundAtWalk(lake.x,lake.z)<WATER-3);
console.log(JSON.stringify({pathMetres:COLDWATER_METRES,min:lo,max:hi,descent:hi-lo,maxGrade:grade,realWater:groundAtWalk(lake.x,lake.z)}));
assert(COLDWATER_METRES>490&&hi-lo>38&&lo>WATER+1.2&&lo<WATER+4&&grade<.24);
