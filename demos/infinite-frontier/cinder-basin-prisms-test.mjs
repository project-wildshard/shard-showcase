import assert from 'node:assert/strict';
import {groundAtWalk,WATER} from './world.mjs';
import {cinderPrismSites,buildCinderPrisms} from './cinder-basin-prisms.mjs';
import {cinderBasinLocal} from './cinder-basin-field.mjs';
const p=cinderPrismSites(),g=buildCinderPrisms();
assert(p.length>57&&g.status.highestPrism>23&&g.status.drawBatches===1);
for(const q of p){
 assert(q.y===groundAtWalk(q.x,q.z)&&q.y>WATER+3.8);
 const l=cinderBasinLocal(q.x,q.z);assert(Math.abs(l.u)>89&&l.v>332);
 const a={x:q.x+q.r*1.5,z:q.z,y:q.y+1};assert(!g.clear(a,q.x,q.z));
 assert(g.clear({...a,y:q.y+q.h+10},q.x,q.z));
}
g.dispose();console.log(JSON.stringify({actualSeats:p.length,...g.status}));
