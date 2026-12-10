import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {rebuildNorthCourtGranary} from './north-court-granary.mjs';

// Read the actual donor, including Float32 eaves just below 8.99 m.
const glb=readFileSync(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(readFileSync(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const jsonBytes=glb.readUInt32LE(12),start=20+jsonBytes+8;
const doc=JSON.parse(glb.toString('utf8',20,20+jsonBytes));
const source=doc.nodes.find(x=>x.name==='TOWN | LOT 20 house');
function accessor(number){
 const a=doc.accessors[number],v=doc.bufferViews[a.bufferView],src=start+(v.byteOffset??0)+(a.byteOffset??0);
 const fn={5123:'readUInt16LE',5125:'readUInt32LE',5126:'readFloatLE'}[a.componentType];
 const width=a.componentType===5123?2:4,n=(a.type==='VEC3'?3:1)*a.count;
 assert.ok(fn&&!v.byteStride);
 return Array.from({length:n},(_,i)=>glb[fn](src+i*width));
}
const scene=new T.Scene(),base=new T.Group(),lot=new T.Group();lot.name='LOT 20';scene.add(base);base.add(lot);
const donors=doc.meshes[source.mesh].primitives.map(prim=>{
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(accessor(prim.attributes.POSITION),3));
 g.setIndex(accessor(prim.indices));
 const obj=new T.Mesh(g);obj.material.name=doc.materials[prim.material].name;lot.add(obj);return obj;
});
const old=donors.map(o=>o.geometry.index.array.slice());
const result=rebuildNorthCourtGranary({scene,base,lots,floorY:()=>.012});
assert.equal(result.lot,20);
assert.equal(result.retainedRoofTriangles,8);
assert.ok(result.retiredSouthernTriangles>30);
assert.ok(result.arcade.coursing>=100);
assert.equal(result.arcade.openings,5);
assert.equal(result.arcade.loftWidth,6.84);
assert.ok(result.bounds[1][2]<=-36);
assert.equal(result.originalColliderUnchanged,true);
donors.forEach((o,i)=>assert.deepEqual(o.geometry.index.array,old[i]));
scene.updateMatrixWorld(true);
const visible=[];scene.traverseVisible(o=>{if(o.isMesh)visible.push(o);});
for(const [x,y] of [[-72.5,1.31],[-74.48,5.92],[-67.92,1.83]]){
 const ray=new T.Raycaster(new T.Vector3(x,y,-30),new T.Vector3(0,0,-1));
 const hit=ray.intersectObjects(visible,false)[0];
 assert.ok(hit?.object.name==='Rebuilt block oak'&&hit.point.z< -36.475,JSON.stringify([x,y,hit?.object.name,hit?.point.z]));
}
console.log(JSON.stringify(result));
