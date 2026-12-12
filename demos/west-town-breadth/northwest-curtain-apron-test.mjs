import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {buildNorthwestCurtainApron,terminal} from './northwest-curtain-apron.mjs';
import {poses} from './poses.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const source=[],root=new T.Group(),ray=new T.Raycaster(),V=(...p)=>new T.Vector3(...p);
base.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh)source.push({o,index:o.geometry.index,geometry:o.geometry,visible:o.visible});});
const native=source.map(x=>x.o),wall=base.getObjectByName(terminal.donor);
function hit(objects,p,d,far=15,recursive=false){
 ray.set(p,d);ray.far=far;return ray.intersectObjects(objects,recursive)[0]??null;
}
const down=V(0,-1,0),west=V(-1,0,0);
const floor=(x,z)=>hit(native,V(x,.63,z),down,1)?.point.y??null;
const proof=buildNorthwestCurtainApron({scene:root,base,floorY:floor});
assert(source.every(({o,index,geometry,visible})=>o.geometry===geometry&&o.geometry.index===index&&o.visible===visible));
root.updateMatrixWorld(true);
const expected=['limestone','road'],pieces={};
for(const o of root.children[0].children){
 const key=o.name.match(/Rebuilt block (.*)$/)?.[1];assert(expected.includes(key));
 const box=new T.Box3().setFromObject(o,true);
 pieces[key]={min:box.min.toArray(),max:box.max.toArray()};
 if(key==='road'){
  assert(box.max.x< -126.389&&box.max.z< -45.72);
  const a=o.geometry.attributes.position;
  for(let i=0;i<a.count;i++){
   const g=floor(a.getX(i),a.getZ(i));
   assert(g!==null&&a.getY(i)-g>.023&&a.getY(i)-g<.031);
  }
 }else assert(box.max.x<=-126.924&&box.max.y<4.81&&box.min.x> -127.45);
}
assert.equal(Object.keys(pieces).length,2);
let clear=0,closed=0;
for(let z=-48.32;z<-45.60;z+=.137)for(const y of [.06,.27,.53,.88,1.14,1.5,1.72,2.17,2.52,2.84]){
 assert.equal(hit([root],V(-126.89,y,z),V(1,0,0),8,true),null);
 const h=hit([wall],V(-126.89,y,z),west,2);
 assert(h?.object===wall);
 clear++;closed++;
}
const middle=hit([root],V(-124,1.73,terminal.z),west,4,true),jamb=hit([root],V(-124,1.73,terminal.z+1.14),west,4,true);
assert(middle&&jamb&&jamb.point.x-middle.point.x>.25,JSON.stringify({recess:middle?.point.x,rim:jamb?.point.x}));
const keys=['w314-northwest-curtain-end','w290-10-south','weak-lanes-11-south','west-lane-house11','w278-25-south-east'];
const seats=Object.fromEntries(keys.map(k=>{
 const p=poses[k],g=floor(p.eye[0],p.eye[2]);
 assert(g!==null&&Math.abs(p.eye[1]-g-1.7)<.003,JSON.stringify({k,g,p}));
 return [k,{eye:p.eye,ground:g}];
}));
let seatFirstHits=0;
const eye=V(...poses[keys[0]].eye);
for(let z=-47.96;z<-45.76;z+=.24)for(const y of [.45,1.26,2.28,3.47]){
 const target=V(terminal.x,y,z),h=hit(native,eye,target.clone().sub(eye).normalize(),10);
 assert(h?.object===wall,JSON.stringify({z,y,hit:h?.object.name}));
 seatFirstHits++;
}
console.log(JSON.stringify({nativeMeshes:source.length,closedWallRays:closed,laneClearanceRays:clear,seatFirstHits,recessDepth:jamb.point.x-middle.point.x,pieces,seats,proof},null,2));
