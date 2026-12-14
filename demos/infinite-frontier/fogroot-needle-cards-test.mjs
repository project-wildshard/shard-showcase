import assert from 'node:assert/strict';
import {Matrix4} from 'three';
import {composeNeedleSheet} from './fogroot-needle-cards.mjs';
import {rootedFogroot} from './fogroot-canopy.mjs';
import {NEAR} from './world.mjs';
const a=composeNeedleSheet(),b=composeNeedleSheet();
assert.deepEqual(a.image.data,b.image.data);
const n=a.image.width*a.image.height;
let drawn=0,clear=0;
for(let i=0;i<n;i++){
 const v=a.image.data[i*4+3];if(v>121)drawn++;if(v===0)clear++;
}
assert(drawn>n*.20&&drawn<n*.71&&clear>n*.15);
const main=rootedFogroot(4,14,NEAR,0),far=rootedFogroot(4,13,NEAR,1),M=new Matrix4();
let cards=0,triangles=0;
for(const lot of [main,far])for(const m of lot.root.children)if(m.material.map){
 assert(m.material.alphaTest>0&&m.material.map.isDataTexture&&m.geometry.attributes.uv);
 m.getMatrixAt(0,M);assert(M.elements.every(Number.isFinite));
 cards+=m.count;triangles+=m.geometry.index.count*m.count/3;
}
assert(cards>70&&triangles<80000);
console.log(JSON.stringify({textureTexels:n,opaqueNeedleCoverage:drawn/n,transparentTexels:clear,canopyInstances:cards,canopyCardTriangles:triangles,source:'procedural raster needle strokes'}));
