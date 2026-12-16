import test from 'node:test';
import assert from 'node:assert/strict';
import {expressionAt,bindExpression} from './face-expression.mjs';
test('face motion is bounded and quieter in a walking pose',()=>{
 let peaks=[0,0],quiet=[0,0];for(let i=0;i<200;i++){const a=expressionAt(i*.3),b=expressionAt(i*.3,true);[a.brow,a.corner].forEach((v,j)=>peaks[j]=Math.max(peaks[j],v));[b.brow,b.corner].forEach((v,j)=>quiet[j]=Math.max(quiet[j],v));}
 assert(peaks.every(v=>v>.8&&v<=1));assert(quiet[0]<.45&&quiet[1]<.23);
});
test('expression does not touch the neck or aperture of the eye',()=>{
 const points={array:Float32Array.from([.030,.012,.070, .028,-.050,.093, .026,-.126,.025])};
 const geometry={getAttribute:()=>points,computeVertexNormals:()=>{}};
 const run=bindExpression(geometry),base=Array.from(points.array);
 run(12,false);
 assert.deepEqual(Array.from(points.array.slice(0,3)),base.slice(0,3));
 assert.deepEqual(Array.from(points.array.slice(6,9)),base.slice(6,9));
 assert(Math.abs(points.array[4]-base[4])>.0003);
});
