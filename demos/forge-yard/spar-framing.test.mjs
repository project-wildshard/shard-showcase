import assert from 'node:assert/strict';
import test from 'node:test';
import {createSparFraming} from './spar-framing.mjs';

test('optional flank framing stays stable on approach and opens the obstructed side',()=>{
 const step=createSparFraming();
 assert.equal(step(0,2.6,1/60,true).onFlank,false);
 const first=step(2.55,1.2,1/60);
 assert.equal(first.onFlank,true);
 assert(first.yaw*180/Math.PI<70);
 let settled;
 for(let i=0;i<90;i++)settled=step(2.55,1.2,1/60);
 assert.ok(Math.abs(settled.yaw*180/Math.PI-112)<.02);
 assert.equal(step(-2.55,1.2,1/60).onFlank,false);
 let reset;
 for(let i=0;i<90;i++)reset=step(0,2.6,1/60);
 assert(Math.abs(reset.yaw*180/Math.PI-63)<.02);
 assert.equal(step(.65,.4,1/60,true).onFlank,false);
});
