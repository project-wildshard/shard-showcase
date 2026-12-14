import assert from 'node:assert/strict';
import * as T from 'three';
import {throughTownExperience} from './wildshard-through-town-play.mjs';
import {stepNativeWalk} from './watercourt-walk.mjs';
const scene=new T.Scene();
const p=new T.Mesh(new T.BoxGeometry(5.2,1.8,5.3),new T.MeshStandardMaterial());
p.position.set(-34,.85,0);p.name='Signed Beacon Dial model';scene.add(p);
const ground=()=>.06,e=throughTownExperience(scene,ground,ground,{totalTourMeters:229.15});
const recover=()=>{throw new Error('A valid movement should not recover');};
assert(e.proof.originalMeshes===1&&e.proof.liveGameplayChanged===false);
assert(e.surface(-130.27,.21)===.06);
assert(e.surface(-130.27,3.21)===null);
assert(e.surface(-36.79,0)===null);
assert(e.surface(-34,5.50)===.06);
assert(e.surface(95,.3)===null);
assert(e.surface(84,.3)===.06);
function run(route){
 let s={...e.origin},n=0,path=0;
 for(const [x,z] of route){let m=0;
  while(Math.hypot(s.x-x,s.z-z)>.115){
   if(++m>1000)throw Error('Motion cannot reach '+[x,z]+' from '+[s.x,s.z]);
   const g=Math.atan2(x-s.x,z-s.z),a=Math.atan2(Math.sin(g-s.yaw),Math.cos(g-s.yaw)),
   step=stepNativeWalk(s,{forward:true,fast:true,dx:a/.0042},.025,e.surface,recover);
   const h=Math.hypot(s.x-step.x,s.z-step.z);
   assert(h<.131&&h>.045);
   path+=h;n++;s=step;
  }
 }
 return [n,path,s];
}
const [count,path,end]=run([[-45,.1],[-40.6,3.2],[-36,5.05],[-30.5,5.20],[-25.5,.35],[3,1],[45,1],[93,.5]]);
assert(end.x>92.8&&count>2000&&path>223);
const step=stepNativeWalk(end,{right:true},.04,e.surface,recover);
assert(Math.abs(step.z-end.z)>.09&&step.x>92.8);
const turn=stepNativeWalk(step,{turn:1},.04,e.surface,recover);
assert.equal(step.x,turn.x);assert.equal(step.z,turn.z);assert(turn.yaw>step.yaw);
console.log(JSON.stringify({proof:e.proof,testSteps:count,testMeters:path,independentStrafe:true,independentTurn:true}));
