import assert from 'node:assert/strict';
import {groundAtWalk} from './world.mjs';
import {opalSpillways,opalSpillPoint,opalSpillEntry} from './opal-terraces.mjs';
import {buildOpalSpillways} from './opal-spillways.mjs';
const o=buildOpalSpillways(),a=opalSpillEntry();
assert(o.receipt.opalSpillways===6&&o.receipt.opalCascadeDrop===137);
for(const c of opalSpillways){
 let b=0;
 for(let i=2;i<=18;i++){
  const p=opalSpillPoint(c,i/20),floor=groundAtWalk(p.x,p.z);
  assert(p.level>=b&&floor<p.level+.65,JSON.stringify({i,c:c.i,floor,level:p.level}));b=p.level;
 }
}
o.tick(15,a.x,a.z);assert(o.state().opalSpillwaysLive>=3&&o.state().opalSpillwaysLive<=5);
console.log({...o.receipt,...o.state()});o.dispose();
