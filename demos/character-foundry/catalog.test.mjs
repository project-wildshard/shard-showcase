import {gradeLoadout} from './catalog.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {CLASSES,CATALOG,SLOTS,equip,fieldLoadout} from './catalog.mjs';
test('twenty styles own three tiers of every equipment slot',()=>{
 assert.equal(new Set(CLASSES.map(x=>x.style)).size,20);
 assert.equal(CATALOG.length,360);
 assert.equal(new Set(CATALOG.map(x=>x.id)).size,360);
 for(const c of CLASSES)for(const s of SLOTS)assert.equal(CATALOG.filter(x=>x.classId===c.id&&x.slot===s).length,3);
 assert.equal(CATALOG.filter(x=>x.status==='prototype').length,138);
});
test('robes replace torso and leg slots and allow other pieces',()=>{
 const kit={body:'b',pants:'p',boots:'s',gloves:'g'};
 const out=equip(kit,{slot:'robe',id:'r'});
 assert.deepEqual(out,{boots:'s',gloves:'g',robe:'r'});
 assert.deepEqual(equip(out,{slot:'body',id:'b'}),{boots:'s',gloves:'g',body:'b'});
 assert.equal(kit.body,'b');
});

test('only modeled Sun Exile slots can be selected',()=>{
 const available=CATALOG.filter(i=>i.classId==='sun-exile'&&i.status==='prototype');
 assert.deepEqual(available.map(i=>i.slot).sort(),[...SLOTS].sort());
 assert(available.every(i=>i.tier===0));
});

test('only modeled Frost Shepherd slots can be selected',()=>{
 const frost=CATALOG.filter(i=>i.classId==='frost-shepherd'&&i.status==='prototype');
 assert.deepEqual(frost.map(i=>i.slot).sort(),[...SLOTS].sort());
 assert(frost.every(i=>i.tier===0));
});

test('all six modeled Ivory Arbiter slots are selectable',()=>{
 const available=CATALOG.filter(i=>i.classId==='ivory-arbiter'&&i.status==='prototype');
 assert.deepEqual(available.map(i=>i.slot).sort(),[...SLOTS].sort());
 assert(available.every(i=>i.tier===0));
});

test('all six independently modeled Bell Keeper slots are selectable',()=>{
 const available=CATALOG.filter(i=>i.classId==='bell-keeper'&&i.status==='prototype');
 assert.deepEqual(available.map(i=>i.slot).sort(),[...SLOTS].sort());
 assert(available.every(i=>i.tier===0));
});

test('all six independently modeled Tide Physician slots are selectable',()=>{
 const available=CATALOG.filter(i=>i.classId==='tide-physician'&&i.tier===0&&i.status==='prototype');
 assert.deepEqual(available.map(i=>i.slot).sort(),[...SLOTS].sort());
 assert(available.every(i=>i.tier===0));
});

test('matching field gear keeps compatible pieces and ignores plans',()=>{
 for(const id of ['ivory-arbiter','bell-keeper','tide-physician']){
  const gear=fieldLoadout(id,'armor'),coat=fieldLoadout(id,'robe');
  assert.deepEqual(Object.keys(gear).sort(),['body','boots','gloves','pants','shoulders']);
  assert.deepEqual(Object.keys(coat).sort(),['boots','gloves','robe','shoulders']);
  assert(Object.values(gear).every(piece=>piece.startsWith(id+'-')&&piece.endsWith('-0')));
 }
 assert.equal(fieldLoadout('unlisted-class'),null);
 assert.equal(fieldLoadout('tide-physician','robe',CATALOG.filter(item=>item.slot!=='robe')),null);
});

test('Star Archivist gates slots on actual field geometry',()=>{
 const available=CATALOG.filter(i=>i.classId==='star-archivist'&&i.tier===0&&i.status==='prototype');
 assert.deepEqual(available.map(i=>i.slot).sort(),[...SLOTS].sort());
 assert(available.every(i=>i.tier===0));
});

