import test from 'node:test';
import assert from 'node:assert/strict';
import {CHARACTER_STYLES} from './appearance.mjs';
import {CATALOG,equip} from './catalog.mjs';
import {KEEL_COAT,keelDrop} from './nari-keelcoat.mjs';
test('Keel Rider uses unequal shin lengths front to rear, smooth curved drops and retained Lilac footwear',()=>{
 const x=CHARACTER_STYLES.NariKeel;assert.equal(x.ensemble,KEEL_COAT);
 assert.equal(x.boots,CHARACTER_STYLES.NariWicker.boots);
 const piece=CATALOG.find(x=>x.id===KEEL_COAT);assert(piece.variant);
 assert.deepEqual(equip({boots:x.boots},piece),{robe:KEEL_COAT,boots:x.boots});
 for(let i=0;i<100;i++){
  const u=i/100,f=keelDrop(u,false),b=keelDrop(u,true);
  assert(b>f+.06&&b<.75);
  assert(Math.abs(keelDrop(u+.01,true)-b)<.004);
 }
});
