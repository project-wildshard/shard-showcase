import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildGuildMarketStreet} from './guild-market-street.mjs';
globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'tex',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const parsed=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8')),lots=Array.isArray(parsed)?parsed:parsed.lots;
const s=new T.Scene();s.add(base);s.updateMatrixWorld(true);
const candidates=[],refs=new Map(),V=(...p)=>new T.Vector3(...p);
base.traverse(o=>{if(o.isMesh){const b=new T.Box3().setFromObject(o,true);
 refs.set(o,[o.geometry,o.material,o.visible,o.matrixWorld.elements.slice()]);
 if(b.max.x> -117&&b.min.x< -58&&b.max.z>-7&&b.min.z<7&&b.max.y>-.2&&b.min.y<.7)candidates.push([o,b]);
}});
const ray=new T.Raycaster(),down=V(0,-1,0);
const floorY=(x,z)=>{
 ray.set(V(x,.63,z),down);ray.far=.9;
 return ray.intersectObjects(candidates.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([o])=>o),false)[0]?.point.y??null;
};
const v=buildGuildMarketStreet({scene:s,floorY,lots});
assert.equal(v.stalls.length,5);assert(v.leftClearance>=4.24);
assert(v.useNativeRoute&&v.visualOnly);
const market=s.getObjectByName('Guild Market: five working frontages');s.updateMatrixWorld(true);
let rays=0;
for(const z of [-4.17,-3,-.72,0,.72,3,4.17])for(const y of [.16,.62,1.29,1.72,2.15]){
 ray.set(V(-119,y,z),V(1,0,0));ray.far=66;
 assert.equal(ray.intersectObject(market,true).length,0);rays++;
}
for(const [o,[g,m,v,t]] of refs){assert.equal(o.geometry,g);assert.equal(o.material,m);assert.equal(o.visible,v);assert.deepEqual(o.matrixWorld.elements,t);}
console.log(JSON.stringify({receipt:v,longClearanceRays:rays}));
