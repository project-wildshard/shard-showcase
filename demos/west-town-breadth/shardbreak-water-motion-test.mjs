import assert from 'node:assert/strict';
import * as T from 'three';
import {addShardbreakWaterMotion} from './shardbreak-water-motion.mjs';
const scene=new T.Scene(),geo=new T.PlaneGeometry(5,5),m=new T.MeshStandardMaterial();
const names=['Cliff spillway 1','Cliff spillway 2','Water surface triangulated from native terrain contours'];
const meshes=names.map(name=>{const p=new T.Mesh(geo,m);p.name=name;scene.add(p);return p;});
const flow=addShardbreakWaterMotion(scene);const data=[];
for(const p of meshes){
 const shader={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <normal_fragment_maps>\n#include <lights_physical_fragment>',uniforms:{}};
 p.material.onBeforeCompile(shader);
 assert.match(shader.fragmentShader,/eastFlowSeconds/);assert.match(shader.vertexShader,/eastFlowPoint/);data.push(shader);
}
assert.equal(flow.time(3.75),3.75);assert(data.every(s=>s.uniforms.eastFlowSeconds.value===3.75));
flow.toggle(false);assert(meshes.every(x=>x.material===m&&x.geometry===geo));
flow.toggle(true);assert(meshes.every(x=>x.material!==m&&x.geometry===geo));
assert.throws(()=>flow.time(Infinity));assert(flow.receipt.addedDraws===0);
console.log(JSON.stringify(flow.receipt));
