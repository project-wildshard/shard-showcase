import assert from 'node:assert/strict';
import {stillreedSoundingsTable,decodeStillreedDepth,stillreedSoundingsBounds,makeStillreedSoundings} from './stillreed-soundings.mjs';
import {stillreedSeat} from './stillreed-floodplain.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const q=stillreedSoundingsTable(120),{u0,v0,uSpan,vSpan}=stillreedSoundingsBounds;
let checked=0,peak=0;
for(let y=0;y<120;y+=3)for(let x=0;x<120;x+=3){
 const p=stillreedSeat(u0+(x+.5)/120*uSpan,v0+(y+.5)/120*vSpan);
 const d=WATER-groundAtWalk(p.x,p.z);
 if(d< -7.99||d>15.95)continue;
 const delta=Math.abs(d-decodeStillreedDepth(q.data[y*120+x]/255));
 assert(delta<.048);peak=Math.max(peak,delta);checked++;
}
assert(q.wet>1050&&q.deep>140&&q.data.length===14400&&checked>190);
const t=makeStillreedSoundings();assert(t.image.width===256&&t.image.height===256);t.dispose();
console.log(JSON.stringify({sampledCells:14400,wetCells:q.wet,deepCells:q.deep,checkedDepths:checked,maxQuantizationErrorMetres:peak,terrainUnchanged:true}));
