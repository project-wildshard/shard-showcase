import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {renovateCivicGatehouses} from './civic-gatehouses.mjs';
import {laneLoggias,laneLoggiaCut} from './civic-lane-loggias.mjs';

const r=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=r.buffer.slice(r.byteOffset,r.byteOffset+r.byteLength);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const cfg={crownFinish:true,outerWorkBays:true,rebuildLaneBases:true,watchChambers:true};
async function build(enabled){
  const {scene:base}=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
  base.updateMatrixWorld(true);
  const scene=new T.Group(),native=[];
  base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.geometry.index]);});
  const proof=renovateCivicGatehouses({scene,base,lots,floorY:()=>.07,...cfg,laneLoggiasEnabled:enabled});
  scene.updateMatrixWorld(true);
  assert(native.every(([o,g,i])=>o.geometry===g&&g.index===i));
  return {scene,proof};
}
const before=await build(false),after=await build(true);
for(const k of Object.keys(before.proof))if(!['built','triangles'].includes(k))
  assert.deepEqual(after.proof[k],before.proof[k],k);
const sum=proof=>Object.values(proof.triangles).reduce((a,b)=>a+b,0);
assert(sum(after.proof)-sum(before.proof)<850);
const samples=[], ray=new T.Raycaster();
for(const [i,tower] of after.proof.built.entries()){
  const {id}=tower, l=lots[id-1],old=before.proof.built[i],q=laneLoggias[id],
    face=id===8?'south':'north', handed=id===8?1:-1, x=(l.x0+l.x1)/2,
    z=(id===8?l.z1:l.z0)-.375*handed;
  const shoot=(s,u,y)=>{
    ray.set(new T.Vector3(x+handed*u,y,z+handed*2),new T.Vector3(0,0,-handed));ray.far=3.2;
    return ray.intersectObject(s,true)[0]?.point.z;
  };
  assert(laneLoggiaCut(q).every(([x,y])=>Math.abs(x)<2.38&&y>=3.81&&y<8));
  assert.deepEqual(tower.crownFinish,old.crownFinish);
  for(const [j,f] of tower.faces.entries()){
    if(f.face!==face){assert.deepEqual(f,old.faces[j]); continue;}
    assert(f.laneGallery.setback>.60&&f.laneGallery.projection<.48);
    assert.deepEqual(f.lowerLane,old.faces[j].lowerLane);
  }
  for(const y of [.57,1.57,2.11,2.91,10.31])for(const u of [-2.21,-.52,.85,2.43]){
    const a=shoot(before.scene,u,y),b=shoot(after.scene,u,y);
    if(a==null||b==null)assert.equal(a,b);else assert(Math.abs(a-b)<.002,[id,u,y,a,b]);
  }
  for(const offset of [-.27,.31]){
    const u=q.x+offset,y=q.b+.84;
    const a=(z-shoot(before.scene,u,y))*handed,b=(z-shoot(after.scene,u,y))*handed;
    assert(a<.045&&b>.28&&b<.81,[id,u,y,a,b]);
    samples.push({lot:id,u,y,oldDepth:a,loggiaDepth:b});
  }
}
console.log(JSON.stringify({build:after.proof.built.map(x=>({id:x.id,gallery:x.faces.find(f=>f.laneGallery).laneGallery})),samples,triangleDelta:sum(after.proof)-sum(before.proof),supportCount:after.proof.supportCount,portalRetained:!after.proof.gatePortalChanged},null,2));
