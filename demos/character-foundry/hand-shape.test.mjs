import test from 'node:test';
import assert from 'node:assert/strict';
import {curlDigit} from './hand-shape.mjs';
test('curl keeps wrist fixed and individual digit lanes relax differently',()=>{
 const wrist={x:.018,y:-.035,z:.011};
 assert.deepEqual(curlDigit({...wrist},1,1,.22),wrist);
 const index=curlDigit({x:.022,y:-.128,z:-.021},1,1,.13);
 const pinkie=curlDigit({x:.022,y:-.128,z:.028},1,1,.13);
 assert(Math.abs(index.x-pinkie.x)>.004);
 const left=curlDigit({x:-.022,y:-.128,z:-.028},1,-1,.13);
 assert(Math.abs(left.x+pinkie.x)<1e-10);
 assert(Math.abs(left.z+pinkie.z)<1e-10);
});
