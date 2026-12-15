import assert from 'node:assert/strict';
import {fernreachEntry,fernSeat,fernValleyCentre} from './fernreach-fall-line.mjs';
import {fernCedarSites,fernCedarClear,buildFernreachCedarBanks} from './fernreach-broadfan-cedars.mjs';
const a=buildFernreachCedarBanks(),s=fernCedarSites(),q=fernreachEntry();
assert(s.length>=1100&&s.length<=1700&&s.every(x=>x.h>24&&x.h<362));
assert(s.slice(0,60).every(x=>!fernCedarClear(x.x,x.z)));
for(let v=-1800;v<1800;v+=13){const p=fernSeat(fernValleyCentre(v)-29,v);assert(fernCedarClear(p.x,p.z));}
a.update(q.x,q.z,false);const clusters=a.visibleDetailed;assert(clusters>0&&clusters<=4);
a.update(q.x,q.z,true);assert(a.visibleDetailed===0);
console.log(JSON.stringify({...a.receipt,visibleCloseClusters:clusters,aerialDetailsOff:true}));
a.dispose();
