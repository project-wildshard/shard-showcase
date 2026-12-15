import assert from 'node:assert/strict';
import {buildOpalReeds,opalReedSites} from './opal-reedbeds.mjs';
import {opalWaterAt,opalSwimEntry} from './opal-terraces.mjs';
const b=buildOpalReeds(),r=b.receipt,a=opalSwimEntry();
assert(r.opalReedClumps>2100&&r.opalReedBlades===r.opalReedClumps*6&&r.opalReedPlumes>400,JSON.stringify(r));
assert(opalReedSites().every(q=>q.plants.every(p=>!opalWaterAt(p.x,p.z)&&Math.hypot(p.x-a.x,p.z-a.z)>=7)));
b.tick(15,a.x,a.z,false);assert(b.state().opalReedBedsLive>0);
b.tick(16,a.x,a.z,true);assert(b.state().opalReedBedsLive===0);
console.log(r);b.dispose();
