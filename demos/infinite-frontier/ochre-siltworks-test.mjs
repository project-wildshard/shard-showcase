import assert from 'node:assert/strict';
import {groundAtWalk,move} from './world.mjs';
import {siltworks,siltWalkIn,siltArches,nearSiltTurn,siltworksClear} from './ochre-siltworks-field.mjs';
import {buildOchreSiltworks} from './ochre-siltworks-look.mjs';
const q=buildOchreSiltworks(),first=q.angle();
q.update(1,.2,false);assert.equal(q.angle(),first);
for(let i=0;i<14;i++)q.update(i*.04,.04,true);
assert(q.angle()-first>.40&&q.receipt.arches===2&&q.receipt.shadeSails===3);
for(const z of siltArches)assert(siltworksClear(siltworks.x,z)&&!siltworksClear(siltworks.x+7.08,z));
let s={...siltWalkIn,y:groundAtWalk(siltWalkIn.x,siltWalkIn.z),vy:0};
const input={forward:true,back:false,left:false,right:false,fast:true,jump:false};
for(let i=0;i<240&&!nearSiltTurn(s.x,s.z);i++){
 const step=move(s,input,.038,groundAtWalk,(_p,x,z)=>siltworksClear(x,z));assert(step.z>s.z);s=step;
}
assert(nearSiltTurn(s.x,s.z)&&s.z-siltWalkIn.z>126);
console.log(JSON.stringify({...q.receipt,rotationTest:q.angle()-first,walk:s.z-siltWalkIn.z,solidArchSupports:true}));
