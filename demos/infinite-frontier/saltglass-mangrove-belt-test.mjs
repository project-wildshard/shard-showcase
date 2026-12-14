import assert from 'node:assert/strict';
import {WATER} from './world.mjs';
import {buildSaltglassMangroves,saltglassGroveSites} from './saltglass-mangrove-belt.mjs';
import {saltglassSeat,saltglassLocal} from './saltglass-archipelago-field.mjs';
const a=saltglassGroveSites();assert(a.length===860);
assert(a.every(x=>x.h>WATER-.46&&x.h<WATER+2.36));
for(const t of a){
 const {u,v}=saltglassLocal(t.x,t.z);
 assert(!(Math.abs(v+620)<40.9&&u> -539.9&&u<429.9));
}
const batch=buildSaltglassMangroves(),q=saltglassSeat(-396,-620);
batch.useFar(false,q.x,q.z);const n=batch.visibleDetailed;assert(n>=1&&n<=4);
batch.useFar(true,q.x,q.z);assert(batch.visibleDetailed===0&&batch.receipt.aerialCrowns===a.length);
console.log(JSON.stringify({...batch.receipt,typicalNearDetailedClusters:n,channelClear:true}));
batch.dispose();
