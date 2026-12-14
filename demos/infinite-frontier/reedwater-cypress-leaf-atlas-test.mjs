import assert from 'node:assert/strict';
import {makeCypressLeafAtlas} from './reedwater-cypress-leaf-atlas.mjs';
import {buildCypressBasin} from './reedwater-cypress-look.mjs';
const a=makeCypressLeafAtlas(),b=makeCypressLeafAtlas();
assert(a.coverage>.32&&a.coverage<.43);
assert.deepEqual(a.map.image.data,b.map.image.data);
const mask=a.map.image.data;let zeroes=0,tips=0,stems=0;
for(let v=3;v<mask.length;v+=4){if(mask[v]===0)zeroes++;if(mask[v]>0&&mask[v]<90)tips++;if(mask[v]>200&&mask[v-3]===152)stems++;}
assert(zeroes>10000&&tips>200&&stems>150);
const group=buildCypressBasin(),textures=group.root.children.filter(x=>x.material.map===undefined?false:!!x.material.map);
assert.equal(textures.length,2);
for(const q of textures){
 const uv=q.geometry.attributes.uv;
 assert(uv.count===q.geometry.attributes.position.count);
 let active=0;for(let i=0;i<uv.count;i++)if(uv.getX(i)>0&&uv.getY(i)>.4)active++;
 assert(active>510);
}
console.log(JSON.stringify({coverage:a.coverage,pixels:a.width*a.height,transparentPixels:zeroes,softTips:tips,unchangedTrunks:group.receipt.rootedCypress}));
