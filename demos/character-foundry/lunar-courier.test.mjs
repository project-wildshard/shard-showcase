import test from 'node:test';
import assert from 'node:assert/strict';
import {Group} from 'three';
import {fitLunarCourier} from './lunar-courier.mjs';
import {BODIES,CHARACTER_STYLES} from './appearance.mjs';
import {CATALOG,gradeLoadout} from './catalog.mjs';
test('Lunar Courier opens a new fitted Relic outfit without changing Mirror Court',()=>{
 const preset=CHARACTER_STYLES.Nari;
 assert.equal(preset.ensemble,'frost-shepherd-robe-2');
 assert.equal(CATALOG.find(o=>o.id===preset.ensemble)?.name,'Inkpetal Dance Silks');
 assert.equal(CATALOG.find(o=>o.id==='mirror-duelist-robe-2')?.name,'Lunar Courier Riding Silks');
 assert.equal(gradeLoadout('mirror-duelist',2,'robe').robe,'mirror-duelist-robe-2');
 assert.equal(gradeLoadout('mirror-duelist',2,'robe').boots,'mirror-duelist-boots-2');
 assert.equal(gradeLoadout('mirror-duelist',2,'armor').boots,'mirror-duelist-boots-2');
 assert.equal(gradeLoadout('mirror-duelist',1,'robe').robe,'mirror-duelist-robe-1');
 for(const name of ['Nari','Bram']){
  const b=BODIES[name],spine=new Group(),clothFrames=[],cuts=[];
  const ring=[[-.426,.038,.039,0,0],[.049,.065,.064,0,0]];
  const limbs=[-1,1].map(s=>{
   const upper=new Group(),lower=new Group(),arm=new Group(),fore=new Group();
   spine.add(upper,arm);upper.add(lower);arm.add(fore);
   upper.position.x=s*b.hip*.51;lower.position.y=-.39;fore.position.y=-.235;
   return {s,upper,lower,arm,fore,thigh:ring,shin:ring,bicep:ring,forearm:ring};
  });
  fitLunarCourier({spine,b,L:b.height/1.75,arms:limbs,legs:limbs,kit:{},pattern:t=>1/Math.hypot(Math.sin(t)/b.chest,Math.cos(t)/.10),clothFrames},{
   surface(parent,material,fn){for(const u of [0,.25,.5,.75,1])for(const v of [0,.33,.66,1])assert(fn(u,v).every(Number.isFinite));const o=new Group();cuts.push(o);parent.add(o);return o;},
   strip(parent,material,path){assert(path.every(point=>point.every(Number.isFinite)));},
   ball(){},fit:r=>r,follow:parent=>parent
  });
  assert.equal(cuts.filter(o=>o.name.endsWith('split riding skirt')).length,4);
  assert.equal(clothFrames.length,4);
  for(const animate of clothFrames)animate();
 }
});
