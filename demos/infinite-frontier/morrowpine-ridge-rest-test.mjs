import assert from 'node:assert/strict';
import {move,groundAtWalk} from './world.mjs';
import {headwaterTrailAt} from './morrowpine-headwater-trail-field.mjs';
import {MORROW_RIDGE_REST,ridgeRestEntry,ridgeRestSeat,ridgeRestLocal,ridgeRestFloor,ridgeRestClear,ridgeRestOn} from './morrowpine-ridge-rest-field.mjs';
import {buildRidgeRest} from './morrowpine-ridge-rest.mjs';
const e=ridgeRestEntry(),floor=(x,z,y)=>ridgeRestFloor(x,z,groundAtWalk(x,z),y);
let p={...e,y:groundAtWalk(e.x,e.z),vy:0},dist=0;
const input={forward:true,back:false,left:false,right:false,fast:false,jump:false};
for(let j=0;j<300;j++){
 const old=p;
 p=move(p,input,.024,(x,z)=>floor(x,z,p.y),ridgeRestClear);
 dist+=Math.hypot(p.x-old.x,p.z-old.z);
 if(ridgeRestOn(p))break;
}
assert(ridgeRestOn(p)&&dist>12,JSON.stringify({p,local:ridgeRestLocal(p.x,p.z),dist}));
const edge=ridgeRestSeat(0,4.84),blocked=ridgeRestSeat(0,5.25);
assert(!ridgeRestClear({...edge,y:MORROW_RIDGE_REST.deck},blocked.x,blocked.z));
for(let d=995;d<=1090;d+=2){
 const a=headwaterTrailAt(d),y=groundAtWalk(a.x,a.z);
 assert(floor(a.x,a.z,y)===y);
}
const look=buildRidgeRest();assert(look.receipt.shingles>300&&look.receipt.draws===4&&look.receipt.stoneFeet===4);
look.dispose();
console.log(JSON.stringify({...look.receipt,physicalWalkMetres:dist,mainTrailUnchanged:true,fenceBlocksWalkOff:true}));
