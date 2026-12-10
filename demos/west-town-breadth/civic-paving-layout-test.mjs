import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {civicLayout,area} from './civic-paving-layout.mjs';
import {fitCivicSquare} from './civic-square.mjs';

const buf=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength);
const {scene:base}=await new GLTFLoader().register(()=>({name:'stub',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
base.updateMatrixWorld(true);
const stock=[];base.traverse(o=>{if(o.isMesh)stock.push([o,o.geometry,o.geometry.index]);});
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0);
function nativeFloor(x,z){
 ray.set(new T.Vector3(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(stock.map(v=>v[0]),false)[0]?.point.y??null;
}
const baseline=fitCivicSquare({scene:new T.Group(),base,floorY:()=>.07});
const group=new T.Group();
const result=fitCivicSquare({scene:group,base,floorY:()=>.07,newLayout:true});
assert(stock.every(([o,g,i])=>o.geometry===g&&g.index===i));
assert.equal(result.draws,1);assert.equal(result.missing,0);assert(result.maxLift<=.044);
assert(result.triangles<baseline.triangles*1.5);
assert.deepEqual(result.plinthBounds,baseline.plinthBounds);
assert.equal(result.triangles-result.groundTriangles,baseline.triangles-baseline.groundTriangles);
let cells=0,matched=0;const probes=[];
for(const [i,f] of result.faces.entries()){
 const s=baseline.faces[i];
 if(!f.layout){assert.deepEqual(f,s);continue;}
 assert.deepEqual(f.bounds,s.bounds);
 const [a,b,c,d]=f.bounds, plan=civicLayout(f.id,f.bounds);
 const total=plan.cells.reduce((n,p)=>n+area(p.poly),0);
 assert(total/((b-a)*(d-c))>.98&&total/((b-a)*(d-c))<=1.00001,f);
 for(const {poly} of plan.cells)assert(poly.every(([x,z])=>x>=a-1e-8&&x<=b+1e-8&&z>=c-1e-8&&z<=d+1e-8));
 for(const fx of [.15,.39,.66,.87])for(const fz of [.22,.68]){
  const x=a+(b-a)*fx,z=c+(d-c)*fz,y=nativeFloor(x,z);
  assert(y!==null&&y>-.08&&y<.20,[f.id,x,y,z]);probes.push({zone:f.id,x,y,z});
 }
 cells+=f.stones;matched++;
}
assert.equal(matched,6);
console.log(JSON.stringify({zones:result.faces.filter(x=>x.layout),totalCells:cells,probes,
 baselineTriangles:baseline.triangles,nextTriangles:result.triangles,visualOnly:result.visualOnly},null,2));
