import assert from 'node:assert/strict';
import test from 'node:test';
import {Group} from 'three';
import {fitFencingDoublet,FENCING_DOUBLET} from './fencing-doublet.mjs';
import {BODIES,CHARACTER_STYLES} from './appearance.mjs';
import {CATALOG,gradeLoadout} from './catalog.mjs';
for(const key of ['Liora','Bram'])test('Sablepoint seams and articulated trouser fit '+key,()=>{
 const b=BODIES[key],L=b.height/1.8,spine=new Group(),clothFrames=[],meshes=[];
 const arms=[-1,1].map(s=>({s,arm:new Group(),fore:new Group(),forearm:[[-.24,.027,.028,0,0],[.02,.041,.038,0,0]],bicep:[[-.24,.026,.028,0,0],[.02,.046,.044,0,0]]}));
 const legs=[-1,1].map(s=>{const upper=new Group(),lower=new Group();spine.add(upper);upper.add(lower);upper.position.x=s*.09;lower.position.y=-.392*L;
 return {upper,lower,boot:'mirror-duelist-boots-1',thigh:[[-.40,.043,.050,0,0],[.020,b.leg,.088,0,0]],shin:[[-.394,.031,.041,0,0],[.015,.051,.050,0,0]]};});
 fitFencingDoublet({spine,b,L,arms,legs,pattern:t=>1/Math.hypot(Math.sin(t)/b.chest,Math.cos(t)/.093),clothFrames},{
  surface(parent,material,fn){const m=new Group();parent.add(m);meshes.push(m);
   for(const u of [0,.1,.5,.99,1])for(const v of [0,.2,.5,.9,1])assert(fn(u,v).every(Number.isFinite));return m;},
  strip(parent,material,p){assert(p.every(q=>q.every(Number.isFinite)));},
  ball(parent,material,...p){assert(p.every(Number.isFinite));},
  fit(rows,x,z){return rows.map(([y,a,b,c,d])=>[y,a+x,b+z,c,d]);}
 });
 assert.equal(meshes.filter(m=>m.name.includes('sleeve slit underlay')).length,2);
 assert.equal(meshes.filter(m=>m.name.includes('standing collar')).length,1);
 assert.equal(clothFrames.length,2);clothFrames.forEach(frame=>frame());
});
test('Sablepoint is selectable without changing either the original Liora preset or grade kits',()=>{
 assert.equal(CHARACTER_STYLES.LioraSablepoint.ensemble,FENCING_DOUBLET);
 assert.equal(CHARACTER_STYLES.Liora.ensemble,'mirror-duelist-robe-1');
 assert.equal(CATALOG.find(x=>x.id===FENCING_DOUBLET)?.status,'prototype');
 assert(!Object.values(gradeLoadout('mirror-duelist',2,'robe')).includes(FENCING_DOUBLET));
});
