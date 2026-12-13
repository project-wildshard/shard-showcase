import assert from 'node:assert/strict';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildRangeRainGardens} from './range-rain-gardens.mjs';
globalThis.self=globalThis;
const r=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'footprints',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(r.buffer.slice(r.byteOffset,r.byteOffset+r.byteLength),'');
base.updateMatrixWorld(true);
const solids=[],floors=[];
base.traverse(o=>{if(!o.isMesh)return;const b=new T.Box3().setFromObject(o,true);
 if(b.max.x< -62||b.min.x>-15||b.max.z<66||b.min.z>84)return;
 if(b.min.y<.47&&b.max.y>=-.23)floors.push([o,b]);
 const name=o.name+' '+(o.material?.name??'');
 if(/pathstone|pavers|furnish|planting|timber|border|seats|walls and|column|route/i.test(name)&&b.min.y<.95)solids.push([o,b]);
});
const ray=new T.Raycaster(),p=new T.Vector3(),v=new T.Vector3(0,-1,0);
const hit=(list,x,z)=>{
 ray.set(p.set(x,1.45,z),v);ray.far=1.77;
 return ray.intersectObjects(list.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([o])=>o),false)[0];
};
const scene=new T.Scene(),sourceFloors=floors.map(([o])=>[o,o.geometry,o.material,o.visible]);
const g=buildRangeRainGardens({scene,floorY:(x,z)=>hit(floors,x,z)?.point.y??null,conflicts:(x,z)=>!!hit(solids,x,z)});
for(const o of g.root.children.filter(o=>o.name==='Worn ground around the collector')){
 assert(o.geometry.attributes.color.count===o.geometry.attributes.position.count&&o.geometry.attributes.color.itemSize===4);
}
assert(g.receipt.waterScenes===2&&g.receipt.visualOnly&&!g.receipt.originalRoutesChanged);
assert(sourceFloors.every(([o,g,m,v])=>o.geometry===g&&o.material===m&&o.visible===v));
assert(g.receipt.reports.every(r=>r.minimumRouteSetback>=6.55&&r.footprintSamples===135&&r.rushes>=42));
scene.updateMatrixWorld(true);
let probes=0;
for(let x=-42;x<=-30;x+=.38)for(let z=67;z<=82;z+=.72){
 ray.set(p.set(x,2.5,z),v);ray.far=2.96;
 assert(ray.intersectObject(g.root,true).length===0,JSON.stringify({x,z}));probes++;
}
console.log(JSON.stringify({...g.receipt,nativeRoadVolumeProbes:probes}));
