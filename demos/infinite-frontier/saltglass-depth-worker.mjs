import {saltglassSeat} from './saltglass-archipelago-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const R=2600,res=193;
const data=new Uint8Array(res*res);
for(let j=0;j<res;j++)for(let i=0;i<res;i++){
 const p=saltglassSeat((2*i/(res-1)-1)*R,(2*j/(res-1)-1)*R),d=WATER-groundAtWalk(p.x,p.z);
 data[j*res+i]=Math.round(255*Math.max(0,Math.min(1,(d+9)/23)));
}
self.postMessage({buffer:data.buffer,res},[data.buffer]);
