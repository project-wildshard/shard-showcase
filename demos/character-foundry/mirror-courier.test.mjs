import test from 'node:test';
import assert from 'node:assert/strict';
import {Group,MeshStandardMaterial} from 'three';
import {BODIES} from './appearance.mjs';
import {fitMirrorCourt} from './mirror-kit.mjs';

test('Dusk Courier upper draft, buttons, and shaped tails evaluate from the measured pattern',()=>{
 const b=BODIES.Liora,L=b.height/1.8,spine=new Group(),clothFrames=[],names=[];
 const forearm=[[-.226*L,b.arm*.45,.027,0,0],[.014*L,b.arm*.54,.035,0,0]];
 const arms=[-1,1].map(s=>({s,forearm,bicep:forearm,arm:new Group(),fore:new Group()}));
 const legs=[-1,1].map(s=>{
  const upper=new Group(),lower=new Group();spine.add(upper);upper.add(lower);
  upper.position.x=s*b.hip*.51;lower.position.y=-.393*L;
  return {upper,lower,boot:'mirror-duelist-boots-1',
   thigh:[[-.407*L,b.leg*.53,.056,0,0],[.020*L,b.leg,.089,0,0]],
   shin:[[-.394*L,.033,.042,0,0],[.014*L,b.leg*.56,.055,0,0]]};
 });
 fitMirrorCourt('robe',{spine,b,L,arms,legs,clothFrames,kit:{robe:'mirror-duelist-robe-1'},pattern:(t)=>1/Math.hypot(Math.sin(t)/b.chest,Math.cos(t)/.097)},{
  surface(parent,material,fn){const mesh=new Group();parent.add(mesh);names.push(mesh);for(const u of [0,.11,.5,.89,1])for(const v of [0,.25,.5,.75,1]) assert.ok(fn(u,v).every(Number.isFinite));return mesh;},
  strip(parent,material,points){assert.ok(points.every(p=>p.every(Number.isFinite)));},
  ball(parent,material,x,y,z){assert.ok([x,y,z].every(Number.isFinite));},
  material(color,roughness){return new MeshStandardMaterial({color,roughness});},
  fit(rows,x,z){return rows.map(([y,a,d,c,e])=>[y,a+x,d+z,c,e]);},
  follow(parent){const group=new Group();parent.parent.add(group);return group;}
 });
 assert.equal(names.filter(m=>m.name==='Dusk Courier / hand-sewn bronze button').length,4);
 assert.equal(names.filter(m=>m.name==='Dusk Courier / low turned neckband').length,1);
 assert.equal(names.filter(m=>m.name==='Bell dispatch / gusseted pocket').length,1);
 assert.equal(names.filter(m=>m.name==='Bell dispatch / envelope flap').length,1);
 assert.equal(names.filter(m=>m.name==='Bell dispatch / inverted back pleat').length,2);
 assert.equal(clothFrames.length,2);
 for(const loop of clothFrames)loop();
});
