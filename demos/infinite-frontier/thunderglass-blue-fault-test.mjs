import assert from 'node:assert/strict';
import {blueFaultSeat,thunderSeat,blueFaultV,thunderTrackSeat,BLUE_FAULT_MARK} from './thunderglass-basin-field.mjs';
import {groundAtWalk} from './world.mjs';
import {landmarks} from './frontier-atlas-model.mjs';
const first=blueFaultSeat(290),prior=thunderTrackSeat(290);assert.deepEqual(first,prior);
let last=null,grade=0,drop=0,path=0,walls=[0,0],lo=Infinity,hi=-Infinity;
for(let s=290;s<=1850;s+=2){
 const p=blueFaultSeat(s),y=groundAtWalk(p.x,p.z);
 if(last){const d=Math.hypot(p.x-last.x,p.z-last.z);path+=d;grade=Math.max(grade,Math.abs(y-last.y)/d);drop+=last.y-y;}
 last={...p,y};lo=Math.min(lo,y);hi=Math.max(hi,y);
 if(s>1170&&s<1730)for(let i=0;i<2;i++){
  const d=thunderSeat(s,blueFaultV(s)+(i?-1:1)*92);
  walls[i]=Math.max(walls[i],groundAtWalk(d.x,d.z)-y);
 }
}
console.log(JSON.stringify({gradedRouteMetres:path,netDescentMetres:drop,maximumGrade:grade,wallReliefMetres:walls,lo,hi,joinsSlateLip:true}));
assert(path>1570&&drop>75&&grade<.20&&walls[0]>57&&walls[1]>35&&lo>43&&landmarks.some(p=>p.id===BLUE_FAULT_MARK.id));
