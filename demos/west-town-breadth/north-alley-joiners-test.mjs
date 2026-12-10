import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {rebuildMarketServiceElevations} from './market-service-elevations.mjs';
import {rebuildNorthAlleyJoiners} from './north-alley-joiners.mjs';

const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const loader=new GLTFLoader().register(()=>({name:'geometry-only',loadTexture:()=>Promise.resolve(new T.Texture())}));
const {scene:base}=await loader.parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
const scene=new T.Scene();scene.add(base);scene.updateMatrixWorld(true);
const floorRay=new T.Raycaster(),down=new T.Vector3(0,-1,0);
const parts=[];base.traverse(o=>{if(o.isMesh)parts.push(o);});
const floorY=(x,z)=>{
 floorRay.set(new T.Vector3(x,.63,z),down);floorRay.far=1;
 return floorRay.intersectObjects(parts,false)[0]?.point.y??null;
};
rebuildMarketServiceElevations({scene,base,lots,floorY,arcadeHall:true});
 base.traverse(o=>{if(o.isMesh&&o.name.startsWith('LOT_24_house')&&/^W0b (lime|trim|stone)$/.test(o.material.name)){o.material=o.material.clone();o.material.name+=' · Existing staged weathering';}});
const proof=rebuildNorthAlleyJoiners({scene,base,lots,floorY});
assert.equal(proof.cut.clippedMainTriangles,2);
assert.ok(proof.cut.retainedDoorTriangles>=6);
assert.ok(proof.authored.foundationStones>=40);
assert.equal(proof.authored.apertures,6);
scene.updateMatrixWorld(true);
const root=scene.getObjectByName('North Back Alley joinery front with canted working loft');
const ray=new T.Raycaster();
function hit(x,y,m=null){
 ray.set(new T.Vector3(x,y,-32.3),new T.Vector3(0,0,1));ray.far=1.7;
 return ray.intersectObject(root,true).find(x=>!m||x.object.name.endsWith(m))?.point.z??null;
}
for(const x of [-59.26,-60.62,-61.69]){
 assert.equal(hit(x,4.27,'plaster'),null);
 assert.notEqual(hit(x,4.27,'glazedLoft'),null);
}
assert.ok(Math.abs(hit(-60.5,3.19,'plaster')+31.585)<.0001);
assert.equal(hit(-60.5,1.25,'plaster'),null);
const bounds=new T.Box3().setFromObject(root,true);
assert.ok(bounds.min.z>=-32&&bounds.max.y<=9.01);
console.log(JSON.stringify({...proof,meshBounds:[bounds.min.toArray(),bounds.max.toArray()]},null,2));
