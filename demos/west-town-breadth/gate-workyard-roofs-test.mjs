import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {rebuildParkGate} from './rebuilt-block.mjs';
import {rebuildRangeYardHouse} from './range-yard-house.mjs';
import {fitGateWorkyardRoofs} from './gate-workyard-roofs.mjs';
import {poses} from './poses.mjs';
globalThis.self=globalThis;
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
rebuildRangeYardHouse({scene,base,lots,floorY,rangeParkWorkends:true,workyardRoof:true});
rebuildParkGate({scene,base,lots,floorY,fittedRoofs:true,wardCrossRoofs:true,tradeBase:true,parkLaneHouses:true,civicTrading:true,exchangeGallery:true,exchangeGalleryBacking:true,tradeEaveBearings:true,southCourtWorkshops:true,dyeCourtStair:true,exchangeWorkfloor:true,stableParkWorkfloors:true,wardCivicMasses:true,parkHallVaults:true,exchangeEastWorkwall:true,merchantWorkrooms:true,rangeParkWorkends:true,parkTradeRooms:true,parkPotteryFronts:true,exchangeRecords:true});
const fingerprint=o=>[o.visible,o.geometry.uuid,o.matrixWorld.elements.slice()];
const before=meshes.map(fingerprint);
const roofProof=fitGateWorkyardRoofs({scene,lots,floorY});
assert.deepEqual(meshes.map(fingerprint),before);
assert(roofProof.visibleOnly&&!roofProof.collidersChanged);
assert.equal(roofProof.roofs.length,2);
const seats={};
for(const k of (process.argv[2]??'park-in,park-out,range-in,w319-west-gate-outside').split(',')){
 const {eye,aim,f}=poses[k],h=hit(eye[0],eye[2]);
 assert(h&&Math.abs(eye[1]-h.point.y-1.7)<.105,k);
 seats[k]={eye,aim,f,ground:h.point.y,source:h.object.name};
}
const roof=scene.getObjectByName('Park Hall and Range cooperage working shelters');
scene.updateMatrixWorld(true);
const clear=[];
for(const [a,b,c,e] of [[-99.1,-92.2,49.9,59],[-41.5,-31.1,49.7,58.2]]){
 for(let x=a;x<=b;x+=.8)for(let z=c;z<=e;z+=.7){
  ray.set(v.set(x,2.8,z),down);ray.far=3.1;
  assert.equal(ray.intersectObject(roof,true).length,0);
  clear.push([x,z]);
 }
}
console.log(JSON.stringify({roofProof,seats,clearSamples:clear.length},null,2));
