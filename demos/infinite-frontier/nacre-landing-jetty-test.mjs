import assert from 'node:assert/strict';
import {groundAtWalk,WATER,move} from './world.mjs';
import {landingJetties,nacreJettySeat,nacreJettyDeck,nacreJettyFloor,nacreJettyClear,landingJettyEntry} from './nacre-landing-jetty-field.mjs';
import {nacreLocal} from './nacre-sound-field.mjs';
import {buildNacreLandingJetty} from './nacre-landing-jetty.mjs';
for(const [i,a] of landingJetties.entries()){
 const o=buildNacreLandingJetty(a),p=landingJettyEntry(i);
 let walker={...p,y:groundAtWalk(p.x,p.z),vy:0},distance=0;
 for(let step=0;step<3000;step++){
  const d=nacreLocal(walker.x,walker.z).v-a.shore;if(d<a.end+1.25)break;
  const current=walker.y,next=move(walker,{forward:true,back:false,left:false,right:false,fast:true,jump:false},.05,
  (x,z)=>nacreJettyFloor(x,z,groundAtWalk(x,z),current),nacreJettyClear);
  distance+=Math.hypot(next.x-walker.x,next.z-walker.z);walker=next;
 }
 assert(distance>130&&walker.y>WATER+1.35);
 const q=nacreJettySeat(a,a.end+2),native=groundAtWalk(q.x,q.z),h=nacreJettyDeck(a,a.end+2);
 assert(native<WATER-5&&nacreJettyFloor(q.x,q.z,native,WATER)===native&&nacreJettyFloor(q.x,q.z,native,h+.05)===h);
 console.log(JSON.stringify({...o.receipt,walkMetres:distance,endDeck:walker.y,underDeck:native}));o.dispose();
}
