import assert from 'node:assert/strict';
import {GLASSCOIL,glassCoilHeight,glassCoilSeat,glassBasins} from './glasscoil-caldera.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const t=(u,v)=>{const p=glassCoilSeat(u,v);return groundAtWalk(p.x,p.z);};
assert(Math.hypot(GLASSCOIL.x,GLASSCOIL.z)>300000);
const floor1=t(-530,-420),floor2=t(1425,-1140);
let ridge=-Infinity,low=Infinity,bounds=0,wetA=0,wetB=0;
for(let u=-2600;u<2700;u+=45)for(let v=-2640;v<2530;v+=45){
 const {A,B}=glassBasins(u,v),h=t(u,v);
 if(A>.97&&A<1.41&&B>1.10)ridge=Math.max(ridge,h);
 if(A<.60&&h<WATER)wetA++;
 if(B<.60&&h<WATER)wetB++;
 low=Math.min(low,h);bounds++;
}
const q=glassCoilSeat(6500,0);assert(glassCoilHeight(q.x,q.z,55,()=>.5)===55);
assert(floor1<WATER&&floor2<WATER&&ridge>305&&wetA>450&&wetB>130);
console.log(JSON.stringify({floor1,floor2,ridge,low,checked:bounds,wetMainSamples:wetA,wetSecondSamples:wetB,seaLevel:WATER}));
