import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {drafter,frontWall,prism,surf} from './rebuilt-block.mjs';
import {dyeWorkhouseWest,dryingLoftCut} from './park-workshop-returns.mjs';
import {parkNorthWorkroom} from './park-north-workrooms.mjs';
import {laneChamfer} from './park-lane-massing.mjs';

const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const transform=new T.Matrix4();
const w28=lots[27].z1-lots[27].z0-.80;
const west=drafter(),westG=new T.Group();
const check=dyeWorkhouseWest({d:west,t:transform,w:w28,h:lots[27].h,prism,surf});
const westTriangles=west.attach(westG);
westG.updateMatrixWorld(true);
const wb=new T.Box3().setFromObject(westG);
assert(wb.min.x>-6.102&&wb.max.x<6.102);
assert(wb.min.y>=-.001&&wb.max.y<=9.001);
assert(wb.max.z<=.202&&wb.min.z>=-.621&&check.stoneBlocks>120);
const ray=(g,x,y)=>new T.Raycaster(new T.Vector3(x,y,1),new T.Vector3(0,0,-1)).intersectObject(g,true)[0]?.point.z;
for(const poly of [...check.groundVents,...check.upperVents]){
 const x=(poly[0][0]+poly[1][0])/2,y=(poly[0][1]+poly[3][1])/2;
 assert(ray(westG,x,y)<-.18,[x,y,ray(westG,x,y)]);
}
const w=lots[29].x1-lots[29].x0-.8,h=lots[29].h;
const s={id:30,front:-1,wall:'#9d9d86',base:'#8a8877',oak:'#45483a',trim:'#a99b87',door:'#6b5442',sets:[4.11,6.66,9.12],bay:4};
function panel(dryingLoft){
 const d=drafter(),g=new T.Group();
 const o=parkNorthWorkroom({d,t:transform,w,h,s,frontWall,prism,surf,dryingLoft});
 const triangles=d.attach(g);
 g.updateMatrixWorld(true);
 return {o,triangles,g};
}
const orig=panel(false),updated=panel(true);
assert.equal(orig.o.sashOpenings,updated.o.sashOpenings);
for(const y of [.30,1.66,2.30,3.10,5.42,6.89])for(const x of [-4.04,-.44,0,1.78,4.19]){
 assert.equal(ray(orig.g,x,y),ray(updated.g,x,y),[x,y]);
}
assert(ray(updated.g,-2.55,9.21)<-.27);
assert(ray(orig.g,-2.55,9.21)>-.010);
const chamfer=laneChamfer(lots[29]),mt=new T.Matrix4().makeRotationY(Math.PI).setPosition((lots[29].x0+lots[29].x1)/2,0,lots[29].z0+.40);
assert(dryingLoftCut.every(([u,y])=>{
 const p=new T.Vector3(u,y,0).applyMatrix4(mt);
 return chamfer.signed(p.x,p.y,p.z)>.35;
}));
console.log(JSON.stringify({west:{check,westTriangles,renderBounds:[wb.min.toArray(),wb.max.toArray()]},north:{receipt:updated.o,triangles:updated.triangles}},null,2));
