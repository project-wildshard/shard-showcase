import assert from 'node:assert/strict';
import {groundAtWalk} from './world.mjs';
import {iceWorld,iceBed,iceApproach} from './highfold-ice-route.mjs';
import {makeHighfoldStorm,seracFoundations,spindriftAllows} from './highfold-spindrift.mjs';
const a=makeHighfoldStorm(),density=a.root.children[1];
assert.equal(seracFoundations.length,16);
assert.equal(density.geometry.attributes.position.count,720);
a.update(10,810,{...iceApproach,y:groundAtWalk(iceApproach.x,iceApproach.z)});
assert(density.visible&&density.material.uniforms.clock.value===10);
a.update(11,810,{...iceWorld(0,60),y:iceBed(60)});
assert(!density.visible);
for(let s=-11;s<150;s++){
 const q=iceWorld(0,s);
 assert(spindriftAllows({...q,y:iceBed(s)},q.x,q.z));
}
assert(seracFoundations.every(f=>f.seatRange<24));
console.log(JSON.stringify(a.receipt));
