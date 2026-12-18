import {CATALOG} from './catalog.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {encodeLoadout,decodeLoadout,DEFAULT_LOADOUT} from './loadout.mjs';
test('versioned loadout round trips a mixed outfit and appearance',()=>{
 const data={...DEFAULT_LOADOUT,body:'Mira',hair:'Braids',facialHair:'Stubble',eyes:'Gray',kit:{body:'ironward-body-0',boots:'salt-marshal-boots-0'}};
 assert.deepEqual(decodeLoadout(encodeLoadout(data)),data);
});
test('invalid slots, unknown versions and incompatible items do not enter the rig',()=>{
 assert.equal(decodeLoadout('{}'),null);assert.equal(decodeLoadout('x'.repeat(4501)),null);
 const data=decodeLoadout(JSON.stringify({version:1,face:'Bad',eyes:'Bad',tone:138,kit:{body:'ironward-body-0',robe:'glass-oracle-robe-0',gloves:'thornrunner-pants-0',boots:'storm-lancer-boots-1'}}));
 assert.deepEqual(data,{...DEFAULT_LOADOUT,kit:{robe:'glass-oracle-robe-0'}});
});

test('Jade and Ember portrait choices survive a save with the same independent gear rules',async()=>{
 const {CHARACTER_STYLES,FACES,HAIR}=await import('./appearance.mjs');
 assert.deepEqual(Object.keys(CHARACTER_STYLES),["Liora","LioraFarstep","LioraBowfield","LioraCoppergate","LioraRinghand","LioraFlux","LioraSablepoint","LioraCrossfall","LioraHearthTuck","RaveneEvenshade","RaveneRowan","RaveneVelvet","RaveneVigil","RaveneWitness","Ravene","Nari","NariTravel","NariKeswick","NariEmbassy","NariBellgrove","NariCairncoat","NariLilac","NariBankside","NariKeel","NariWicker","NariAutumn","VesperLedger","VesperWrap","VesperBiasRaglan","VesperInkfall","VesperAlder","Vesper","Veyra","VeyraAshfall","VeyraDuelist","VeyraFrostline","BramHeron","BramGroom","BramRidgeline","BramBridgewatch","BramCitadel","BramKeelcourt","BramGraystep","BramWatchframe","BramHearthsmith","Slate","SlateCitadel","SlateKeelcourt","SlateGraystep","SlateHedgefell","SlateWaymark","SlatePassrider","OrinChoir","OrinHarbor","OrinGlassworker","Kestrel","Lark","SeraRoad","SeraSaddlewing","SeraLoomfall","SeraEstuary","SeraBreakwater","SeraValeRunner","SeraLongRider","SeraCrosswind","SeraSkyloop","Mira","Ivara","IvaraTerrace","IvaraDancer","IvaraLamplight","IvaraWayfarer","SeraLowTie","Sera"]);
 assert.notEqual(CHARACTER_STYLES.Mira.face,CHARACTER_STYLES.Sera.face);
 assert.notEqual(CHARACTER_STYLES.Mira.hair,CHARACTER_STYLES.Sera.hair);
 for(const style of Object.values(CHARACTER_STYLES)){
  const {label,ensemble,boots,...features}=style;
  assert(FACES[features.face] && HAIR.includes(features.hair));
  const slot=CATALOG.find(({id})=>id===ensemble)?.slot;
  assert(slot);
  const wearing={...features,kit:{[slot]:ensemble,boots:boots??'salt-marshal-boots-1',gloves:'frost-shepherd-gloves-1'}};
  assert.deepEqual(decodeLoadout(encodeLoadout(wearing)),wearing);
 }
});

