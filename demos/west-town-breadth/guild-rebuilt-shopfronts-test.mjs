import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {planWestToShardbreakPrologue} from './west-to-shardbreak-prologue.mjs';
import {renovateWestArrival} from './west-arrival.mjs';
// Geometry-only load. Use GLTFLoader's unmodified triangles and transforms.
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}});
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
const buffer=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const source=await new GLTFLoader().parseAsync(buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.byteLength),'');
const scene=new T.Scene(),base=source.scene;scene.add(base);scene.updateMatrixWorld(true);
const floor=[];
base.traverse(o=>{
 if(!o.isMesh)return;
 if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
 const q=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
 if(q.max.x>=-132. && q.min.x<=-23 && q.max.z>=-9&&q.min.z<=9&&q.max.y>=-.371&&q.min.y<=.631)floor.push([o,q]);
});
const caster=new T.Raycaster(),down=new T.Vector3(0,-1,0);
const floorY=(x,z)=>{
 caster.set(new T.Vector3(x,.63,z),down);caster.far=1;
 const nearby=floor.filter(([,b])=>x>=b.min.x-.0003&&x<=b.max.x+.0003&&z>=b.min.z-.0003&&z<=b.max.z+.0003);
 return caster.intersectObjects(nearby.map(([o])=>o),false)[0]?.point.y??null;
};
import {rebuildGuildShopfronts} from './guild-rebuilt-shopfronts.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const current=new Map();
base.traverse(o=>{if(o.isMesh)current.set(o,[o.geometry,o.material,o.visible]);});
const a=rebuildGuildShopfronts(scene,base,lots,floorY);
assert(a.receipt.fronts.length===2&&a.receipt.designedDisplayObjects===72);
assert.equal(a.receipt.fronts.filter(f=>f.streetSupportSamples===14&&f.recessedAlcoves===4&&f.fixtureSeatDepth>.69).length,2);
assert(Array.from(current).every(([o,[g,m,v]])=>o.geometry===g&&o.material===m&&o.visible===v));
let triangles=0, glass=0;
a.root.traverse(n=>{if(n.isMesh){const g=n.geometry;triangles+=(g.index?.count??g.attributes.position.count)/3;if(n.material.transparent)glass++;}});
assert(glass===8&&triangles>6000&&a.receipt.collidersAdded===0);
console.log(JSON.stringify({...a.receipt,triangles,glass}));
const masonry=a.root.getObjectByName('Rebuilt block limestone'), probe=new T.Raycaster();
scene.updateMatrixWorld(true);probe.far=.52;
function facadeHit(x,z,y){
 probe.set(new T.Vector3(x,y,z),new T.Vector3(0,0,Math.sign(z)));
 return probe.intersectObject(masonry,false).length>0;
}
assert(!facadeHit(-68.55,-4.92,1.62),'Rook show window must be open through the ashlar');
assert(facadeHit(-70.35,-4.92,1.62),'Rook side wall must remain solid');
assert(!facadeHit(-60.42,4.92,1.62),'Smith show window must be open through the ashlar');
assert(facadeHit(-58.51,4.92,1.62),'Smith side wall must remain solid');
