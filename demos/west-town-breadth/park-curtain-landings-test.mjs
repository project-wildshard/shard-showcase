import assert from 'node:assert/strict';
import * as T from 'three';
import {joinParkCurtainLandings} from './park-curtain-landings.mjs';
const scene=new T.Scene(),floorY=(x,z)=>.028+.004*Math.sin(x)+.004*Math.cos(z);
const proof=joinParkCurtainLandings({scene,floorY});
assert.equal(proof.sections.length,2);
assert.equal(proof.protectedHalfWidth,6.24);
assert.ok(proof.sourceGeometryUnchanged&&proof.nativeCollisionUnchanged);
for(const q of proof.sections){
 assert.equal(q.toeCells,490);
 assert.ok(q.plinthBlocks>=32&&q.flags>=44);
 assert.ok(q.supports.concat(q.floor).every(([x,y,z])=>Math.abs(x+95)>=6.24&&z>=60.64&&floorY(x,z)===y));
}
const box=new T.Box3().setFromObject(scene);
assert.ok(box.max.y<.72);
console.log(JSON.stringify(proof.sections.map(({name,flags,plinthBlocks,toeCells,tussocks})=>({name,flags,plinthBlocks,toeCells,tussocks}))));
