import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildArrivalExchangeCanopies} from './arrival-exchange-canopies.mjs';
globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-tex',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const rawLots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const lots=Array.isArray(rawLots)?rawLots:rawLots.lots;
const scene=new T.Scene();scene.add(base);scene.updateMatrixWorld(true);
const native=[],refs=new Map();
base.traverse(o=>{if(o.isMesh){native.push(o);refs.set(o,[o.geometry,o.material,o.visible,o.matrixWorld.elements.slice()]);}});
const result=buildArrivalExchangeCanopies({base,scene,lots});
scene.updateMatrixWorld(true);
const zip=scene.getObjectByName('Zip House copper weather wing'),exchange=scene.getObjectByName('Exchange northwest ledger gallery');
assert(zip&&exchange&&result.visibleOnly&&!result.originalRoutesChanged);
assert.equal(result.zip.roofPanels,324);assert.equal(result.zip.padRibs,9);
assert.equal(result.exchange.roofPanels,105);
const ray=new T.Raycaster(),v=(...p)=>new T.Vector3(...p),ax=v(1,0,0),az=v(0,0,1),ay=v(0,1,0);
const clear=(p,dir,far,o)=>{
 ray.set(v(...p),dir);ray.far=far;assert.equal(ray.intersectObject(o,true).length,0,JSON.stringify(p));
};
const deckClear=[],northClear=[],zipSupport=[],exchangeSupport=[],roofHeights=[];
for(let z=-19.34;z<=-13.68;z+=.15)for(const y of [12.34,12.52,12.78,13.24,13.70,14.12,14.55]){
 clear([-124.32,y,z],ax,18.70,zip);deckClear.push([z,y]);
}
for(let x=-124;x<=-105.85;x+=.35)for(const z of [-25.70,-24.5,-23.15,-22.10,-21.50]){
 clear([x,12.39,z],ay,1.97,zip);deckClear.push([x,z]);
}
for(let x=-92;x<=-85.2;x+=.27)for(const y of [.24,.85,1.7,2.36,2.94,3.57,4.03]){
 clear([x,y,17.6],az,3.91,exchange);northClear.push([x,y]);
}
// Bearing points: require existing solid north face behind the seam.
for(const x of result.zip.ties){
 ray.set(v(x,11.35,-27.5),az);ray.far=1.85;
 const h=ray.intersectObjects(native,false).find(h=>Math.abs(h.point.z+26)<.18);
 assert(h,JSON.stringify(['zip-support',x]));zipSupport.push([x,+h.point.z.toFixed(4)]);
}
for(const u of [.20,1.15,2.16,3.17,4.12]){
 ray.set(v(-90.88+u,4.55,19.5),az);ray.far=2.12;
 const h=ray.intersectObjects(native,false).find(h=>Math.abs(h.point.z-21)<.41);
 if(h)exchangeSupport.push([+(-90.88+u).toFixed(3),+h.point.z.toFixed(4)]);
}
assert(exchangeSupport.length>=3,JSON.stringify(exchangeSupport));
for(const [o,samples] of [[zip,[[-120.7,-24.84],[-116.2,-22.32],[-112.15,-23.60]]],
 [exchange,[[-90.37,20.3],[-88.86,20.21],[-87.17,20.69]]]]){
 for(const [x,z] of samples){
  ray.set(v(x,18,z),v(0,-1,0));ray.far=18;
  const hit=ray.intersectObject(o,true)[0];assert(hit,JSON.stringify([x,z]));
  assert(hit.point.y>(o===zip?14.9:6.35));roofHeights.push([x,z,+hit.point.y.toFixed(4)]);
 }
}
// Check individual transformed cable triangles; its full 97 m box crosses
// the wing's X interval even though the cable itself is never there.
const cable=native.find(o=>o.name.includes('illustrative_cable'));
assert(cable);
const g=cable.geometry,p0=g.getAttribute('position'),ix=g.index;
const wing=new T.Box3(v(-121.78,10.69,-26.53),v(-111.16,16.37,-21.27));
const tri=new T.Triangle();let cableTriangles=0;
for(let i=0,n=ix?ix.count:p0.count;i<n;i+=3){
 [tri.a,tri.b,tri.c].forEach((a,j)=>a.fromBufferAttribute(p0,ix?ix.getX(i+j):i+j).applyMatrix4(cable.matrixWorld));
 assert(!wing.intersectsTriangle(tri));
 cableTriangles++;
}
ray.set(v(-96,.63,17),v(0,-1,0));ray.far=1.;
const exchangeCam=ray.intersectObjects(native,false)[0];
assert(exchangeCam&&Math.abs(1.77-exchangeCam.point.y-1.7)<.11);
// Check source collision and rendering bounds were not edited or displaced.
for(const [o,[g,m,visible,world]] of refs){
 assert.equal(o.geometry,g);assert.equal(o.material,m);assert.equal(o.visible,visible);assert.deepEqual(o.matrixWorld.elements,world);
}
console.log(JSON.stringify({result,deckAndArrivalClear:deckClear.length,northStreetClear:northClear.length,zipSupport,exchangeSupport,roofHeights,cableTriangles,exchangeCameraGround:+exchangeCam.point.y.toFixed(4)}));
