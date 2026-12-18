import test from 'node:test';
import assert from 'node:assert/strict';
import {Group} from 'three';
import {fitHeronBoots} from './heron-boots.mjs';
test('Tall flight boots keep finite continuous ankle shells when both feet pivot',()=>{
 for(const L of [.91,1.04]){
  const clothFrames=[];
  const legs=[-1,1].map(()=>{const lower=new Group(),foot=new Group();lower.add(foot);
   foot.position.y=-.38*L;return {lower,foot,shin:[[-.428*L,.039,.048,0,0],[-.17*L,.057,.061,0,0],[.01*L,.061,.063,.01,0]]};});
  fitHeronBoots({legs,L,clothFrames},{
   loft(){},row(...args){return args;},ball(){},
   surface(p,m,fn){for(const u of [0,.25,.5,.75,1])for(const v of [0,.33,.66,1])assert(fn(u,v).every(Number.isFinite));return new Group();},
   strip(p,m,points){assert(points.every(q=>q.every(Number.isFinite)));}
  });
  assert.equal(clothFrames.length,2);
  for(const [i,leg] of legs.entries()){
   const mesh=leg.lower.children.find(o=>o.name==='flexing ankle gusset');
   const p=mesh.geometry.attributes.position.array,before=p.slice();
   leg.foot.rotation.x=i?.37:-.31;clothFrames[i]();
   assert(p.every(Number.isFinite));
   assert(p.some((x,i)=>Math.abs(x-before[i])>.0001));
  }
 }
});