test('all six independently modeled Ink Cartographer field slots are enabled',()=>{
 const available=CATALOG.filter(i=>i.classId==='ink-cartographer'&&i.status==='prototype');
 assert.deepEqual(available.map(i=>i.slot).sort(),[...SLOTS].sort());
 assert(available.every(i=>i.tier===0));
});

test('Mire Stalker has an original mesh for each field slot',()=>{
 const items=CATALOG.filter(item=>item.classId==='mire-stalker'&&item.status==='prototype');
 assert.deepEqual(items.map(item=>item.slot),['body','pants','robe','gloves','shoulders','boots']);
});

test('Cinder Witch gates slots on tested mesh availability',()=>{
 const items=CATALOG.filter(item=>item.classId==='cinder-witch'&&item.status==='prototype');
 assert.deepEqual(items.map(item=>item.slot),['body','pants','robe','gloves','shoulders','boots']);
});

test('Bone Gardener has six distinct field pieces',()=>{
 const items=CATALOG.filter(item=>item.classId==='bone-gardener'&&item.status==='prototype');
 assert.deepEqual(items.map(item=>item.slot),['body','pants','robe','gloves','shoulders','boots']);
});

test('Mirror Duelist has six distinct fitted field pieces',()=>{
 const items=CATALOG.filter(item=>item.classId==='mirror-duelist'&&item.status==='prototype');
 assert.deepEqual(items.map(item=>item.slot),['body','pants','robe','gloves','shoulders','boots']);
});

test('Storm Lancer has all six original field assets',()=>{
 const items=CATALOG.filter(item=>item.classId==='storm-lancer'&&item.status==='prototype');
 assert.deepEqual(items.map(item=>item.slot),['body','pants','robe','gloves','shoulders','boots']);
});

test('every class ships six editable field items without counting planned grades',()=>{
 for(const cls of CLASSES){
  const items=CATALOG.filter(i=>i.classId===cls.id&&i.tier===0&&i.status==='prototype');
  assert.equal(items.length,6,cls.name);assert(items.every(i=>i.tier===0));
 }
});

test('Masterwork Ironward has dedicated body art without replacing field defaults',()=>{
 const items=CATALOG.filter(i=>i.classId==='ironward'&&i.tier>0&&i.status==='prototype');
 assert.deepEqual(items.map(i=>i.id),['ironward-body-1','ironward-pants-1','ironward-robe-1','ironward-gloves-1','ironward-shoulders-1','ironward-boots-1']);
 assert.equal(fieldLoadout('ironward').body,'ironward-body-0');
});

test('Masterwork group equips only real pieces, preserving coat slot exclusions',()=>{
 const a=gradeLoadout('ironward',1),r=gradeLoadout('ironward',1,'robe');
 assert.deepEqual(Object.keys(a).sort(),['body','boots','gloves','pants','shoulders']);
 assert.deepEqual(Object.keys(r).sort(),['boots','gloves','robe','shoulders']);
 assert([...Object.values(a),...Object.values(r)].every(id=>id.endsWith('-1')));
 assert.equal(gradeLoadout('mirror-duelist',1),null);
});

test('Tide Masterwork outfits exclude competing slots',()=>{
 const kit=gradeLoadout('tide-physician',1);assert.deepEqual(Object.keys(kit).sort(),['body','boots','gloves','pants','shoulders']);
 assert.deepEqual(Object.keys(gradeLoadout('tide-physician',1,'robe')).sort(),['boots','gloves','robe','shoulders']);
});

test('Observatory Masterwork has a complete armor layout without switching field kit',()=>{
 assert.deepEqual(Object.keys(gradeLoadout('star-archivist',1)).sort(),['body','boots','gloves','pants','shoulders']);
 assert.equal(fieldLoadout('star-archivist').body,'star-archivist-body-0');
});
