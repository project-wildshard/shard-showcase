import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {refineShoulder} from './shoulder-subdivision.mjs';
async function read(name,dy,scale){
 const b=await readFile(new URL('assets/'+name,import.meta.url));
 const n=b.readUInt32LE(4),k=b.readUInt32LE(8),positions=Float32Array.from({length:3*n},(_,i)=>b.readInt16LE(12+2*i)*scale+(i%3===1?dy:0));
 return {positions,indices:Uint16Array.from({length:k},(_,i)=>b.readUInt16LE(12+6*n+2*i))};
}
const edges=ind=>{
 const map=new Map();for(let k=0;k<ind.length;k+=3)for(let j=0;j<3;j++){const a=ind[k+j],b=ind[k+((j+1)%3)],t=a>b?b+':'+a:a+':'+b;map.set(t,1+(map.get(t)??0));}return map;
};
test('only the shoulder is refined; original open edges retain their vertex IDs and coordinates',async()=>{
 const r=await read('reference-upper.bin',-.25,.00002),m=(await read('upper-female-morph.bin',0,.00001)).positions;
 assert.equal(r.positions.length,m.length);
 const n=refineShoulder(r,m),old=edges(r.indices),next=edges(n.indices);
 assert(n.positions.length>r.positions.length+90&&n.positions.length<r.positions.length+9000);
 assert(n.indices.every(i=>i<n.positions.length/3));assert(n.sculpt.every(Number.isFinite));
 assert(n.indices.length>r.indices.length);
 for(const [k,count] of old)if(count===1){
  assert.equal(next.get(k),1);const [a,b]=k.split(':').map(Number);
  for(const i of [a,b])assert.deepEqual(n.positions.slice(3*i,3*i+3),r.positions.slice(3*i,3*i+3));
 }
});
