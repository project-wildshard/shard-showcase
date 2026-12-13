import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildNorthCourseStartHall} from './north-course-start-hall.mjs';
globalThis.self=globalThis;
const bytes=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'north-course-start-test',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const scene=new T.Scene();scene.add(base);scene.updateMatrixWorld(true);const saved=new Map();
base.traverse(o=>{if(o.isMesh)saved.set(o,[o.geometry,o.material,o.visible]);});
const hall=buildNorthCourseStartHall({scene,base});
const root=scene.getObjectByName('North course roof, ironwork and timber cabinet of the start hall');scene.updateMatrixWorld(true);
const bb=new T.Box3().setFromObject(root,true);assert(bb.min.y>=6.9491&&bb.max.y>7.52&&bb.max.y<7.62);
let changes=0,retainedSignage=0;
for(const [o,[g,m,v]] of saved){
 assert(o.geometry===g&&o.visible===v);
 if(o.material!==m)changes++;
 if(/^Lap_timer_display_on_gantry_|^One_unsupported_course_loop|^Riding_lap_PB/.test(o.name)){assert(o.material===m);retainedSignage++;}
}
assert.equal(changes,7);assert(retainedSignage>13);hall.toggle(false);
for(const [o,[g,m,v]] of saved)assert(o.geometry===g&&o.material===m&&o.visible===v);
console.log(JSON.stringify({...hall.receipt,retainedSignage}));
