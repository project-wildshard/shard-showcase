import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Box3, Vector3, AnimationMixer} from '../../forge-yard/node_modules/three/build/three.module.js';
import {GLTFLoader} from '../../forge-yard/node_modules/three/examples/jsm/loaders/GLTFLoader.js';
const bytes=await readFile(process.argv[2]);
const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const names=Object.fromEntries(gltf.animations.map(clip=>[clip.name,clip]));
assert.equal(gltf.animations.length,8);
for (const subset of ['Closed Guard','Stalk','Planted Strike and Return','Bellows Break','Hit','Defeat','Step Turn L','Step Turn R'])
 assert.ok(names['Executioner '+subset],subset);
const meshCount={mesh:0,triangles:0,colorizedMeshes:0};
gltf.scene.traverse(o=>{
 if (!o.isMesh) return;
 meshCount.mesh++;
 const {position,color}=o.geometry.attributes;
 meshCount.triangles+=(o.geometry.index?.count??position.count)/3;
 assert.ok(color, o.name+' must carry procedural surface color');
 assert.equal(color.count,position.count,o.name+' color count');
 meshCount.colorizedMeshes++;
});
assert.ok(meshCount.colorizedMeshes>0);
assert.ok(meshCount.triangles>20000);
const mix=new AnimationMixer(gltf.scene), report={bytes:bytes.length,...meshCount,clips:[]};
for(const clip of gltf.animations){
 mix.stopAllAction();
 mix.clipAction(clip).play();
 const poses=[];
 for(const t of [0,.2,.55,.9]){
  mix.setTime(t*clip.duration);
  gltf.scene.updateMatrixWorld(true);
  const b=new Box3().setFromObject(gltf.scene);
  assert.ok(b.min.toArray().every(Number.isFinite));
  poses.push(b.getSize(new Vector3()).toArray().map(x=>+x.toFixed(4)));
 }
 assert.ok(new Set(poses.map(x=>JSON.stringify(x))).size>1,clip.name+' has no motion');
 report.clips.push({name:clip.name,duration:clip.duration,poses});
}
console.log(JSON.stringify(report,null,2));
