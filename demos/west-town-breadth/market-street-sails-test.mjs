import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {renovateMainStreet} from './main-street.mjs';
import {hangMarketStreetSails} from './market-street-sails.mjs';
import {poses} from './poses.mjs';
import {townWalkStops} from './town-walk.mjs';

globalThis.self=globalThis;
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})};
const asset=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(asset.buffer.slice(asset.byteOffset,asset.byteOffset+asset.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const scene=new T.Scene(),meshes=[];scene.add(base);scene.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh)meshes.push(o);});
const ray=new T.Raycaster(),v=new T.Vector3(),down=new T.Vector3(0,-1,0);
const hit=(x,z)=>{
 ray.set(v.set(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(meshes,false)[0];
};
const floorY=(x,z)=>hit(x,z)?.point.y??null;
renovateMainStreet({scene,base,lots,floorY,leaseSides:true,joineryYard:true,weighHouseRear:true,civicRoofSeats:true,marketUpperFronts:true,leaseWest:true,workshopPockets:true,cornerCuts:true,workingCornerBays:true,streetWorkingFronts:true,mercersRainfronts:true,marketLoadingFronts:true,mercerZipWorkwalls:true});
const fingerprint=o=>[o.visible,o.geometry.uuid,o.matrixWorld.elements.slice()];
const before=meshes.map(fingerprint);
const sails=hangMarketStreetSails({scene,lots,floorY});
assert.deepEqual(meshes.map(fingerprint),before);
assert(sails.visualOnly&&!sails.collidersChanged);
assert.equal(sails.streets.length,2);
assert(sails.streets.every(s=>s.floors.length===54&&s.panels.length===2&&s.supports.length===8));
const seats={};
for(const k of (process.argv[2]??'main-north-footway,cross-town-junction,town-park').split(',')){
 const {eye,aim,f}=poses[k]??townWalkStops.find(p=>p.key===k),h=hit(eye[0],eye[2]);
 assert(h&&Math.abs(eye[1]-h.point.y-1.7)<.105,k);
 seats[k]={eye,aim,f,ground:h.point.y,source:h.object.name};
}
const root=scene.getObjectByName('Main Street and Cross Lane tensioned market sails');
scene.updateMatrixWorld(true);
const guarded=[];
for(const {floors} of sails.streets)for(const [x,y,z] of floors){
 ray.set(v.set(x,y+4.14,z),down);ray.far=4.4;
 assert.equal(ray.intersectObject(root,true).length,0);
 guarded.push([x,y,z]);
}
console.log(JSON.stringify({sails,seats,clearSamples:guarded.length},null,2));
