import assert from 'node:assert/strict';
import {morrowCirqueRidge} from './morrowpine-cirque-ridge-field.mjs';
import {height,noise} from './world.mjs';
import {morrowSeat,morrowChannel} from './morrowpine-basin-field.mjs';
let count=0,peak=0,changed=0;
for(let s=-3300;s<-600;s+=23){
 for(let d=-600;d<600;d+=17)assert.equal(morrowCirqueRidge(s,d,37,noise),37);
 for(let d=900;d<1900;d+=26){const p=morrowSeat(s,morrowChannel(s)-d),y=height(p.x,p.z);assert(Number.isFinite(y));count++;peak=Math.max(peak,y);changed+=+(Math.abs(morrowCirqueRidge(s,-d,420,noise)-420)>12);}
}
assert(count>4500&&changed>3500&&peak>270&&peak<365);
let steepCuts=0,maxSpan=0;
for(let s=-3000;s<=-700;s+=21)for(let d=860;d<2180;d+=43){
 const Y=x=>morrowCirqueRidge(x,-d,150,noise),pair=Math.abs(Y(s+42)-Y(s));
 steepCuts+=+(pair>6);maxSpan=Math.max(maxSpan,pair);
}
assert(steepCuts>150&&maxSpan<58);
console.log(JSON.stringify({samples:count,peak,affectedSouthRidgeSamples:changed,steepCuts,maxHeightChangeOver42m:maxSpan,shoreUnchanged:true}));
