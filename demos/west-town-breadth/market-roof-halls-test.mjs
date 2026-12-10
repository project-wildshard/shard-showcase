import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {buildMarketRoofHall,fitGuildRoofHall} from './market-roof-halls.mjs';
import {drafter,tag} from './rebuilt-block.mjs';
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'mock-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
base.updateMatrixWorld(true);
const snapshot=[];
base.traverse(o=>{if(o.isMesh)snapshot.push([o,o.geometry,o.visible,tag(o,base)]);});
const guild=new T.Group(),clay=new T.Group();
const a=fitGuildRoofHall({scene:guild,base,lot:lots[23]});
assert.equal(a.edits.length,2);
assert(a.edits.some(e=>e.cuts>=4));
assert(snapshot.every(([o,g,v,id])=>id===24||o.geometry===g&&o.visible===v));
assert.equal(snapshot.filter(([o,g,v])=>o.geometry!==g||o.visible!==v).length,2);
const d=drafter(),q=lots[24];
const b=buildMarketRoofHall(d,new T.Matrix4().makeTranslation((q.x0+q.x1)/2,0,(q.z0+q.z1)/2),25,q.x1-q.x0-.88,q.z1-q.z0-.88);
d.attach(clay);
const ray=new T.Raycaster();let roofRays=0;
for(const [group,lot,p,rotated] of [[guild,lots[23],a,true],[clay,q,b,false]]){
 group.updateMatrixWorld(true);
 const bounds=new T.Box3().setFromObject(group,true);
 assert(bounds.min.x>=lot.x0&&bounds.max.x<=lot.x1&&bounds.min.z>=lot.z0&&bounds.max.z<=lot.z1&&bounds.min.y>8.65&&bounds.max.y>p.ridge);
 const [w,k]=rotated?[...p.span].reverse():p.span;
 const cx=(lot.x0+lot.x1)/2,cz=(lot.z0+lot.z1)/2;
 for(let j=0;j<19;j++)for(let i=0;i<17;i++){
  const x=cx+w*((i+.5)/17-.5),z=cz+k*((j+.5)/19-.5);
  ray.set(new T.Vector3(x,17,z),new T.Vector3(0,-1,0));
  const hits=ray.intersectObject(group,true);
  assert(hits[0]&&hits[0].point.y>9&&hits[0].point.y<14,[p.id,x,z]);roofRays++;
 }
 assert(p.tiles>450);
}
console.log(JSON.stringify({guildEdits:a.edits,roofRays,tileCounts:[a.tiles,b.tiles],unchangedForeignMeshes:snapshot.filter(r=>r[3]!==24).length}));
