import assert from 'node:assert/strict';
import test from 'node:test';
import {stitchGeometry} from './sewn-stitch.mjs';
test('stitch spacing stays the same for an equivalent garment path with uneven sampling',()=>{
 const a=stitchGeometry([[0,0,0],[0,.082,0]],{pitch:.01});
 const b=stitchGeometry([[0,0,0],[0,.011,0],[0,.023,0],[0,.082,0]],{pitch:.01});
 assert.equal(a.index.count,96);assert.equal(b.index.count,96);
 const aa=a.attributes.position.array,bb=b.attributes.position.array;
 assert.equal(aa.length,bb.length);
 assert(aa.every((f,i)=>Math.abs(f-bb[i])<1e-8));
});
