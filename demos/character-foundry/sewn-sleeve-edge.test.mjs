import {test} from 'node:test';
import assert from 'node:assert/strict';
import {splitSleeveEdges} from './sewn-sleeve-edge.mjs';

test('neighboring cut sleeve panels share split vertices on the seam',()=>{
 const seam=splitSleeveEdges([-.5,-.5,.5,.5]),cloth=[],skin=[];
 seam.triangle([0,1,3],cloth,skin);
 seam.triangle([0,3,2],cloth,skin);
 assert.equal(seam.points.length,3);
 assert.equal(cloth.length,9);assert.equal(skin.length,9);
 assert.deepEqual(seam.points.filter(([a,b])=>[a,b].includes(0)&&[a,b].includes(3)),[[3,0,.5]]);
 const shared=4+seam.points.findIndex(([a,b])=>a===3&&b===0);
 assert.ok(cloth.includes(shared)&&skin.includes(shared));
});

test('points on the edge remain indexed without degenerate faces',()=>{
 const seam=splitSleeveEdges([0,.5,-.5]),cloth=[],skin=[];
 seam.triangle([0,1,2],cloth,skin);
 assert.equal(seam.points.length,1);
 assert.deepEqual(cloth,[0,1,3]);
 assert.deepEqual(skin,[3,2,0]);
});

import {shortSleeveField} from './sewn-sleeve-edge.mjs';

test('short sleeve owns shoulder flesh without coloring the throat or forearm',()=>{
 assert.ok(shortSleeveField(.25,.19,.16,.306,-.012,1,true)>0);
 assert.ok(shortSleeveField(.03,.03,.04,.348,-.012,1,true)<0);
 assert.ok(shortSleeveField(.81,.97,.28,.21,-.216,1,true)<0);
});
