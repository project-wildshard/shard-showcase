import test from 'node:test';
import assert from 'node:assert/strict';
import {Group} from 'three';
import {fitHeron} from './heron-couture.mjs';
import {BODIES} from './appearance.mjs';

test('Night Heron drafts separate finite garment surfaces for sleeved and fitted bodies',()=>{
 for(const body of ['Sera','Bram','Orin']){
  const b=BODIES[body],L=b.height/1.75,spine=new Group(),clothFrames=[];
  const sampleNames=[],forearm=[[-.226*L,b.arm*.45,.026,0,0],[.013*L,b.arm*.56,.033,0,0]];
  const arms=[-1,1].map(s=>({s,forearm,bicep:forearm,arm:new Group(),fore:new Group()}));
  const legs=[-1,1].map(s=>{
   const upper=new Group(),lower=new Group();spine.add(upper);upper.add(lower);
   upper.position.x=s*b.hip*.51;lower.position.y=-.393*L;
   return {upper,lower,boot:'mirror-duelist-boots-1',
    thigh:[[-.407*L,b.leg*.53,.056,0,0],[.020*L,b.leg,.089,0,0]],
    shin:[[-.394*L,.033,.042,0,0],[.014*L,b.leg*.57,.055,0,0]]};
  });
  fitHeron({spine,b,L,arms,legs,clothFrames,pattern:(theta)=>1/Math.hypot(Math.sin(theta)/b.chest,Math.cos(theta)/.10)},{
   surface(parent,mat,fn){for(const u of [0,.11,.5,.89,1])for(const v of [0,.25,.5,.75,1]) assert(fn(u,v).every(Number.isFinite));const out=new Group();sampleNames.push(out);parent.add(out);return out;},
   strip(parent,mat,points){assert(points.every(p=>p.every(Number.isFinite)));},
   fit(rows,x,z){return rows.map(([y,a,d,c,e])=>[y,a+x,d+z,c,e]);},
   follow(parent){const out=new Group();parent.parent.add(out);return out;}
  });
  const names=sampleNames.map(x=>x.name);
  assert.equal(names.includes('Heron / shoulder silk tape 1'),body==='Sera');
  assert.equal(names.includes('Heron / turned collar facing'),body!=='Sera');
  assert.equal(names.includes('Heron / swept collar and lapel 1'),body!=='Sera');
  assert(names.includes('Heron / close-cut wrist wrap 1'));
  assert.equal(names.filter(n=>n.includes('riding jacket back vent')).length,body==='Bram'?2:0);
  assert.equal(names.filter(n=>n.includes('riding jacket cutaway front')).length,body==='Bram'?2:0);
  assert.equal(names.filter(n=>n.includes('asymmetric swallowtail')).length,body==='Bram'?0:2);
  assert.equal(spine.children.filter(x=>x.name==="continuous sewn sleeve").length,body==="Orin"?2:0);
  assert.equal(names.includes('Heron / diagonal jacket overlap'),body!=='Sera');
  assert.equal(names.filter(x=>x==='Heron / sewn shell fastener').length,body==='Sera'?0:3);
  assert.equal(clothFrames.length,body==="Orin"?4:2); for(const draw of clothFrames)draw();
 }
});
