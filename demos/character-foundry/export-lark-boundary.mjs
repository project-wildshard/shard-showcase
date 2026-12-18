import {readFileSync,writeFileSync} from 'node:fs';
import {larkOccludedDepth,larkPoint} from './sera-lark.mjs';
import {traceLarkBorder} from './sera-lark-remesh.mjs';
const b=readFileSync(new URL('assets/reference-head.bin',import.meta.url)),n=b.readUInt32LE(4),ic=b.readUInt32LE(8);
const src=Float32Array.from({length:3*n},(_,i)=>b.readInt16LE(12+2*i)*.00001),idx=Uint16Array.from({length:ic},(_,i)=>b.readUInt16LE(12+6*n+2*i)),under=larkOccludedDepth(src,idx),dst=Float32Array.from(src);
for(let i=0;i<n;i++)dst.set(larkPoint(...src.subarray(3*i,3*i+3),under[i]),3*i);
const {co}=traceLarkBorder(dst,src,idx);
writeFileSync(process.argv[2]??'/tmp/lark-perimeter.json',JSON.stringify(co));
