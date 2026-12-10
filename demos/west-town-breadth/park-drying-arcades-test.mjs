import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,prism} from './rebuilt-block.mjs';
import {laneChamfer} from './park-lane-massing.mjs';
import {buildParkSouthWeatherRoof,buildParkCornerBinder} from './park-drying-arcades.mjs';
const buf=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:base}=await new GLTFLoader().register(()=>({name:'local-test-map',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
base.updateMatrixWorld(true);
const original=[];base.traverse(o=>{if(o.isMesh)original.push([o,o.geometry,o.material,o.visible]);});
const floor=original.map(q=>q[0]),ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),p0=new T.Vector3();
const floorY=(x,z)=>{ray.set(p0.set(x,.63,z),down);ray.far=1;return ray.intersectObjects(floor,false)[0]?.point.y??null;};
const hall=new T.Group(),corner=new T.Group(),lot=lots[29];
const roof=buildParkSouthWeatherRoof({scene:hall,lot,floorY,drafter,prism});
const d=drafter(),profile=laneChamfer(lot);buildParkCornerBinder({d,shape:profile});d.attach(corner);
assert(original.every(([o,g,m,v])=>o.geometry===g&&o.material===m&&o.visible===v));
let covered=0,entry=0,vent=0;
hall.updateMatrixWorld(true);corner.updateMatrixWorld(true);
const bb=new T.Box3().setFromObject(hall,true);
assert(bb.min.y>=3.23&&bb.max.y<4.56&&bb.max.z<48.36&&bb.min.x>-112.5&&bb.max.x<-100.8,JSON.stringify([bb.min.toArray(),bb.max.toArray()]));
for(const x of [-111.9,-110.64,-108.3,-106.79,-105.82,-103.67,-101.4])for(const z of [47.15,47.38,47.57,47.81,48.04,48.20]){
 ray.set(new T.Vector3(x,7,z),down);ray.far=4;
 const hit=ray.intersectObject(hall,true)[0];
 assert(hit&&hit.point.y>3.69&&hit.point.y<4.53,[x,z,hit?.point?.y]);covered++;
}
for(const x of [-110.4,-108.82,-106.5,-105.19,-103.38])for(const y of [.46,1.1,1.7,2.24,2.7]){
 ray.set(new T.Vector3(x,y,49.2),new T.Vector3(0,0,-1));ray.far=2.10;
 assert(!ray.intersectObject(hall,true).length,[x,y]);entry++;
}
for(const f of [.25,.42,.62,.77])for(const h of [1.44,1.78,2.21,2.57]){
 const a=new T.Vector3(...profile.point(f,h,.79));
 ray.set(a,new T.Vector3(-1,0,1).normalize());ray.far=1.19;
 assert(!ray.intersectObject(corner,true).length,[f,h]);vent++;
}
console.log(JSON.stringify({roofCoverageRays:covered,originalDoorClearanceRays:entry,cornerVentClearanceRays:vent,originalMeshIdentities:original.length,groundSupports:roof.supports.length}));
