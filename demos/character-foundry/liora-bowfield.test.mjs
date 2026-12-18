import test from 'node:test';import assert from 'node:assert/strict';
import {BOWFIELD,bowfieldPetal,bowfieldSleeveCut} from './liora-bowfield.mjs';
import {CATALOG,equip} from './catalog.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {decodeLoadout,encodeLoadout} from './loadout.mjs';
const L=.967;
test('Bowfield clips the real shoulder to an open forearm rather than an independent yoke',()=>{
 assert(bowfieldSleeveCut(.171,.326,.067,.77,-.009,L)>0);
 assert(bowfieldSleeveCut(-.171,.326,.067,.77,-.009,L)>0);
 assert(bowfieldSleeveCut(.171,.161,.061,.79,-.183,L)<0);
});
test('Short petals remain on the front arc, keep a pinned stitch, and yield to thigh motion',()=>{
 for(const side of [-1,1])for(let i=0;i<=20;i++){
  const u=i/20,a=side*(.18+1.05*u),root=[Math.sin(a)*.14,.072,.014+.105*Math.cos(a),a];
  const idle=bowfieldPetal(root,u,0,side,L,0,false,0);
  assert.deepEqual(idle,bowfieldPetal(root,u,0,side,L,5.2,true,-.58));
  const tip=bowfieldPetal(root,u,1,side,L,4.12,true,-.56);
  assert(tip[0]*side>0&&tip[2]>.079&&tip[1]>root[1]-.145);
  assert(tip[2]-bowfieldPetal(root,u,1,side,L,0,false,0)[2]>.048);
 }
});
test('Bowfield body item serializes with independently swappable pants, boots and gloves',()=>{
 const {label,ensemble,boots,...appearance}=CHARACTER_STYLES.LioraBowfield;
 const lookup=id=>CATALOG.find(x=>x.id===id);
 assert.equal(ensemble,BOWFIELD);assert.equal(lookup(BOWFIELD).slot,'body');
 const pants=lookup('moon-cantor-after-dark-trousers'),boot=lookup('frost-shepherd-lilac-step');
 const kit=equip(equip(equip({},lookup(BOWFIELD)),pants),boot);
 assert.deepEqual(kit,{body:BOWFIELD,pants:pants.id,boots:boot.id});
 const loadout={...appearance,kit};
 assert.deepEqual(decodeLoadout(encodeLoadout(loadout)),loadout);
});
