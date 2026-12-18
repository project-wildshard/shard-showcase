import {gradeLoadout} from './catalog.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {CLASSES,CATALOG,SLOTS,equip,fieldLoadout} from './catalog.mjs';
test('twenty styles own three tiers of every equipment slot',()=>{
 assert.equal(new Set(CLASSES.map(x=>x.style)).size,20);
 assert.equal(CATALOG.length,425);
 assert.equal(new Set(CATALOG.map(x=>x.id)).size,425);
 for(const c of CLASSES)for(const s of SLOTS)assert.equal(CATALOG.filter(x=>x.classId===c.id&&x.slot===s&&!x.variant).length,3);
 assert.equal(CATALOG.filter(x=>x.status==='prototype').length,296);
 assert.deepEqual(gradeLoadout('salt-marshal',1),{body:'salt-marshal-body-1',pants:'salt-marshal-pants-1',gloves:'salt-marshal-gloves-1',shoulders:'salt-marshal-shoulders-1',boots:'salt-marshal-boots-1'});
 assert.deepEqual(gradeLoadout('salt-marshal',1,'robe'),{robe:'salt-marshal-robe-1',gloves:'salt-marshal-gloves-1',shoulders:'salt-marshal-shoulders-1',boots:'salt-marshal-boots-1'});
 assert.deepEqual(gradeLoadout('hollow-monk',1),{body:'hollow-monk-body-1',pants:'hollow-monk-pants-1',gloves:'hollow-monk-gloves-1',shoulders:'hollow-monk-shoulders-1',boots:'hollow-monk-boots-1'});
 assert.deepEqual(gradeLoadout('hollow-monk',1,'robe'),{robe:'hollow-monk-robe-1',gloves:'hollow-monk-gloves-1',shoulders:'hollow-monk-shoulders-1',boots:'hollow-monk-boots-1'});
 assert.deepEqual(gradeLoadout('glass-oracle',1),{body:'glass-oracle-body-1',pants:'glass-oracle-pants-1',gloves:'glass-oracle-gloves-1',shoulders:'glass-oracle-shoulders-1',boots:'glass-oracle-boots-1'});
 assert.deepEqual(gradeLoadout('glass-oracle',1,'robe'),{robe:'glass-oracle-robe-1',gloves:'glass-oracle-gloves-1',shoulders:'glass-oracle-shoulders-1',boots:'glass-oracle-boots-1'});
 for(const slot of SLOTS)assert.equal(CATALOG.find(x=>x.id==='ember-smith-'+slot+'-1').status,'prototype');
});
test('robes replace torso and leg slots and allow other pieces',()=>{
 const kit={body:'b',pants:'p',boots:'s',gloves:'g'};
 const out=equip(kit,{slot:'robe',id:'r'});
 assert.deepEqual(out,{boots:'s',gloves:'g',robe:'r'});
 assert.deepEqual(equip(out,{slot:'body',id:'b'}),{boots:'s',gloves:'g',body:'b'});
 assert.equal(kit.body,'b');
});

test('only modeled Sun Exile slots can be selected',()=>{
 const available=CATALOG.filter(i=>i.classId==='sun-exile'&&i.tier===0&&i.status==='prototype');
 assert.deepEqual(available.map(i=>i.slot).sort(),[...SLOTS].sort());
 assert(available.every(i=>i.tier===0));
});

test('only modeled Frost Shepherd slots can be selected',()=>{
 const frost=CATALOG.filter(i=>i.classId==='frost-shepherd'&&i.tier===0&&i.status==='prototype');
 assert.deepEqual(frost.map(i=>i.slot).sort(),[...SLOTS].sort());
 assert(frost.every(i=>i.tier===0));
});

test('all six modeled Ivory Arbiter slots are selectable',()=>{
 const available=CATALOG.filter(i=>i.classId==='ivory-arbiter'&&i.tier===0&&i.status==='prototype');
 assert.deepEqual(available.map(i=>i.slot).sort(),[...SLOTS].sort());
 assert(available.every(i=>i.tier===0));
});

