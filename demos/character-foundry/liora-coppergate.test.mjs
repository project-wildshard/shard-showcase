import test from 'node:test';import assert from 'node:assert/strict';
import {CATALOG,equip,gradeLoadout} from './catalog.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {COPPERGATE,COPPERGATE_OPEN,coppergateFork,coppergateSleeveCut} from './liora-coppergate.mjs';
const L=.967;
test('Coppergate owns a welded bilateral shoulder cut and stops before either palm',()=>{
 for(const s of [-1,1]){
  assert(coppergateSleeveCut(s*.17,.318,.057,.66,-.04,L)>0);
  assert(coppergateSleeveCut(s*.142,.161,.038,.90,-.224,L)<0);
 }
});
test('Coppergate closure has two separate wearable settings, each with finite adjustable width',()=>{
 for(let i=0;i<=30;i++){const v=i/30,c=coppergateFork(v,true),r=coppergateFork(v,false);
  assert(c>.004&&r<.031&&r-c>.009);
 }
 const lookup=id=>CATALOG.find(o=>o.id===id),a=lookup(COPPERGATE),b=lookup(COPPERGATE_OPEN);
 assert(a.variant&&b.variant&&a.slot==='body'&&b.slot==='body');
 assert.equal(CHARACTER_STYLES.LioraCoppergate.ensemble,COPPERGATE);
 const kit=equip({pants:'moon-cantor-after-dark-trousers',boots:'frost-shepherd-lilac-step'},a);
 assert.deepEqual(equip(kit,b),{pants:kit.pants,boots:kit.boots,body:b.id});
 assert(!Object.values(gradeLoadout('mirror-duelist',2)).includes(b.id));
});
test('when Saddlewrap owns the outer cuff, Coppergate covers the gap below the sleeve',()=>{
 const x=.14,y=.161,z=.038,w=-.212*L;
 assert(coppergateSleeveCut(x,y,z,.95,w,L,false)<0);
 assert(coppergateSleeveCut(x,y,z,.95,w,L,true)>0);
 assert(coppergateSleeveCut(x,y,z,.95,-.231*L,L,true)<0);
});
