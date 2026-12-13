import assert from 'node:assert/strict';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {rebuildParkLaunchWallFacing} from './park-launch-wall-facing.mjs';
globalThis.self=globalThis;
const r=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'survey',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(r.buffer.slice(r.byteOffset,r.byteOffset+r.byteLength),'');
base.updateMatrixWorld(true);
const scene=new T.Scene();scene.add(base);
const source=base.getObjectByName('launch_wall_east_45m_1'),g=source.geometry,m=source.material;
const a=rebuildParkLaunchWallFacing({scene,base});
assert(a.receipt.length===45&&a.receipt.blocks>240&&a.receipt.sceneryOnly);
const p=scene.getObjectByName('Eastern launch wall · inset sandstone courses');
const bounds=new T.Box3().setFromObject(p);
const b=new T.Box3().setFromObject(source,true);
assert(bounds.min.x>=b.min.x&&bounds.max.x<=b.max.x+.0005&&bounds.min.z>=120&&bounds.max.z<=165&&bounds.min.y>=0&&bounds.max.y<=4.5);
a.toggle(false);assert(source.geometry===g&&source.material===m&&!p.visible);
a.toggle(true);assert(source.geometry===g&&source.material!==m&&p.visible);
scene.updateMatrixWorld(true);
const ray=new T.Raycaster();let frontHits=0;
for(let z=121;z<164;z+=.8){
 ray.set(new T.Vector3(-194,2.31,z),new T.Vector3(-1,0,0));
 if(ray.intersectObject(p,true).length)frontHits++;
}
assert(frontHits>=45);
console.log(JSON.stringify({...a.receipt,frontHits,visualBounds:[bounds.min.toArray(),bounds.max.toArray()]}));
