import assert from 'node:assert/strict';
import {Float32BufferAttribute} from 'three';
import {terrainTriangles} from './terrain-triangles.mjs';
import {TILE,NEAR,MID,FAR,tileHeight,renderedHeight,hash} from './world.mjs';
let checked=0,maxDifference=0;
for(const [cx,cz] of [[0,-1],[-139,77],[71,-49],[5901,6300]])for(const n of [NEAR,MID,FAR]){
 const slots=[];
 for(let z=0;z<=n;z++)for(let x=0;x<=n;x++)slots.push(x*TILE/n,tileHeight(cx,cz,x,z,n),z*TILE/n);
 const lookup=terrainTriangles(new Float32BufferAttribute(slots,3),cx,cz,n);
 for(let j=0;j<71;j++){
  const x=cx*TILE-9+(j?hash(j,cx+cz)*274:0),z=cz*TILE-9+(j>1?hash(cx-cz,j)*274:274);
  const diff=Math.abs(renderedHeight(cx,cz,x,z,n)-lookup(x,z));
  assert(diff<.000031);
  maxDifference=Math.max(maxDifference,diff);checked++;
 }
}
console.log(JSON.stringify({checked,maxDifference,usesDrawnFloat32Vertices:true}));
