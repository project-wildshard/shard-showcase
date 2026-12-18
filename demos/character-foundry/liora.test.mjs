import test from 'node:test';
import assert from 'node:assert/strict';
import {LIORA_BODY,LIORA_FACE} from './liora.mjs';
import {readFileSync} from 'node:fs';
import {lioraCage,lioraPatch,surfaceDepth} from './liora-meridian.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {decodeLoadout,encodeLoadout} from './loadout.mjs';
test('Liora unique authored face/body returns through the normal loadout path',()=>{
 const {label,ensemble,boots,...p}=CHARACTER_STYLES.Liora;
 const w={...p,kit:{robe:ensemble,boots}};
 assert.deepEqual(decodeLoadout(encodeLoadout(w)),w);assert(LIORA_BODY.hip>LIORA_BODY.waist);assert.equal(LIORA_FACE.length,4);
});
test('new face manifold preserves collar and has finite outward-facing replacement triangles',()=>{
 const data=readFileSync(new URL('./assets/reference-head.bin',import.meta.url)),N=data.readUInt32LE(4),nf=data.readUInt32LE(8),xyz=new Float32Array(3*N),idx=new Uint16Array(nf),pp=new Float32Array(3*N);
 for(let i=0;i<3*N;i++) xyz[i]=data.readInt16LE(12+i*2)/100000;
 for(let i=0;i<nf;i++)idx[i]=data.readUInt16LE(12+6*N+2*i);
 for(let i=0;i<3*N;i+=3){const v=[...xyz.slice(i,i+3)],n=lioraCage(...v);if(v[1]<-.101)assert.deepEqual(n,v);pp.set(n,i);}
 const r=lioraPatch(pp,xyz,idx);assert(r.positions.length>pp.length);assert(r.positions.every(Number.isFinite));assert(r.indices.every(i=>3*i<r.positions.length));
 let positive=0,total=0;for(let i=0;i<r.indices.length;i+=3){const [a,b,c]=r.indices.slice(i,i+3);if(a<N||b<N||c<N)continue;total++;const p=r.positions;const winding=(p[b*3]-p[a*3])*(p[c*3+1]-p[a*3+1])-(p[b*3+1]-p[a*3+1])*(p[c*3]-p[a*3]);if(winding>0)positive++;}assert(positive/total>.96);
 assert(surfaceDepth(0,-15)>surfaceDepth(17,-15)+12);assert(surfaceDepth(0,-51)>surfaceDepth(0,-46.7));
});
