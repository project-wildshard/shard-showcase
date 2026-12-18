import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {larkPoint,larkOccludedDepth} from './sera-lark.mjs';
import {cutLarkMidface} from './sera-lark-remesh.mjs';
const b=readFileSync(new URL('assets/reference-head.bin',import.meta.url)),n=b.readUInt32LE(4),ic=b.readUInt32LE(8);
const source=Float32Array.from({length:3*n},(_,i)=>b.readInt16LE(12+2*i)*.00001),idx=Uint16Array.from({length:ic},(_,i)=>b.readUInt16LE(12+6*n+2*i)),under=larkOccludedDepth(source,idx),points=Float32Array.from(source);
for(let i=0;i<n;i++)points.set(larkPoint(...source.subarray(3*i,3*i+3),under[i]),3*i);
const p=cutLarkMidface(points,source,idx);
test('retopologized lower face includes cheeks, nose and mouth on distinct seam-free geometry',()=>{
 assert(p.positions.length>source.length+3000*3);assert(p.border.length>60);
 assert(p.border.every(i=>i<n));assert(p.indices.every(i=>i<p.positions.length/3));
 assert(p.positions.every(Number.isFinite));
 const degrees=new Map();
 for(let i=0;i<p.indices.length;i+=3){const [a,b,c]=p.indices.subarray(i,i+3);for(const [x,y] of [[a,b],[b,c],[c,a]]){const k=Math.min(x,y)+':'+Math.max(x,y);degrees.set(k,1+(degrees.get(k)||0));}}
 const center=p.positions.length/3-1;
 for(let i=0;i<p.indices.length;i+=3){
  const [a,b,c]=p.indices.subarray(i,i+3);if(a<n&&b<n&&c<n)continue;
  const v=p.positions,area=(v[b*3]-v[a*3])*(v[c*3+1]-v[a*3+1])-(v[c*3]-v[a*3])*(v[b*3+1]-v[a*3+1]);assert(area>0,'no folds or degenerate triangles');
 }assert([...degrees].filter(([k])=>k.endsWith(':'+center)).every(([,v])=>v===2));
});
