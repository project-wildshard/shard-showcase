import assert from 'node:assert/strict';
import {groundAtWalk,move} from './world.mjs';
import {getSkyrimeRefuge,refugeEntry,refugeWorld,refugeDeckFloor,refugeCanAdvance,refugeLocal} from './skyrime-refuge-field.mjs';
import {buildSkyrimeRefuge} from './skyrime-refuge.mjs';
const a=getSkyrimeRefuge(),g=buildSkyrimeRefuge(a),q=refugeEntry();
let p={...q,y:groundAtWalk(q.x,q.z),vy:0},ticks=0;
const keys={forward:true,back:false,left:false,right:false,fast:false,jump:false};
for(let i=0;i<52;i++){
 const z=p.y;p=move(p,keys,.05,(x,y)=>refugeDeckFloor(a,x,y,groundAtWalk(x,y),z),(a0,x,z0)=>refugeCanAdvance(a,a0,x,z0));ticks++;
}
const s=refugeLocal(a,p.x,p.z),side=refugeWorld(a,a.w-.13,0);
assert(s.v> -a.l+2.3&&Math.abs(p.y-a.floor)<.065&&g.stats.roofTiles===837&&!refugeCanAdvance(a,p,side.x,side.z));
g.dispose();console.log(JSON.stringify({nativeMovementSteps:ticks,reachedInterior:true,floorY:a.floor,verticalDifferenceFromEntry:p.y-groundAtWalk(q.x,q.z)}));