test('Foundry reference presets keep explicitly versioned body, face, groom and kit IDs',async()=>{
 const {CHARACTER_STYLES}=await import('./appearance.mjs');
 const records={
  Lark:['Sera','Lark','Crown ponytail','storm-lancer-robe-2','mirror-duelist-boots-1'],
  Veyra:['Veyra','Nacre','Pewter page','moon-cantor-robe-2','moon-cantor-boots-1'],
  Vesper:['Vesper','Aster','Meridian part','star-archivist-robe-1','star-archivist-boots-1'],
  Nari:['Nari','Nari','Jade chignon','frost-shepherd-robe-2','cinder-witch-boots-1'],
  Ivara:['Ivara','Garnet','Cinder cascade','moon-cantor-robe-1','moon-cantor-boots-1'],
  IvaraTerrace:['Ivara','Garnet','Garnet wayfarer braid','moon-cantor-robe-garnet-terrace','moon-cantor-boots-terrace'],
  IvaraWayfarer:['Ivara','Garnet','Garnet wayfarer braid','moon-cantor-robe-1','moon-cantor-boots-1'],
  Liora:['Liora','Liora','Liora sweep','mirror-duelist-robe-1','mirror-duelist-boots-1'],
  LioraFlux:['Liora','Liora','Liora flux bob','mirror-duelist-robe-1','mirror-duelist-boots-1'],
  LioraSablepoint:['Liora','Liora','Liora sweep','mirror-duelist-robe-sablepoint','mirror-duelist-boots-1'],
  LioraCrossfall:['Liora','Liora','Liora crossfall','mirror-duelist-robe-1','mirror-duelist-boots-1'],
  LioraHearthTuck:['Liora','Liora','Liora hearth tuck','mirror-duelist-robe-1','mirror-duelist-boots-1'],
  Ravene:['Ravene','Sable','Marcel waves','cinder-witch-robe-2','cinder-witch-boots-1'],
  BramHeron:['Bram','Veteran','Low tie','storm-lancer-robe-2','storm-lancer-boots-2']
 };
 for(const [key,expected] of Object.entries(records)){
  const {label,ensemble,boots,...appearance}=CHARACTER_STYLES[key];
  const item={...appearance,kit:{[ensemble==='thornrunner-body-bowfield'?'body':'robe']:ensemble,boots:boots??ensemble.replace(/-robe-\d+$/,'-boots-1')}};
  const fromFile=decodeLoadout(encodeLoadout(item));
  assert.deepEqual([fromFile.body,fromFile.face,fromFile.hair,fromFile.kit.robe,fromFile.kit.boots],expected,key);
 }
});

test('a pre-rebuild v1 save still restores the male face, hair, and separately equipped items',()=>{
 const legacy='{"version":1,"body":"Orin","face":"Square","hair":"Crop","facialHair":"Stubble","eyes":"Hazel","tone":2,"hue":1,"kit":{"body":"ironward-body-1","pants":"ironward-pants-1","boots":"reef-weaver-boots-0"}}';
 const load=decodeLoadout(legacy);
 assert.deepEqual({...load,version:1},JSON.parse(legacy));
 assert.deepEqual(decodeLoadout(encodeLoadout(load)),load);
});
test('Night Witness is an independently selectable Ravene ensemble',async()=>{
 const {CHARACTER_STYLES}=await import('./appearance.mjs');
 assert.equal(CHARACTER_STYLES.RaveneWitness.ensemble,'cinder-witch-witness-coat');
 assert.equal(CHARACTER_STYLES.Ravene.ensemble,'cinder-witch-robe-2');
 for(const k of ['body','face','hair'])assert.equal(CHARACTER_STYLES.Ravene[k],CHARACTER_STYLES.RaveneWitness[k]);
});

test('Cinder Ledger changes gear without replacing Vesper anatomy',async()=>{
 const {CHARACTER_STYLES}=await import('./appearance.mjs');
 const {CATALOG,equip}=await import('./catalog.mjs');
 const original=CHARACTER_STYLES.Vesper,alt=CHARACTER_STYLES.VesperLedger;
 for(const k of ['body','face','hair'])assert.equal(alt[k],original[k]);
 assert.notEqual(alt.ensemble,original.ensemble);
 const coat=CATALOG.find(row=>row.id===alt.ensemble);assert.equal(coat.slot,'robe');
 assert.deepEqual(equip({robe:original.ensemble},coat),{robe:alt.ensemble});
});

test('Inkfall is an independent Vesper haircut without coupling body or face',async()=>{
 const {CHARACTER_STYLES,HAIR}=await import('./appearance.mjs');
 const original=CHARACTER_STYLES.Vesper,alternate=CHARACTER_STYLES.VesperInkfall;
 assert.equal(alternate.hair,'Inkfall drape');assert(HAIR.includes(alternate.hair));assert.notEqual(original.hair,alternate.hair);
 for(const k of ['body','face','ensemble','eyes'])assert.equal(original[k],alternate[k]);
});
