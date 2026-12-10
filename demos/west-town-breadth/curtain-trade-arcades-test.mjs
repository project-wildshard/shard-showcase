import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {rebuildCurtainHouses} from "./curtain-houses.mjs";

globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const n=raw.readUInt32LE(12),asset=JSON.parse(raw.subarray(20,20+n).toString()),bin=raw.subarray(20+n);
// Tests only need the shipped vertex data and donor names, not image decoding.
function dropTexture(a){
 if(Array.isArray(a))return a.forEach(dropTexture);
 if(!a||typeof a!=='object')return;
 for(const k of Object.keys(a))if(/texture$/i.test(k))delete a[k];else dropTexture(a[k]);
}
delete asset.images;delete asset.textures;delete asset.samplers;dropTexture(asset.materials);
const b=Buffer.from(JSON.stringify(asset)),m=(b.length+3)&~3,j=Buffer.alloc(8+m,32);j.writeUInt32LE(m,0);j.writeUInt32LE(0x4e4f534a,4);b.copy(j,8);
const hdr=Buffer.from(raw.subarray(0,12));hdr.writeUInt32LE(12+j.length+bin.length,8);
const base=(await new GLTFLoader().parseAsync(Uint8Array.from(Buffer.concat([hdr,j,bin])).buffer,'')).scene;
base.updateMatrixWorld(true);
const all=[];base.traverse(o=>{if(o.isMesh)all.push(o);});
const ray=new T.Raycaster(),p=new T.Vector3(),down=new T.Vector3(0,-1,0);
function floorY(x,z){
 ray.set(p.set(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(all,false)[0]?.point.y??null;
}
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const originalGeo=all.map(o=>o.geometry);
const floorSites=[[-74,-46.86],[-119.5,46.86],[-75,-74.2],[-120.4,72.8]];
const floorBefore=floorSites.map(k=>floorY(...k));
assert.ok(floorBefore.every(y=>y!==null));
const scene=new T.Scene();
const result=rebuildCurtainHouses({scene,base,lots,floorY,cooperGallery:true,tradeArcades:true});
assert.deepEqual(floorBefore,floorSites.map(k=>floorY(...k)));
assert.ok(all.every((m,i)=>m.geometry===originalGeo[i]));
assert.equal(result.keptDeck.length,1);
const root=scene.children[0];assert.equal(root.children.length,2);scene.updateMatrixWorld(true);
const checks=[];
for(const [i,id] of [16,31].entries()){
 const outside=id===16?'north':'south',face=result.rebuilt[i].faces.find(x=>x.name===outside);
 assert.equal(face.upperArcades.length,3);
 assert.equal(face.deepOpenings,id===16?6:6);
 const lot=lots[id-1],z=id===16?lot.z0+.44:lot.z1-.44,sign=id===16?-1:1,cx=(lot.x0+lot.x1)/2;
 const body=root.children[i],r=new T.Raycaster();
 const fire=(u,h)=>{
  r.set(new T.Vector3(cx+u*sign,h,z+sign*2),new T.Vector3(0,0,-sign));r.far=4;
  const hit=r.intersectObject(body,true)[0];
  assert.ok(hit,[id,u,h]);
  return sign*(z-hit.point.z);
 };
 // The face between the first two apertures stays flush (the supported
 // pier), while the three shutter/recess surfaces are behind the wall.
 const [a,b]=face.upperArcades,between=(a.centre+a.width/2+b.centre-b.width/2)/2;
 assert.ok(fire(between,7.73)<.10);
 const recess=face.upperArcades.map(v=>fire(v.centre,v.sill+1.01));
 assert.ok(recess.every(d=>d>.11&&d<.49),[id,...recess]);
 checks.push({id,outside,apertures:3,depth:recess});
}
console.log(JSON.stringify({checks,keptDeck:result.keptDeck,floorBefore,originalGeometry:true}));
