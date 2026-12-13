import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildNorthCourseGround,ovalSignedRadius} from './north-course-ground.mjs';
globalThis.self=globalThis;
const bytes=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'north-course-real-layout',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
base.updateMatrixWorld(true);const before=new Map();
const track=base.getObjectByName('479m_oval_actual_geometry');const pos=track.geometry.getAttribute('position');let v=new T.Vector3(),observed=new Set();
for(let i=0;i<pos.count;i++){
 v.fromBufferAttribute(pos,i).applyMatrix4(track.matrixWorld);
 const radius=ovalSignedRadius(v.x,v.z);assert(Math.abs(Math.abs(radius)-6)<.015,[v.x,v.z,radius]);observed.add(radius>0?'outer':'inner');
}
assert(observed.size===2);
base.traverse(o=>{if(o.isMesh)before.set(o,[o.geometry,o.material,o.visible]);});
const c=buildNorthCourseGround(base);let n=0;
for(const [o,[g,m,v]] of before){assert(o.geometry===g&&o.visible===v);if(o.material===m)continue;
 const s={vertexShader:'original',fragmentShader:'#include <metalnessmap_fragment>'};o.material.onBeforeCompile(s,undefined);
 assert(s.vertexShader==='original'&&s.fragmentShader.includes('vViewPosition')&&!/^\s*varying /m.test(s.fragmentShader));n++;
}
assert.equal(n,8);c.toggle(false);
for(const [o,[g,m,v]] of before)assert(o.geometry===g&&o.material===m&&o.visible===v);
console.log(JSON.stringify({...c.receipt,nativeBoundaryVertices:pos.count}));
