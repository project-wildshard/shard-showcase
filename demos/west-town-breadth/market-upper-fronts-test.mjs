import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {drafter,tag} from './rebuilt-block.mjs';
import {rebuildMarketRoofs} from './market-roofs.mjs';
import {rebuildMarketServiceElevations} from './market-service-elevations.mjs';
import {renovateRookUpperStreet,fitGuildUpperHall,guildUpperCuts} from './market-upper-fronts.mjs';

const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength);
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
base.updateMatrixWorld(true);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const pre=new T.Group(),ground=()=>.07;
rebuildMarketRoofs({scene:pre,base,lots,floorY:ground});
rebuildMarketServiceElevations({scene:pre,base,lots,floorY:ground});
const original=[];base.traverse(o=>{
 if(!o.isMesh)return;
 original.push([o,o.geometry]);
 if(/^W0b lime|^W0b (stone|trim|glass|wood)/i.test(o.material?.name))o.material.name+=' · Surface fabric';
});
const out=new T.Group();
const rook=renovateRookUpperStreet({scene:out,base,lots});
base.updateMatrixWorld(true);out.updateMatrixWorld(true);
const v=new T.Vector3(),ray=new T.Raycaster();
let cut=0, retained=0;
for(const [o,g] of original){
 if(o.geometry===g)continue;
 assert.equal(tag(o,base),1);
 for(const a of ['position','normal','uv']){
  if(g.getAttribute(a))assert.deepEqual(g.getAttribute(a).array,o.geometry.getAttribute(a).array);
 }
 const retainedIndices=new Set();
 for(let k=0;k<o.geometry.index.count;k+=3)retainedIndices.add([0,1,2].map(i=>o.geometry.index.getX(k+i)).join(','));
 for(let k=0;k<g.index.count;k+=3){
  const indices=[0,1,2].map(j=>g.index.getX(k+j));
  if(retainedIndices.has(indices.join(','))){retained++;continue;}
  const meshIsShell=g.getAttribute('position').count===24;
  for(const index of indices){
   v.fromBufferAttribute(g.getAttribute('position'),index).applyMatrix4(o.matrixWorld);
   assert(v.z>=-6.661);
   if(!meshIsShell)assert(v.y>5.71);
  }
  cut++;
 }
}
assert(cut>24&&retained>100&&rook.lowerCount>=2&&rook.slots.length===3);
const origWall=base.getObjectByName('Tinker Rook original lower street wall');
for(const x of [-71.4,-69,-65,-61.2,-57.6])for(const y of [.4,2.4,4.8,5.72]){
 ray.set(new T.Vector3(x,y,-5.6),new T.Vector3(0,0,-1));
 const h=ray.intersectObject(origWall,false)[0];
 assert(Math.abs(h.point.z+6.4)<.0003);
}
const rookSamples=[];
for(const x of [-4.72,-.53,4.40]){
 ray.set(new T.Vector3(-64.5+x,7.26,-5.7),new T.Vector3(0,0,-1));
 const {point}=ray.intersectObject(out,true)[0];
 assert(point.z<-6.55,[x,point.z]);rookSamples.push(point.toArray());
}
const guild=drafter(),hallGroup=new T.Group();
const hall=fitGuildUpperHall({d:guild,t:new T.Matrix4(),w:13.28});
guild.attach(hallGroup);hallGroup.updateMatrixWorld(true);
const guildSamples=[];
for(const p of guildUpperCuts){
 const x=(p[0][0]+p[1][0])/2;
 ray.set(new T.Vector3(x,5.31,1),new T.Vector3(0,0,-1));
 const {point}=ray.intersectObject(hallGroup,true)[0];assert(point.z<-.17);guildSamples.push(point.toArray());
}
assert(hall.streetArchesRetained&&hall.roofUnchanged);
console.log(JSON.stringify({rook,hall,cut,retained,rookSamples,guildSamples},null,2));
