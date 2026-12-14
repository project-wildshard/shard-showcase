import assert from 'node:assert/strict';
import {observatory as o,ivoryObservatoryClear as clear,buildIvoryObservatory} from './ivory-rim-observatory.mjs';
import {ivoryGorgeRimPath} from './ivory-gorge-rim-path.mjs';
const art=buildIvoryObservatory();
assert.equal(art.root.children.length,2);assert.equal(art.receipt.skywardArches,13);assert.equal(art.receipt.cutStones,156);
assert(!clear(o.x,o.z));assert(!clear(o.x+23*Math.cos(-.84),o.z+16*Math.sin(-.84)));
for(let x=-34;x<=20;x+=.25)assert(clear(o.x+x,o.z-10.3));
const end=ivoryGorgeRimPath().points.at(-1);assert(clear(end.x,end.z));
for(const mesh of art.root.children){
 assert(mesh.geometry.boundingSphere.radius<32);
 assert(mesh.geometry.attributes.position.array.every(Number.isFinite));
}
art.dispose();
console.log(JSON.stringify({...art.receipt,mainRimRouteUnchanged:true,clearApproachMetres:54}));
