import assert from 'node:assert/strict';
import {crownSeat,crownLandmark,crownReviewSeat,crownCirqueHeight} from './arc-crown-cirque.mjs';
import {sillMapPin} from './arc-vault-sill-site.mjs';
import {landmarks} from './frontier-atlas-model.mjs';
import {crosswindCruiseStep} from './frontier-crosswind-cruise.mjs';
import {groundAtWalk} from './world.mjs';
const h=(a,b)=>{const p=crownSeat(a,b);return groundAtWalk(p.x,p.z);};
const floor=h(0,0),north=h(0,1),lip=h(1,0),start=crownReviewSeat();
assert(north-floor>300&&lip-floor>145&&floor>499&&north<927);
assert.equal(crownCirqueHeight(25190,4550,717,()=>0),717);
assert(landmarks.some(x=>x.id===crownLandmark.id&&x.x===start.x&&x.z===start.z));
let s={...sillMapPin,y:groundAtWalk(sillMapPin.x,sillMapPin.z),vy:0},arrival,highest=0,n=0;
for(;n<2400;n++){
 const q=crosswindCruiseStep(s,crownLandmark,.075,groundAtWalk);s=q.s;highest=Math.max(s.y,highest);
 assert(q.mode!=='blocked'&&q.moved<=40.51);
 if(q.mode==='arrival'){arrival=q;break;}
}
const advance=Math.hypot(s.x-sillMapPin.x,s.z-sillMapPin.z);
assert(arrival?.distance<44&&advance>14410&&advance<14600);
console.log(JSON.stringify({floor,north,lip,landHeight:h(-.93,-.79),simulatedApproach:advance,highest,steps:n}));
