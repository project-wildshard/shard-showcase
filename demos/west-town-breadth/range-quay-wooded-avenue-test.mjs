import assert from 'node:assert/strict';
import * as T from 'three';
import {buildRangeQuayWoodedAvenue} from './range-quay-wooded-avenue.mjs';
import {resolveWildshardWorkingDistricts} from './wildshard-working-district-presets.mjs';
const scene=new T.Scene(),base=new T.Group();scene.add(base);
const m=new T.Mesh(new T.PlaneGeometry(240,240).rotateX(-Math.PI/2));m.name='WIP_precinct_ground';base.add(m);
const obstacle=new T.Mesh(new T.BoxGeometry(6,3,8));obstacle.position.set(-53,1.5,82);base.add(obstacle);
const authoredRoad=(x,z)=>.07+.023*Math.sin(x*.71+z*.21);
const before=m.geometry,tree=buildRangeQuayWoodedAvenue(scene,base,authoredRoad);
assert(tree.receipt.newTreeCount>=43&&tree.receipt.groundProbes>=301&&tree.receipt.occupancyRays>0);
assert.equal(tree.receipt.addedColliders,0);
assert(tree.receipt.minOriginalRoadAxisReserve>=8);
assert.equal(m.geometry,before);
assert.equal(tree.root.children.length,3);
assert(tree.root.children.every(o=>o.material.vertexColors&&o.geometry.attributes.position.count>0));
tree.toggle(false);assert.equal(tree.root.visible,false);tree.toggle(true);assert.equal(tree.root.visible,true);
const p=resolveWildshardWorkingDistricts('?preset=wildshard-watercourt-to-range');
assert.equal(p.get('preset'),'civic-watercourse');
for(const k of ['range-south-escarpment','range-quay-wooded-avenue','working-watercourt','watercourt-covered-quays'])assert(p.has(k));
console.log(JSON.stringify(tree.receipt));

// Verify physical leaf and branch geometry separately from the center/radius reserve.
function nearestRoad(root){
 let reserve=Infinity;
 for(const o of root.children){
  const p=o.geometry.attributes.position;
  for(let k=0;k<p.count;k++)reserve=Math.min(reserve,Math.abs(p.getX(k)+36));
 }
 return reserve;
}
assert(nearestRoad(tree.root)>6.5);
const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');
const {readFile}=await import('node:fs/promises');
globalThis.self??=globalThis;
globalThis.createImageBitmap??=(async()=>({width:1,height:1,close(){}}));
globalThis.ProgressEvent??=class ProgressEvent{constructor(kind,v){this.type=kind;Object.assign(this,v);}};
const glb=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const native=(await new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength),'')).scene;
const source=new T.Scene();source.add(native);source.updateMatrixWorld(true);
const candidates=[],ray=new T.Raycaster(new T.Vector3(0,.63,0),new T.Vector3(0,-1,0),0,1.0);
native.traverse(o=>{if(o.isMesh)candidates.push([o,new T.Box3().setFromObject(o)]);});
const floorY=(x,z)=>{
 ray.ray.origin.set(x,.63,z);
 return ray.intersectObjects(candidates.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([o])=>o),false)[0]?.point.y??null;
};
const authored=buildRangeQuayWoodedAvenue(source,native,floorY);
assert(nearestRoad(authored.root)>6.50);
console.log(JSON.stringify({nativeFixture:authored.receipt,actualNearestRoad:nearestRoad(authored.root)}));