test('all six independently modeled Bell Keeper slots are selectable',()=>{
 const available=CATALOG.filter(i=>i.classId==='bell-keeper'&&i.tier===0&&i.status==='prototype');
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
 const available=CATALOG.filter(i=>i.classId==='ink-cartographer'&&i.status==='prototype'&&!i.variant);
 assert.deepEqual(available.map(i=>i.slot).sort(),[...SLOTS].sort());
 assert(available.every(i=>i.tier===0));
});

test('Mire Stalker has an original mesh for each field slot',()=>{
 const items=CATALOG.filter(item=>item.classId==='mire-stalker'&&item.status==='prototype');
 assert.deepEqual(items.map(item=>item.slot),['body','pants','robe','gloves','shoulders','boots']);
});

test('Cinder Witch gates slots on tested mesh availability',()=>{
 const items=CATALOG.filter(item=>item.classId==='cinder-witch'&&item.tier===0&&item.status==='prototype');
 assert.deepEqual(items.map(item=>item.slot),['body','pants','robe','gloves','shoulders','boots']);
});

test('Bone Gardener has six distinct field pieces',()=>{
 const items=CATALOG.filter(item=>item.classId==='bone-gardener'&&item.tier===0&&item.status==='prototype');
 assert.deepEqual(items.map(item=>item.slot),['body','pants','robe','gloves','shoulders','boots']);
});

test('Mirror Duelist has six distinct fitted field pieces',()=>{
 const items=CATALOG.filter(item=>item.classId==='mirror-duelist'&&item.tier===0&&item.status==='prototype');
 assert.deepEqual(items.map(item=>item.slot),['body','pants','robe','gloves','shoulders','boots']);
});

test('Storm Lancer has all six original field assets',()=>{
 const items=CATALOG.filter(item=>item.classId==='storm-lancer'&&item.tier===0&&item.status==='prototype');
 assert.deepEqual(items.map(item=>item.slot),['body','pants','robe','gloves','shoulders','boots']);
});

test('every class ships six editable field items without counting planned grades',()=>{
 for(const cls of CLASSES){
  const items=CATALOG.filter(i=>i.classId===cls.id&&i.tier===0&&i.status==='prototype');
  assert.equal(items.length,6,cls.name);assert(items.every(i=>i.tier===0));
 }
});

test('Masterwork Ironward has dedicated body art without replacing field defaults',()=>{
 const items=CATALOG.filter(i=>i.classId==='ironward'&&!i.variant&&i.tier>0&&i.status==='prototype');
 assert.deepEqual(items.map(i=>i.id),['ironward-body-1','ironward-pants-1','ironward-robe-1','ironward-gloves-1','ironward-shoulders-1','ironward-boots-1']);
 assert.equal(fieldLoadout('ironward').body,'ironward-body-0');
});

test('Masterwork group equips only real pieces, preserving coat slot exclusions',()=>{
 const a=gradeLoadout('ironward',1),r=gradeLoadout('ironward',1,'robe');
 assert.deepEqual(Object.keys(a).sort(),['body','boots','gloves','pants','shoulders']);
 assert.deepEqual(Object.keys(r).sort(),['boots','gloves','robe','shoulders']);
 assert([...Object.values(a),...Object.values(r)].every(id=>id.endsWith('-1')));
 assert.deepEqual(gradeLoadout('mirror-duelist',1),{body:'mirror-duelist-body-1',pants:'mirror-duelist-pants-1',gloves:'mirror-duelist-gloves-1',shoulders:'mirror-duelist-shoulders-1',boots:'mirror-duelist-boots-1'});
 assert.deepEqual(gradeLoadout('mirror-duelist',1,'robe'),{robe:'mirror-duelist-robe-1',gloves:'mirror-duelist-gloves-1',shoulders:'mirror-duelist-shoulders-1',boots:'mirror-duelist-boots-1'});
});

test('Tide Masterwork outfits exclude competing slots',()=>{
 const kit=gradeLoadout('tide-physician',1);assert.deepEqual(Object.keys(kit).sort(),['body','boots','gloves','pants','shoulders']);
 assert.deepEqual(Object.keys(gradeLoadout('tide-physician',1,'robe')).sort(),['boots','gloves','robe','shoulders']);
});

