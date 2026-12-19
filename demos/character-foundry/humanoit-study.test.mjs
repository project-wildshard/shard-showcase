import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { foundryFaceFairing } from './humanoit-study.mjs';

test('the Humanoit study changes cheek contour without moving lids, lips or neck',()=>{
  const bytes=readFileSync(new URL('./assets/reference-head.bin',import.meta.url));
  const vertices=bytes.readUInt32LE(4), count=bytes.readUInt32LE(8);
  const p=Float32Array.from({length:vertices*3},(_,i)=>bytes.readInt16LE(12+2*i)*.00001);
  const f=Uint16Array.from({length:count},(_,i)=>bytes.readUInt16LE(12+6*vertices+2*i));
  const q=foundryFaceFairing(p,f);
  let moved=0, max=0;
  assert.deepEqual(q,foundryFaceFairing(p,f));
  for(let i=0;i<p.length;i+=3){
    const delta=Math.hypot(q[i]-p[i],q[i+1]-p[i+1],q[i+2]-p[i+2]);
    const x=Math.abs(p[i]), y=p[i+1];
    if(y<=-.083||y>=-.007||(x<=.037&&y>=-.062))assert.equal(delta,0);
    if(delta>1e-7)moved++;
    max=Math.max(max,delta);
  }
  assert(moved>100 && max<.003 && max>.001,{moved,max});
});
