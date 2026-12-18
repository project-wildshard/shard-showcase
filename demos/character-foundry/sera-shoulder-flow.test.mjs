import test from 'node:test';
import assert from 'node:assert/strict';
import {seraCrownWeight,bindSeraShoulderFlow} from './sera-shoulder-flow.mjs';
test('Sera shoulder smoothing excludes neck, clavicle, hands, and below the outer deltoid',()=>{
 assert.equal(seraCrownWeight(.07,-.163),0);
 assert.equal(seraCrownWeight(-.312,-.223),0);
 assert.equal(seraCrownWeight(.181,-.310),0);
 assert.ok(seraCrownWeight(-.198,-.162)>.85);
 const rest=new Float32Array([.195,-.162,0,.090,-.140,0,.099,-.171,.030,.303,-.215,0,.300,-.131,-.010]);
 const result=Float32Array.from(rest);bindSeraShoulderFlow(rest,[0,1,2,0,2,3,0,3,4,0,4,1])(result);
 assert.deepEqual(result.slice(3),rest.slice(3));
 const magnitude=Math.hypot(...rest.slice(0,3).map((x,i)=>x-result[i]));
 assert.ok(magnitude>.0001&&magnitude<.007);
});
