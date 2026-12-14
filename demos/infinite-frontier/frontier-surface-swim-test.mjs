import assert from 'node:assert/strict';
import {groundAtWalk,move,WATER} from './world.mjs';
import {chooseSwimming,surfaceSwimStep,ochreSwimStart} from './frontier-surface-swim.mjs';
assert(!chooseSwimming(false,WATER-1.,WATER-.5));
assert(chooseSwimming(false,WATER-.4,WATER-2));
assert(!chooseSwimming(true,WATER-.3,WATER+.13));
const input={forward:true,fast:true,back:false,left:false,right:false,jump:false};
let q={...ochreSwimStart,y:groundAtWalk(ochreSwimStart.x,ochreSwimStart.z),vy:0},swim=false,first=null,last=null,visited=0,exit=false;
for(let i=0;i<900;i++){
 swim=chooseSwimming(swim,q.y,groundAtWalk(q.x,q.z));
 q=swim?surfaceSwimStep(q,input,.038,groundAtWalk):move(q,input,.038,groundAtWalk);
 if(swim){if(!first)first={...q};last={...q};visited++;}
 if(!swim&&q.x>-1075&&groundAtWalk(q.x,q.z)>WATER+1){exit=true;break;}
}
assert(exit&&first&&last&&visited>130&&last.x-first.x>145);
assert(Math.abs(q.y-groundAtWalk(q.x,q.z))<.5);
const blocked=surfaceSwimStep({x:0,z:0,y:WATER-1,yaw:Math.PI/2,pitch:0},input,.04,(x)=>x>.1?WATER+2:WATER-3);
assert.equal(blocked.x,0);
console.log(JSON.stringify({entered:first.x,left:last.x,swamMetres:last.x-first.x,exited:q.x,swimSteps:visited,highDockCannotBeClimbed:true}));
