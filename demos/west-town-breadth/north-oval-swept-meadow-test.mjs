import assert from 'node:assert/strict';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
globalThis.self=globalThis;
const p=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const loader=new GLTFLoader().register(()=>({name:'native geometry',loadTexture:()=>Promise.resolve(new T.Texture())}));
const base=(await loader.parseAsync(p.buffer.slice(p.byteOffset,p.byteOffset+p.byteLength),'')).scene;
const scene=new T.Scene();scene.add(base);scene.updateMatrixWorld(true);
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),donors=[];
base.traverse(o=>{if(o.isMesh)donors.push([o,new T.Box3().setFromObject(o)]);});
function floor(x,z){
 ray.set(new T.Vector3(x,.63,z),down);ray.far=1;
 const pick=donors.filter(([,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63&&b.max.y>=-.37).map(([o])=>o);
 return ray.intersectObjects(pick,false)[0]?.point.y??null;
}


import {buildNorthOvalInfieldLandscape} from './north-oval-infield-landscape.mjs';
import {buildSweptNorthMeadow} from './north-oval-swept-meadow.mjs';
const track=base.getObjectByName('479m_oval_actual_geometry');
const turf=base.getObjectByName('WIP_precinct_ground'),original=turf.material,g=turf.geometry,native=track.geometry;
buildNorthOvalInfieldLandscape(scene,base,floor);
const work=buildSweptNorthMeadow(scene,base,floor),q=work.receipt;
assert(q.rootedTufts>=690&&q.drifts>=3&&q.minSignedBoundaryClearance>=9.19);
assert(q.addedColliders===0&&track.geometry===native&&turf.geometry===g);
work.toggle(false);assert.equal(turf.material,original);assert(!work.root.visible);
work.toggle(true);assert.notEqual(turf.material,original);assert(work.root.visible);
console.log(JSON.stringify(q,null,2));
