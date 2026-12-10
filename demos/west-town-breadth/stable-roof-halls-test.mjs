import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {drafter} from './rebuilt-block.mjs';
import {rebuildStableRoof,stableRoofDonors} from './stable-roof-halls.mjs';

const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
const {scene:base}=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
base.updateMatrixWorld(true);
const previous=[],stableSigns=[];
base.traverse(o=>{if(o.isMesh){previous.push([o,o.geometry,o.visible]);if(/(?:North_stable_sign|North_stable_lettering|West_stable_sign|West_entrance_lettering)/.test(o.name))stableSigns.push(o);}});
const donorSet=new Set(stableRoofDonors(base)),d=drafter(),proof=rebuildStableRoof(d,base),scene=new T.Group();
d.attach(scene);scene.updateMatrixWorld(true);
assert.equal(donorSet.size,52);
assert(previous.every(([o,g,v])=>o.geometry===g&&o.visible===(donorSet.has(o)?false:v)));
assert.equal(stableSigns.length,4);assert(stableSigns.every(o=>o.visible));
const box=new T.Box3().setFromObject(scene,true);
assert(box.min.x>=-28.11&&box.max.x<=-9.89&&box.min.y>5.14&&box.max.y<8.57&&box.min.z>=-56.1&&box.max.z<=-37.8,JSON.stringify([box.min.toArray(),box.max.toArray()]));
const ray=new T.Raycaster();let watertight=0,signControls=0,gableControls=0;
for(const x of [-27.82,-26.7,-25.8,-24.3,-23.16,-20.67,-19.09,-18.91,-17.33,-14.6,-11.11,-10.14])for(let j=0;j<32;j++){
 const z=-55.96+j*17.9/31;
 ray.set(new T.Vector3(x,9,z),new T.Vector3(0,-1,0));
 const y=ray.intersectObject(scene,true)[0]?.point.y;
 const expected=8.35-Math.abs(x+19)*2.65/8.95;
 assert(y!==undefined&&y>=expected-.001&&y<expected+.175,[x,z,y]);watertight++;
}
for(const x of [-21.9,-20.25,-19.04,-17.95,-16.1])for(const y of [5.65,5.86,6.2,6.46]){
 ray.set(new T.Vector3(x,y,-57),new T.Vector3(0,0,1));
 const front=ray.intersectObjects(stableSigns,false)[0]?.distance,roof=ray.intersectObject(scene,true)[0]?.distance;
 assert(front!==undefined&&(roof===undefined||roof>front),[x,y,front,roof]);signControls++;
}
for(const h of [-1,1])for(const x of [-25.44,-23.57,-22.18,-19.38,-16.86,-13.88,-11.57]){
 const y=5.85,from=h===-1?-57:-37;
 ray.set(new T.Vector3(x,y,from),new T.Vector3(0,0,-h));ray.far=2;
 assert(ray.intersectObject(scene,true)[0],[h,x,y]);gableControls++;
}
let soffitCoverage=0;
assert(proof.soffitBoards===204&&proof.arcadeRafters===56);
const soffit=scene.children.find(o=>o.name.endsWith('stableSoffit'));
assert(soffit);
for(const x of [-27.2,-25.5,-22.2,-20.5,-17.8,-16.4,-12.3,-10.88])for(const z of [-55.61,-54.98,-53.23,-51.19,-49.1,-44.1,-38.33]){
 ray.set(new T.Vector3(x,5,z),new T.Vector3(0,1,0));ray.far=4;
 const hit=ray.intersectObject(soffit)[0];
 assert(hit&&hit.point.y>5.25&&hit.point.y<8.13,[x,z,hit?.point.y]);
 soffitCoverage++;
}
console.log(JSON.stringify({panels:proof.panels,seams:proof.seams,soffitBoards:proof.soffitBoards,arcadeRafters:proof.arcadeRafters,soffitCoverage,gables:proof.gables,donors:donorSet.size,signControls,watertight,gableControls,bounds:[box.min.toArray(),box.max.toArray()]},null,2));
