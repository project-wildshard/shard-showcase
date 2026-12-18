import assert from 'node:assert/strict';
import test from 'node:test';import {Group} from 'three';
import {fitRinghand,RINGHAND} from './liora-ringhand.mjs';
import {CATALOG,gradeLoadout} from './catalog.mjs';
import {BODIES,CHARACTER_STYLES} from './appearance.mjs';
test('Ringhand carries a high-rise, continuous trouser cut and fitted forearm wraps',()=>{
 const L=.967,b=BODIES.Liora,spine=new Group(),clothFrames=[],surfaces=[];
 const arms=[-1,1].map(s=>({s,fore:new Group(),forearm:[[-.225,.027,.028,0,0],[.015,.042,.040,0,0]]}));
 const legs=[-1,1].map(s=>{const upper=new Group(),lower=new Group();spine.add(upper);upper.add(lower);upper.position.x=s*.09;lower.position.y=-.392*L;
 return {upper,lower,boot:'mirror-duelist-boots-1',thigh:[[-.40,.043,.050,0,0],[.020,b.leg,.088,0,0]],shin:[[-.394,.031,.041,0,0],[.015,.051,.050,0,0]]};});
 fitRinghand({spine,b,L,arms,legs,pattern:t=>1/Math.hypot(Math.sin(t)/b.chest,Math.cos(t)/.093),clothFrames},{
  surface(parent,mat,fn){const obj=new Group();parent.add(obj);surfaces.push(obj);
   for(const u of [0,.2,.5,.8,1])for(const v of [0,.19,.5,.8,1])assert(fn(u,v).every(Number.isFinite));return obj;},
  strip(parent,mat,p){assert(p.every(q=>q.every(Number.isFinite)));},
  ball(parent,mat,...p){assert(p.every(Number.isFinite));},
  row(...p){return p;},loft(parent,material,rows){assert(rows.every(p=>p.every(Number.isFinite)));},
  fit(rows,x,z){return rows.map(([y,a,b,c,d])=>[y,a+x,b+z,c,d]);}
 });
 assert.equal(surfaces.filter(m=>m.name.includes('captured front webbing')).length,2);
 assert.equal(surfaces.filter(m=>m.name.includes('spiral wrist wrap')).length,2);
 assert.equal(clothFrames.length,3);clothFrames.forEach(frame=>frame());
 for(const leg of legs)assert(leg.upper.getObjectByName('sewn trouser leg').geometry.attributes.color.array.every(Number.isFinite));
});
test('Ringhand is independent from the default and does not change grade kits',()=>{
 assert.equal(CHARACTER_STYLES.LioraRinghand.ensemble,RINGHAND);
 assert.equal(CHARACTER_STYLES.LioraRinghand.hair,'Liora flux bob');
 assert.equal(CHARACTER_STYLES.Liora.ensemble,'mirror-duelist-robe-1');
 assert.equal(CATALOG.find(x=>x.id===RINGHAND)?.variant,true);
 assert(!Object.values(gradeLoadout('mirror-duelist',2,'robe')).includes(RINGHAND));
});
