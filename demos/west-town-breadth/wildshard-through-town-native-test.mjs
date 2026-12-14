import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {planWestToShardbreakPrologue} from './west-to-shardbreak-prologue.mjs';
import {renovateWestArrival} from './west-arrival.mjs';
// Geometry-only load. Use GLTFLoader's unmodified triangles and transforms.
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}});
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
const buffer=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const source=await new GLTFLoader().parseAsync(buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.byteLength),'');
const scene=new T.Scene(),base=source.scene;scene.add(base);scene.updateMatrixWorld(true);
const floor=[];
base.traverse(o=>{
 if(!o.isMesh)return;
 if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
 const q=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
 if(q.max.x>=-132. && q.min.x<=-23 && q.max.z>=-9&&q.min.z<=9&&q.max.y>=-.371&&q.min.y<=.631)floor.push([o,q]);
});
const caster=new T.Raycaster(),down=new T.Vector3(0,-1,0);
const floorY=(x,z)=>{
 caster.set(new T.Vector3(x,.63,z),down);caster.far=1;
 const nearby=floor.filter(([,b])=>x>=b.min.x-.0003&&x<=b.max.x+.0003&&z>=b.min.z-.0003&&z<=b.max.z+.0003);
 return caster.intersectObjects(nearby.map(([o])=>o),false)[0]?.point.y??null;
};
renovateWestArrival({scene,base,floorY});
import {throughTownExperience} from './wildshard-through-town-play.mjs';
import {stepNativeWalk} from './watercourt-walk.mjs';
import {terrain} from '../east-gate-verge/terrain.mjs';
import {makeEastTerrainProbe} from './east-terrain-probe.mjs';
const eastTerrain=terrain();
eastTerrain.rotation.y=-Math.PI/2;eastTerrain.position.y=-.014;eastTerrain.name='Exact East donor floor';
scene.add(eastTerrain);
const rawEast=makeEastTerrainProbe(eastTerrain,[2.85,94,-7,7]);
const east=(x,z)=>{const q=rawEast(x,z);return Number.isFinite(q)&&q>=-.09&&q<=.47?q:null;};
const e=throughTownExperience(scene,floorY,east,{totalTourMeters:229.15});
const recover=()=>{throw Error('Native path required invalid recovery');};
let state=e.origin,steps=0,walkMeters=0;
for(const [x,z] of [[-117,.21],[-96.8,.42],[-82.4,.37],[-68.3,.32],[-53.1,.5],[-44.8,.68],[-40.3,1.17],[-38.75,3.78],
 [-35.7,5.25],[-31.93,5.25],[-28.75,3.675],[-25.5,.35],[-16.3,.12],[-8.6,.1],[-2.9,.72],[2.95,1.14],[7.78,1.35],[42,.62],[92.6,.53]]){
 let stale=0,budget=0;while(Math.hypot(x-state.x,z-state.z)>.122){
  if(++budget>1500)throw Error("Too many directed steps for "+[x,z]);const yaw=Math.atan2(x-state.x,z-state.z);
  const turn=Math.atan2(Math.sin(yaw-state.yaw),Math.cos(yaw-state.yaw));
  const m=stepNativeWalk(state,{forward:true,fast:true,dx:turn/.0042},.025,e.surface,recover);
  const dist=Math.hypot(m.x-state.x,m.z-state.z);assert(dist<.115);
  walkMeters+=dist;
  if(dist<.01)stale++;
  if(stale>20)throw Error('Original native donor collision at '+JSON.stringify(m)+' aiming at '+[x,z]);
  state=m;steps++;
 }
}
assert(state.x>92.4&&state.x<93.25&&steps>2010&&walkMeters>222&&e.proof.originalMeshes>20);
console.log(JSON.stringify({exactWestMesh:true,exactEastNativeDonor:true,measurements:e.proof,solverSteps:steps,walkMeters:+walkMeters.toFixed(2),end:state, browserKeyInput:false},null,2));
