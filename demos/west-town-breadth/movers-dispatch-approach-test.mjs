import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {rebuildMoversTrade} from './movers-trade.mjs';
import {buildMoversDispatchFeet,joinMoversDispatchRoad} from './movers-dispatch-approach.mjs';
import {poses} from './poses.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url)),V=(...p)=>new T.Vector3(...p);
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const scene=new T.Scene(),ray=new T.Raycaster(),src=[];scene.add(base);scene.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh)src.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true),o.visible]);});
const floorY=(x,z)=>{
 ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;
 return ray.intersectObjects(src.filter(([, , , b])=>b.min.x<=x&&x<=b.max.x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
};
const trade=rebuildMoversTrade({scene,base,floorY,earthworks:true,refitDispatch:true});
const feet=buildMoversDispatchFeet({scene,base,floorY}),wing=scene.children.at(-1);
const road=joinMoversDispatchRoad(scene);
assert.equal(trade.weighCanopy.dispatch.unchangedFootings,4);
assert(trade.routeSamples===265&&trade.weighCanopy.dispatch.slates===330);
assert(feet.wing.length===2&&feet.wing.every(q=>q.support.length===6));
assert(feet.lamps.length===2&&feet.lamps.every(q=>q.bottom>4.49));
assert(road.donors.length>=4);
const seats={};
for(const k of ['movers-threshold-arch','movers-east-pier-inward','movers-west-pier-from-road','movers-trade-bend','movers-trade-west']){
 const {eye,aim}=poses[k],ground=floorY(eye[0],eye[2]);
 assert(ground!==null&&Math.abs(eye[1]-ground-1.7)<.122,[k,eye,ground]);
 seats[k]={eye,aim,ground};
}
scene.updateMatrixWorld(true);
let clearRays=0;
for(let z=-62;z<=-55.5;z+=.26)for(let x=-100.19;x<=-89.81;x+=.228){
 ray.set(V(x,4.48,z),V(0,-1,0));ray.far=4.53;
 assert.equal(ray.intersectObject(wing,true).length,0,[x,z]);clearRays++;
}
for(const [o,g,m,,visible] of src){assert.equal(o.geometry,g);assert.equal(o.visible,visible);assert.deepEqual(o.matrixWorld.elements,m);}
console.log(JSON.stringify({shed:trade.weighCanopy,feet,road,seats,clearRays,originalGeometryUnchanged:true},null,2));
