import {test} from 'node:test';import assert from 'node:assert/strict';
import {Group} from 'three';import {inkpetal} from './nari-inkpetal.mjs';import {BODIES,CHARACTER_STYLES} from './appearance.mjs';import {CATALOG} from './catalog.mjs';
test('Inkpetal is independently equippable, finite under stride, not a recolour of Lunar Courier',()=>{
 const {ensemble}=CHARACTER_STYLES.Nari;
 assert.equal(CATALOG.find(i=>i.id===ensemble)?.status,'prototype');
 assert.equal(CATALOG.find(i=>i.id==='mirror-duelist-robe-2')?.name,'Lunar Courier Riding Silks');
 const b=BODIES.Nari,L=b.height/1.8,spine=new Group(),clothFrames=[],cuts=[];
 const ring=[[-.425,.038,.039,0,0],[.05,.065,.064,0,0]];
 const limbs=[-1,1].map(s=>{let upper=new Group(),lower=new Group(),arm=new Group(),fore=new Group();spine.add(upper,arm);upper.add(lower);arm.add(fore);upper.position.x=s*b.hip*.51;lower.position.y=-.39;fore.position.y=-.235;return {s,upper,lower,arm,fore,thigh:ring,shin:ring,bicep:ring,forearm:ring};});
 const sample=()=>new Group();
 inkpetal({spine,b,L,arms:limbs,legs:limbs,kit:{},pattern:a=>1/Math.hypot(Math.sin(a)/b.chest,Math.cos(a)/.105),clothFrames},{surface(p,m,f){const o=new Group();cuts.push(o);p.add(o);for(let i=0;i<=10;i++)for(let k=0;k<=8;k++) assert(f(i/10,k/8).every(Number.isFinite));return o;},strip(p,m,pts){assert(pts.every(q=>q.every(Number.isFinite)));return sample();},ball:sample,fit:r=>r,follow:p=>p});
 assert.equal(cuts.filter(x=>x.name.endsWith('bias-cut petal skirt')).length,4);assert.equal(cuts.filter(x=>x.name.endsWith('embroidered reed')).length,10);
 for(const f of clothFrames)f();
});
