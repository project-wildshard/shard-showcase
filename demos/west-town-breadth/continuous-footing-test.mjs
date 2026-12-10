import assert from 'node:assert/strict';
import * as T from 'three';
import {fitContinuousFooting} from './continuous-footing.mjs';
const floorY=(x,z)=>.030+.003*Math.sin(z)+.004*Math.cos(x);
const scene=new T.Scene(),v=fitContinuousFooting({scene,floorY});
assert.equal(scene.children.length,1);
assert.equal(scene.children[0].children.length,4);
assert.equal(v.sections.length,4);
assert.ok(v.sourceFloorUnchanged&&v.sourceCollisionUnchanged&&!v.addedBlockingShapes);
for(const q of v.sections){
 assert.equal(q.rejected,0);
 assert.ok(q.cells>=500&&q.maximumVisualLift<=.072);
 assert.ok(q.family===0?q.minimumSide>1.90:q.minimumSide>.21);
 assert.ok(q.sourceSamples.every(([x,y,z])=>y===floorY(x,z)));
}
console.log(JSON.stringify(v.sections.map(({name,cells,length,minimumSide})=>({name,cells,length,minimumSide}))));
