import assert from 'node:assert/strict';
import {buildStillreedWaterfowl,stillreedBirdPosition} from './stillreed-waterfowl.mjs';
const f=buildStillreedWaterfowl();let motions=0;
assert(f.root.children.every(a=>a.isInstancedMesh&&a.count===14));
for(let i=0;i<14;i++)for(let t=0;t<96;t+=.6){
 const a=stillreedBirdPosition(t,i),b=stillreedBirdPosition(t+.1,i);
 assert(a.y>9&&a.y<32&&a.size>.82&&a.size<1.18&&Math.abs(a.flap)<.91);
 assert(Math.hypot(a.x-b.x,a.z-b.z)>.35);motions++;
}
f.update(4.31);assert(f.state().birds===14&&f.state().batches===3&&f.state().t===4.31);
f.dispose();console.log(JSON.stringify({motionSamples:motions,birds:14,instancedBatches:3}));
