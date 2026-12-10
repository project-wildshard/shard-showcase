import assert from 'node:assert/strict';
import * as T from 'three';
import {fitTradeWeatherShelters} from './trade-weather-shelters.mjs';
const scene=new T.Scene(),lots=[];
lots[33]={x0:-56,x1:-42,z0:20,z1:32};
lots[26]={x0:-127,x1:-112,z0:20,z1:32};
const floorY=(x,z)=>.072+.014*Math.cos(.13*x+.7*z);
const q=fitTradeWeatherShelters({scene,lots,floorY});
assert.equal(scene.children.length,1);
assert.deepEqual(q.sections.map(p=>p.panels),[156,240]);
assert.deepEqual(q.sections.map(p=>p.lot),[34,27]);
for(const s of q.sections){
 assert.ok(s.projectedDepth>1.58&&s.projectedDepth<1.68&&s.minimumCover>2.6);
 assert.equal(s.groundPosts,0);
 assert.equal(s.support.length,20);
 assert.ok(s.support.every(([x,y,z])=>floorY(x,z)===y));
}
assert.ok(q.originalTerrainUnchanged&&q.nativeCollisionUnchanged&&q.originalDoorsUnchanged);
console.log(JSON.stringify(q.sections.map(({name,panels,minimumCover,projectedDepth})=>({name,panels,minimumCover,projectedDepth}))));
