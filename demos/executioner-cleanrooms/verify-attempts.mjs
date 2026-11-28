import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {AnimationMixer, Vector3} from '../forge-yard/node_modules/three/build/three.module.js';
import {GLTFLoader} from '../forge-yard/node_modules/three/examples/jsm/loaders/GLTFLoader.js';
import {CLEANROOMS} from '../forge-yard/cleanroom-entry.mjs';

const cases=process.argv.length>2?process.argv.slice(2):Object.keys(CLEANROOMS);
const clips=['Closed Guard','Stalk','Planted Strike and Return','Bellows Break','Hit','Defeat','Step Turn L','Step Turn R'];
const reports=[];
for(const id of cases){
 assert(Object.hasOwn(CLEANROOMS,id));
 const raw=await readFile(new URL(id+'/attempt.glb',import.meta.url));
 const gltf=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
 const parsed=gltf.parser.json;
 const pos=createHash('sha256');
 const bones=[];
 const meshes=[];
 gltf.scene.traverse(o=>{
  if(o.isBone)bones.push(o);
  if(o.isMesh){meshes.push(o);pos.update(Buffer.from(o.geometry.attributes.position.array.buffer,o.geometry.attributes.position.array.byteOffset,o.geometry.attributes.position.array.byteLength));}
 });
 assert(meshes.length>8);
 assert(['root','head','footL','footR'].every(n=>gltf.scene.getObjectByName(n)?.isBone));
 assert.equal(gltf.animations.length,8);
 assert.deepEqual(gltf.animations.map(a=>a.name).sort(),clips.map(c=>'Executioner '+c).sort());
 assert(!parsed.cameras&&!parsed.images);
 const rigPrint=createHash('sha256').update(JSON.stringify(bones.map(n=>[n.name,n.position.toArray(),n.quaternion.toArray()]))).digest('hex');
 const points=meshes.map(o=>{o.geometry.computeBoundingBox();return o.geometry.boundingBox.getCenter(new Vector3());});
 function poses(){
  gltf.scene.updateMatrixWorld(true);
  return meshes.map((o,i)=>o.localToWorld(points[i].clone()));
 }
 const m=new AnimationMixer(gltf.scene);
 const moved={};
 for(const name of ['Stalk','Planted Strike and Return','Bellows Break','Defeat','Step Turn R']){
  const a=gltf.animations.find(a=>a.name==='Executioner '+name);assert(a);
  const act=m.clipAction(a);
  act.reset().play();
  m.setTime(.035);
  const x=poses();
  m.setTime(a.duration*.56);
  const y=poses();
  moved[name]=x.filter((v,i)=>v.distanceTo(y[i])>.015).length;
  assert(moved[name]>Math.min(4,meshes.length-1),id+' renders static gear during '+name);
  m.stopAllAction();
 }
 const triangles=meshes.reduce((n,o)=>n+(o.geometry.index?.count??o.geometry.attributes.position.count)/3,0);
 reports.push({id,sha256:createHash('sha256').update(raw).digest('hex'),geometryPositionsSha256:pos.digest('hex'),restRigSha256:rigPrint,
  bytes:raw.length,joints:bones.length,triangles,meshParts:meshes.length,clipCount:8,visiblyMovingMeshCenters:moved});
}
for(const key of ['sha256','geometryPositionsSha256','restRigSha256'])assert.equal(new Set(reports.map(e=>e[key])).size,reports.length);
console.log(JSON.stringify(reports,null,2));