test('Observatory Masterwork has a complete armor layout without switching field kit',()=>{
 assert.deepEqual(Object.keys(gradeLoadout('star-archivist',1)).sort(),['body','boots','gloves','pants','shoulders']);
 assert.equal(fieldLoadout('star-archivist').body,'star-archivist-body-0');
});

test('Greenbriar Masterwork exposes the fitted gear and coat options',()=>{
 assert.deepEqual(Object.keys(gradeLoadout('thornrunner',1)).sort(),['body','boots','gloves','pants','shoulders']);
 assert.equal(gradeLoadout('thornrunner',1,'robe').robe,'thornrunner-robe-1');
 assert.equal(fieldLoadout('thornrunner').body,'thornrunner-body-0');
});

test('Carillon Masterwork fits a matching split coat and a separate chaps layout',()=>{
 const kit=CATALOG.filter(item=>item.classId==='bell-keeper'&&item.tier===1);
 assert.deepEqual(kit.filter(i=>i.status==='prototype').map(i=>i.slot),SLOTS);
 assert.deepEqual(Object.keys(gradeLoadout('bell-keeper',1)).sort(),['body','boots','gloves','pants','shoulders']);
 assert.deepEqual(Object.keys(gradeLoadout('bell-keeper',1,'robe')).sort(),['boots','gloves','robe','shoulders']);
 assert.equal(fieldLoadout('bell-keeper').body,'bell-keeper-body-0');
});

test('Whitepass Masterwork exposes two independent outfit layouts',()=>{
 const kit=CATALOG.filter(i=>i.classId==='frost-shepherd'&&i.tier===1);
 assert.deepEqual(kit.filter(i=>i.status==='prototype').map(i=>i.slot),SLOTS);
 assert.deepEqual(Object.keys(gradeLoadout('frost-shepherd',1)).sort(),['body','boots','gloves','pants','shoulders']);
 assert.deepEqual(Object.keys(gradeLoadout('frost-shepherd',1,'robe')).sort(),['boots','gloves','robe','shoulders']);
});

test('Sun Exile Eclipsed Sun exposes distinct fitted courtwear and travel layers',()=>{
 const kit=CATALOG.filter(i=>i.classId==='sun-exile'&&i.tier===1);
 assert.deepEqual(kit.filter(i=>i.status==='prototype').map(i=>i.slot),SLOTS);
 assert.deepEqual(Object.keys(gradeLoadout('sun-exile',1)).sort(),['body','boots','gloves','pants','shoulders']);
 assert.deepEqual(Object.keys(gradeLoadout('sun-exile',1,'robe')).sort(),['boots','gloves','robe','shoulders']);
});

 test('featured masterwork names are shown without changing equip IDs',()=>{
 const jackets=['Kilnmaster Jacket','Mirror Court Doublet','Dawn Prism Vest','Laurel Pilgrim Woven Wrap','Breakwater Wool Jacket'];
 const classes=['ember-smith','mirror-duelist','glass-oracle','hollow-monk','salt-marshal'];
 assert.deepEqual(classes.map(c=>CATALOG.find(i=>i.id===c+'-body-1').name),jackets);
 assert.equal(CATALOG.find(i=>i.id==='salt-marshal-body-0').name,'Field Salt Marshal Jacket');
 });

test('Ash Regent can use the bodice and trousers or the vented robe',()=>{
 const pattern=CATALOG.filter(i=>i.classId==='cinder-witch'&&i.tier===1&&i.status==='prototype');
 assert.deepEqual(pattern.map(i=>i.slot),SLOTS);
 assert(pattern.every(i=>i.name.startsWith('Ash Regent ')));
 assert.deepEqual(gradeLoadout('cinder-witch',1,'armor'),{body:'cinder-witch-body-1',pants:'cinder-witch-pants-1',gloves:'cinder-witch-gloves-1',shoulders:'cinder-witch-shoulders-1',boots:'cinder-witch-boots-1'});
 assert.deepEqual(gradeLoadout('cinder-witch',1,'robe'),{robe:'cinder-witch-robe-1',gloves:'cinder-witch-gloves-1',shoulders:'cinder-witch-shoulders-1',boots:'cinder-witch-boots-1'});
});

