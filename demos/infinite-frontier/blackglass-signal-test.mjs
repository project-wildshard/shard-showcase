import assert from 'node:assert/strict';
import {groundAtWalk,move,WATER} from './world.mjs';
import {signal,station,signalEntry,signalCanAdvance,atSignal,buildBlackglassSignal} from './blackglass-signal.mjs';
assert(signal.base>WATER);
assert(!signalCanAdvance(signal.x,signal.z));
assert(signalCanAdvance(station.x,station.z));
assert(atSignal(station.x,station.z));
const seats=[];
for(let a=0;a<64;a++){
 const t=a/64*Math.PI*2;
 seats.push(groundAtWalk(signal.x+6.04*Math.cos(t),signal.z+6.04*Math.sin(t)));
}
assert(Math.min(...seats)>signal.base&&Math.max(...seats)-signal.base<1.62);
let s={...signalEntry,y:groundAtWalk(signalEntry.x,signalEntry.z),vy:0},iterations=0;
while(!atSignal(s.x,s.z)&&iterations++<165)s=move(s,{forward:true,back:false,right:false,left:false,jump:false,fast:false},.046,groundAtWalk,(_,x,z)=>signalCanAdvance(x,z));
assert(atSignal(s.x,s.z)&&Math.abs(s.y-station.y)<1.55);
const asset=buildBlackglassSignal();
let meshes=0,lit,off;
asset.root.traverse(o=>{if(o.isMesh)meshes++;if(o.isShaderMaterial)lit=true;});
assert(meshes>130);
const lens=asset.root.children.find(o=>o.isGroup);
assert(lens);
asset.tick(0,false);off=lens.rotation.y;assert(!lens.visible);
asset.tick(6,true);assert(lens.visible&&lens.rotation.y>off);
console.log(JSON.stringify({footingSamples:seats.length,meshCount:meshes,walkIterations:iterations,walkMetres:Math.hypot(s.x-signalEntry.x,s.z-signalEntry.z)}));
