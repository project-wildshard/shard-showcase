import assert from 'node:assert/strict';
import {ochreFold,ochreFoldWeight,ochreFoldHeight,foldLocal,ochreFoldWestRim} from './ochre-fold-field.mjs';
import {groundAtWalk,move,WATER,noise} from './world.mjs';
import {climate} from './frontier-climate.mjs';
const field=[];
const {x,z,rx,rz}=ochreFold;
let min=Infinity,max=-Infinity;
for(let j=-35;j<=35;j++)for(let i=-27;i<=27;i++){
 const u=x+i*28,v=z+j*28,y=groundAtWalk(u,v);
 if(ochreFoldWeight(u,v)>.72){field.push(y);min=Math.min(min,y);max=Math.max(max,y);}
}
assert(field.length>2150&&max-min>120&&min<WATER);
assert.equal(ochreFoldHeight(x-2000,z,66,noise),66);
assert.equal(ochreFoldHeight(x+2000,z,176,noise),176);
assert.equal(climate(x,z).name,'Ochre Fold');
assert(foldLocal(x,z).r===0);
let state={...ochreFoldWestRim,y:groundAtWalk(ochreFoldWestRim.x,ochreFoldWestRim.z),vy:0};
const start=state;
for(let i=0;i<145;i++) state=move(state,{forward:true,fast:false,back:false,left:false,right:false,jump:false},.038,groundAtWalk,()=>true);
const dist=Math.hypot(state.x-start.x,state.z-start.z);assert(dist>39);
console.log(JSON.stringify({fieldSamples:field.length,baseWater:WATER,minTerrain:min,maxRim:max,relief:max-min,walkedPureMetres:dist}));
