import assert from 'node:assert/strict';
import {placeAtlasLabel,atlasLabelOverlap,atlasScaleMetres} from './frontier-atlas-label-layout.mjs';
const a=[],first=placeAtlasLabel(a,294,135,22,567,342);
assert(first);
for(let i=0;i<18;i++)placeAtlasLabel(a,293+(i%3)*8,135+Math.floor(i/3)*5,29+9*(i%4),567,342);
assert(a.length>6&&a.length<17);
for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)assert(!atlasLabelOverlap(a[i],a[j]));
const edge=[];assert(placeAtlasLabel(edge,563,337,86,567,342));
assert.equal(placeAtlasLabel([],1,1,999,567,342),null);
console.log(JSON.stringify({placed:a.length,candidates:19,noOverlap:true}));

assert.equal(atlasScaleMetres(4800),1000);
assert.equal(atlasScaleMetres(16000),2000);
assert.equal(atlasScaleMetres(1100000),200000);
assert.equal(atlasScaleMetres(NaN),null);
