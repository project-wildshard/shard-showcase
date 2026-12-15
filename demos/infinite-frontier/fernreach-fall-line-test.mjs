import assert from 'node:assert/strict';
import {FERNREACH,fernSeat,fernValleyCentre,fernreachHeight} from './fernreach-fall-line.mjs';
import {groundAtWalk,noise,WATER} from './world.mjs';
const at=(v,s=0)=>{const p=fernSeat(fernValleyCentre(v)+s,v);return groundAtWalk(p.x,p.z);};
let low=Infinity,max=0;
for(let v=-1980;v<=1980;v+=12){
 const h=at(v);low=Math.min(low,h);max=Math.max(max,h);
 assert(h>WATER+6&&at(v,-450)-h>128&&at(v,500)-h>128);
}
const highFall=at(-1610)-at(-1400),lowFall=at(-855)-at(-565);
assert(highFall>65&&lowFall>86&&max-low>177);
for(const q of [[0,0],[103550,-134670],[-151750,33710],[FERNREACH.x+6000,FERNREACH.z]])assert.equal(fernreachHeight(...q,92,noise),92);
console.log(JSON.stringify({surveyedBedMetres:3960,verticalRange:max-low,upperDrop:highFall,lowerDrop:lowFall}));