test('Rootwarden wears six piece designs independently in mixed loadouts',()=>{
 const pieces=CATALOG.filter(i=>i.classId==='bone-gardener'&&i.tier===1&&i.status==='prototype');
 assert.deepEqual(pieces.map(i=>i.slot),SLOTS);
 const kit=gradeLoadout('bone-gardener',1);
 assert.deepEqual(equip(kit,{slot:'boots',id:'frost-shepherd-boots-1'}),{...kit,boots:'frost-shepherd-boots-1'});
 assert.deepEqual(gradeLoadout('bone-gardener',1,'robe'),{robe:'bone-gardener-robe-1',gloves:'bone-gardener-gloves-1',shoulders:'bone-gardener-shoulders-1',boots:'bone-gardener-boots-1'});
});

test('Tribunal offers its separate linen pieces and pleated robe as gear',()=>{
 const items=CATALOG.filter(i=>i.classId==='ivory-arbiter'&&i.tier===1&&i.status==='prototype');
 assert.deepEqual(items.map(i=>i.slot),SLOTS);
 assert.deepEqual(gradeLoadout('ivory-arbiter',1,'robe'),{robe:'ivory-arbiter-robe-1',gloves:'ivory-arbiter-gloves-1',shoulders:'ivory-arbiter-shoulders-1',boots:'ivory-arbiter-boots-1'});
});

test('the Morrowtide mantle and separate jacket use independent accessory slots',()=>{
 const items=CATALOG.filter(i=>i.classId==='reef-weaver'&&i.tier===1&&i.status==='prototype');
 assert.deepEqual(items.map(i=>i.slot),SLOTS);
 const coat=gradeLoadout('reef-weaver',1,'robe');
 assert.deepEqual(coat,{robe:'reef-weaver-robe-1',gloves:'reef-weaver-gloves-1',shoulders:'reef-weaver-shoulders-1',boots:'reef-weaver-boots-1'});
 assert.equal(equip(coat,{slot:'shoulders',id:'salt-marshal-shoulders-1'}).robe,'reef-weaver-robe-1');
});

test('Nocturne admits each piece and the concert robe stays a separate preset',()=>{
 const rows=CATALOG.filter(i=>i.classId==='moon-cantor'&&i.tier===1&&i.status==='prototype');
 assert.deepEqual(rows.map(i=>i.slot),SLOTS);
 assert.deepEqual(gradeLoadout('moon-cantor',1,'robe'),{robe:'moon-cantor-robe-1',gloves:'moon-cantor-gloves-1',shoulders:'moon-cantor-shoulders-1',boots:'moon-cantor-boots-1'});
});

test('the two featured silk dresses remain interchangeable robe items',()=>{
 for(const id of ['glass-oracle-robe-2','cinder-witch-robe-2']){
  const item=CATALOG.find(x=>x.id===id);
  assert.equal(item.status,'prototype');
  assert.deepEqual(equip({body:'base',pants:'base',gloves:'g'},item),{robe:id,gloves:'g'});
 }
});
test('Night Heron is an equippable fitted robe compatible with independent boots',()=>{
 const id='storm-lancer-robe-2',item=CATALOG.find(x=>x.id===id);
 assert.equal(item.name,'Night Heron Flight Suit');assert.equal(item.status,'prototype');
 assert.deepEqual(gradeLoadout('storm-lancer',2,'robe'),{robe:id,boots:'storm-lancer-boots-2'});
 assert.deepEqual(equip({body:'base',pants:'base',boots:'mirror-duelist-boots-1'},item),{robe:id,boots:'mirror-duelist-boots-1'});
});

test('Ash Kestrel is an independent equipable outfit, not a renamed Ember coat',()=>{
 const relic=CATALOG.find(x=>x.id==='ember-smith-robe-2');
 const master=CATALOG.find(x=>x.id==='ember-smith-robe-1');
 assert.equal(relic.name,'Ash Kestrel Flight Separates');
 assert.equal(relic.status,'prototype'); assert.notEqual(relic.name,master.name);
 assert.deepEqual(equip({body:'ember-smith-body-1',pants:'ember-smith-pants-1',boots:'ember-smith-boots-1'},relic),{robe:relic.id,boots:'ember-smith-boots-1'});
});
