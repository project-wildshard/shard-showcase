import assert from 'node:assert/strict';
import {IVORY,ivoryGorgeSeat,ivoryGorgeProfile} from './ivory-gorge-field.mjs';
import {groundAtWalk,noise,WATER} from './world.mjs';
let low=Infinity,high=-Infinity,maxGrade=0,prev;
for(let v=-1750;v<=1750;v+=2){
 const p=ivoryGorgeSeat(v),y=groundAtWalk(p.x,p.z);
 assert(y>WATER+7);low=Math.min(low,y);high=Math.max(high,y);
 if(prev)maxGrade=Math.max(maxGrade,Math.abs(y-prev.y)/Math.hypot(p.x-prev.x,p.z-prev.z));
 prev={...p,y};
}
assert(maxGrade<.23);
for(let v=-1500;v<=1500;v+=150){
 const p=ivoryGorgeSeat(v);
 for(const side of [-350,350]) assert(groundAtWalk(p.x+side,p.z)-groundAtWalk(p.x,p.z)>142);
}
for (const [x,z] of [[0,0],[33271,-62348],[-37727,-50184],[73941,108653],[IVORY.x+IVORY.extentX,IVORY.z],[IVORY.x,IVORY.z+IVORY.extentZ]])assert.equal(ivoryGorgeProfile(x,z,88,noise),88);
console.log(JSON.stringify({bedMetres:3500,low,high,maxGrade,minimumMeasuredSideReliefMetres:142,errors:[]}));
