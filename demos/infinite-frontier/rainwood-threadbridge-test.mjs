import assert from 'node:assert/strict';
import {groundAtWalk,move,WATER} from './world.mjs';
import {thread,threadStart,threadDeck,threadSway,threadGround,threadWidth,threadAllows,threadIsOccupied} from './rainwood-thread-route.mjs';
import {buildThreadbridge} from './rainwood-threadbridge.mjs';
let s={...threadStart,y:groundAtWalk(threadStart.x,threadStart.z),vy:0},crossed=0,highest=0;
for(let j=0;j<165;j++){
 const t=j*.042;
 s=move(s,{forward:true,back:false,left:false,right:false,fast:true,jump:false},.042,(x,z)=>threadGround(x,z,groundAtWalk(x,z),t),(p,x,z)=>threadAllows(p,x,z,t));
 if(threadIsOccupied(s)){crossed++;highest=Math.max(highest,s.y-WATER);}
}
assert(s.x>thread.east+16&&crossed>90&&highest>41);
const middle=thread.x,t=.71,deck=threadDeck(middle,t),sway=threadSway(middle,t);
assert(Math.abs(threadGround(middle,thread.z,-23,t)-deck)<.00001);
const body={x:middle,y:deck,z:thread.z};
assert(threadAllows(body,middle,thread.z+threadWidth(middle)-.38,t));
assert(!threadAllows(body,middle,thread.z+threadWidth(middle)+.41,t));
assert(Math.abs(sway.y)>.02&&Math.abs(sway.z)>.01);
const scene=buildThreadbridge();scene.update(t);
assert(scene.receipt.spanMetres===128&&scene.receipt.planks>420&&scene.receipt.ropeJoints>60);
console.log(JSON.stringify({walkMetres:s.x-threadStart.x,bridgeSpan:thread.span,onDeckTicks:crossed,deckHeightOverWater:highest,...scene.receipt}));
