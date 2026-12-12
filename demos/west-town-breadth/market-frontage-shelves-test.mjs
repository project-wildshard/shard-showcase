import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {fitMarketFrontageShelves} from './market-frontage-shelves.mjs';
import {poses} from './poses.mjs';
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const review=await readFile(new URL('./review.mjs',import.meta.url),'utf8');
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const scene=new T.Group();scene.add(base);scene.updateMatrixWorld(true);
const native=[];
base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),o.material,o.visible,new T.Box3().setFromObject(o,true)]);});
const ray=new T.Raycaster(), V=(...q)=>new T.Vector3(...q);
function hit(objects,from,dir,far){
 ray.set(V(...from),V(...dir));ray.far=far;
 return ray.intersectObjects(objects,false)[0]??null;
}
const near=(x,z)=>native.filter(([, , , , ,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o);
const floorY=(x,z)=>hit(near(x,z),[x,.63,z],[0,-1,0],.91)?.point.y??null;
const proof=fitMarketFrontageShelves({scene,lots,floorY});scene.updateMatrixWorld(true);
for(const [o,g,m,mat,vis] of native){
 assert.equal(o.geometry,g);assert.equal(o.material,mat);assert.deepEqual(o.matrixWorld.elements,m);assert.equal(o.visible,vis);
}
const art=scene.children.find(o=>o.name==='Paired Market eaves with supported stone aprons');
assert(art&&proof.renderOnly);
assert(proof.paving.every(o=>o.stones>=10&&o.edge>=3));
assert(proof.profiles.every(o=>o.rafters>=4&&o.shingle>=64&&o.lowestY>6.30&&o.projection<.90));
const roofs=art.children.filter(o=>o.name!=='Rebuilt block limestone'),ground=art.children.filter(o=>o.name==='Rebuilt block limestone');
let routes=0,roofFit=0,apronFit=0;
for(let x=-90.2;x<-56.2;x+=.268)for(let z=-7.82;z<4.1;z+=.245){
 const h=hit(art.children,[x,.219,z],[0,1,0],2.45);
 assert.equal(h,null,[x,z,h?.point.toArray()]);routes++;
}
for(const [axis,coord,span,y] of [['x',-72.15,[-11.2,-7.1],8.56],['z',-5.84,[-87.6,-76.3],6.63],['x',-75.01,[-16.9,-7.37],6.64]]){
 for(let p=span[0];p<span[1];p+=.215){
  const x=axis==='x'?coord:p,z=axis==='x'?p:coord;
  const h=hit(roofs,[x,10.2,z],[0,-1,0],4);
  if(h){assert(h.point.y>=y-.19&&h.point.y<=(y>8?9.13:7.25));roofFit++;}
 }
}
for(const o of proof.paving)for(const [x,y,z] of o.ground){
 const h=hit(ground,[x,y+.06,z],[0,-1,0],.071);
 assert(h&&h.point.y>=y&&h.point.y<=y+.045,[o.label,x,y,z,h?.point.toArray()]);
 apronFit++;
}
assert(roofFit>=111,[roofFit]);
assert(apronFit>=31,[apronFit]);
const seats={};
for(const k of ['corner-lot-01-south-west','corner-lot-03-south-east','corner-lot-03-south-west','market-smith-south','w278-25-south-east']){
 const pattern=new RegExp('"'+k+'":(\\{[^\\n]*\\})');
 const found=pattern.exec(review);const seat=found?JSON.parse(found[1]):poses[k];
 const ground=floorY(seat.eye[0],seat.eye[2]);assert(ground!==null&&Math.abs(seat.eye[1]-ground-1.7)<.095,[k,ground,seat]);
 seats[k]={...seat,ground};
}
console.log(JSON.stringify({proof,seats,nativeMeshes:native.length,routes,roofFit,apronFit},null,2));
