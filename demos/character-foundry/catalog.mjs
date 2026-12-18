export const ECLIPSED_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const WHITEPASS_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const CARILLON_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const STORM_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const MIRROR_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const BONE_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const CINDER_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const MIRE_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const SLOTS=['body','pants','robe','gloves','shoulders','boots'];
export const FROST_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const SUN_EXILE_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const IVORY_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const BELL_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const TIDE_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const STAR_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
export const INK_READY=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
const classes=[
 ['ironward','Ironward','Bastion plate','Cuirass','Chausses','Guardcoat','Gauntlets','Pauldrons','Sabatons','plate',0xa78652,0x3b464b],
 ['thornrunner','Thornrunner','Briar leathers','Jack','Leggings','Mantlecoat','Bracers','Leaf guards','Trail boots','leather',0x9a8757,0x384832],
 ['glass-oracle','Glass Oracle','Prism ordination','Vest','Pleated legs','Oracle robe','Cuffs','Prism yoke','Silk tread','robe',0xa4c4d3,0x405570],
 ['salt-marshal','Salt Marshal','Brine officer','Jacket','Trousers','Watch coat','Gloves','Epaulettes','Deck boots','coat',0xa89d85,0x364e5a],
 ['ember-smith','Ember Smith','Foundry harness','Apron vest','Work pants','Forge coat','Smith gloves','Heat shields','Forge boots','leather',0xd0874a,0x613830],
 ['hollow-monk','Hollow Monk','Pilgrim wraps','Wrap top','Bandaged shins','Pilgrim robe','Hand wraps','Prayer scarf','Soft shoes','robe',0xd0bb9f,0x58534b],
 ['reef-weaver','Reef Weaver','Mother-of-pearl scales','Scale shirt','Scale legs','Reef kimono','Shell cuffs','Coral shoulders','Reef boots','scale',0xadc0ad,0x426f6b],
 ['moon-cantor','Moon Cantor','Nocturne vestments','Corslet','Tights','Cantor robes','Moonsilver cuffs','Crescent pads','Velvet boots','robe',0xb4b0d1,0x44405f],
 ['storm-lancer','Storm Lancer','Lightning harness','Brigandine','Leg guards','Riding coat','Riding gauntlets','Wind flanges','Spurred boots','plate',0x9daec5,0x33455e],
 ['cinder-witch','Cinder Witch','Ash-garden robes','Laced bodice','Split leggings','Witch robe','Ember cuffs','Feather mantle','Ash boots','robe',0xd69a73,0x513a3d],
 ['mire-stalker','Mire Stalker','Moss wraps','Hide tunic','Waders','Mire cloakcoat','Hide gloves','Reed shoulders','Marsh boots','leather',0x9b9b57,0x494834],
 ['ivory-arbiter','Ivory Arbiter','Carved bone plate','Breast shell','Bone guards','Judicial coat','Ivory gloves','Arbiter shoulders','Bone greaves','plate',0xd9c5a6,0x504755],
 ['bell-keeper','Bell Keeper','Carillon mail','Mail shirt','Linked leggings','Bellcoat','Mail mitts','Bell guards','Mail boots','scale',0xb69863,0x575040],
 ['frost-shepherd','Frost Shepherd','Alpine wool','Fur-lined tunic','Wool trousers','Alpine coat','Fur mitts','Pelt yoke','Snow boots','coat',0xc1b0a0,0x4c6471],
 ['sun-exile','Sun Exile','Dune lamellar','Sun cuirass','Sash trousers','Exile coat','Sash gloves','Lamellar pauldrons','Dune boots','scale',0xe0aa54,0x775447],
 ['ink-cartographer','Ink Cartographer','Surveyor tailoring','Pocket vest','Field pants','Survey coat','Drawing gloves','Map case straps','Travel boots','coat',0xa6b6aa,0x384744],
 ['bone-gardener','Bone Gardener','Ossuary workwear','Laced vest','Patchwork pants','Garden robe','Pruning wraps','Knotwood shoulders','Field clogs','leather',0xbea580,0x61594d],
 ['mirror-duelist','Mirror Duelist','Tournament finesse','Duelist jacket','Fitted hosiery','Trial coat','Fencing gloves','Mirror guards','Court boots','plate',0xbac6d1,0x512f48],
 ['tide-physician','Tide Physician','Open-water medic','Medic bib','Deck trousers','Physician gown','Sterile gloves','Medic yoke','Deck shoes','coat',0xd2c3a7,0x42615f],
 ['star-archivist','Star Archivist','Astral brocade','Brocade vest','Gathered trousers','Archive robe','Star cuffs','Astral mantle','Archive shoes','robe',0xc3a86d,0x393752],
];
export const CLASSES=classes.map(([id,name,style,...rest])=>({id,name,style,labels:rest.slice(0,6),family:rest[6],metal:rest[7],cloth:rest[8]}));
const MASTERWORK_LABELS=Object.freeze({
 'ember-smith':['Kilnmaster Jacket','Kilnmaster Work Trousers','Kilnmaster Duster','Kilnmaster Copper Cuffs','Kilnmaster Shoulder Guards','Kilnmaster Steel-Toe Boots'],
 'mirror-duelist':['Mirror Court Doublet','Mirror Court Trousers','Mirror Court Tailcoat','Mirror Court Kidskin Gloves','Mirror Court Silver Guards','Mirror Court Soft Boots'],
 'glass-oracle':['Dawn Prism Vest','Dawn Prism Pleated Trousers','Dawn Prism Aquamarine Coat','Dawn Prism Glazed Cuffs','Dawn Prism Ivory Yoke','Dawn Prism Jade Boots'],
 'hollow-monk':['Laurel Pilgrim Woven Wrap','Laurel Pilgrim Trek Trousers','Laurel Pilgrim Longcoat','Laurel Pilgrim Hand Wraps','Laurel Pilgrim Cloth Mantle','Laurel Pilgrim Soft Boots'],
 'moon-cantor':['Nocturne Cropped Doublet','Nocturne Silk Breeches','Nocturne Concert Robe','Nocturne Velvet Gloves','Nocturne Silver Shoulder Drape','Nocturne Midnight Boots'],
 'reef-weaver':['Morrowtide Cork Jacket','Morrowtide Tide Trousers','Morrowtide Rain Mantle','Morrowtide Wire Gloves','Morrowtide Overlap Shoulders','Morrowtide Sealskin Boots'],
 'ivory-arbiter':['Tribunal Linen Doublet','Tribunal Court Breeches','Tribunal Pleated Robe','Tribunal Ribbed Gloves','Tribunal Ivory Shoulder Yoke','Tribunal Riding Boots'],
 'bone-gardener':['Rootwarden Seed Jacket','Rootwarden Reinforced Trousers','Rootwarden Nursery Coat','Rootwarden Work Gloves','Rootwarden Carry Yoke','Rootwarden Loam Boots'],
 'cinder-witch':['Ash Regent Bodice','Ash Regent Riding Layers','Ash Regent Velvet Coat','Ash Regent Wrist Wraps','Ash Regent Leaf Mantle','Ash Regent Lace Boots'],
 'salt-marshal':['Breakwater Wool Jacket','Breakwater Deck Trousers','Breakwater Waxed Longcoat','Breakwater Leather Gloves','Breakwater Sewn Epaulettes','Breakwater Deck Boots']
});
function catalogName(c,i,grade,tier){
 if(tier===2&&SLOTS[i]==='boots'&&c.id==='storm-lancer')return 'Night Heron Tall Flight Boots';
 if(tier===2&&SLOTS[i]==='boots'&&c.id==='mirror-duelist')return 'Lunar Courier Jade Riding Boots';
 if(tier===2&&SLOTS[i]==='robe'){if(c.id==='frost-shepherd')return 'Inkpetal Dance Silks';if(c.id==='mirror-duelist')return 'Lunar Courier Riding Silks';if(c.id==='ember-smith')return 'Ash Kestrel Flight Separates';if(c.id==='moon-cantor')return 'Glass Choir Concert Habit';if(c.id==='storm-lancer')return 'Night Heron Flight Suit';if(c.id==='glass-oracle')return 'Jade Court Silk Dress';if(c.id==='cinder-witch')return 'Ember Court Petal Dress';}
 return (tier===1&&MASTERWORK_LABELS[c.id]?.[i]) || (grade+' '+c.name+' '+c.labels[i]);
}
export const CATALOG=CLASSES.flatMap(c=>SLOTS.flatMap((slot,i)=>['Field','Masterwork','Relic'].map((grade,tier)=>({id:c.id+'-'+slot+'-'+tier,classId:c.id,style:c.style,slot,tier,name:catalogName(c,i,grade,tier),status:(tier===2&&slot==='boots'&&(c.id==='mirror-duelist'||c.id==='storm-lancer'))||(tier===2&&slot==='robe'&&(c.id==='frost-shepherd'||c.id==='mirror-duelist'||c.id==='ember-smith'||c.id==='moon-cantor'||c.id==='storm-lancer'||c.id==='glass-oracle'||c.id==='cinder-witch'))||(tier===1&&((c.id==='sun-exile'&&ECLIPSED_READY.includes(slot))||(c.id==='frost-shepherd'&&WHITEPASS_READY.includes(slot))||(c.id==='bell-keeper'&&CARILLON_READY.includes(slot))||c.id==='ember-smith'||c.id==='mirror-duelist'||c.id==='glass-oracle'||c.id==='hollow-monk'||c.id==='salt-marshal'||c.id==='cinder-witch'||c.id==='moon-cantor'||c.id==='reef-weaver'||c.id==='ivory-arbiter'||c.id==='bone-gardener'||c.id==='ironward'||c.id==='tide-physician'||c.id==='star-archivist'||c.id==='thornrunner'))||tier===0&&((c.id==='sun-exile'&&SUN_EXILE_READY.includes(slot))||(c.id==='storm-lancer'&&STORM_READY.includes(slot))||(c.id==='mirror-duelist'&&MIRROR_READY.includes(slot))||(c.id==='bone-gardener'&&BONE_READY.includes(slot))||(c.id==='cinder-witch'&&CINDER_READY.includes(slot))||(c.id==='mire-stalker'&&MIRE_READY.includes(slot))||(c.id==='ink-cartographer'&&INK_READY.includes(slot))||(c.id==='star-archivist'&&STAR_READY.includes(slot))||(c.id==='tide-physician'&&TIDE_READY.includes(slot))||(c.id==='bell-keeper'&&BELL_READY.includes(slot))||(c.id==='ivory-arbiter'&&IVORY_READY.includes(slot))||(c.id==='frost-shepherd'&&FROST_READY.includes(slot))||['ironward','thornrunner','glass-oracle','salt-marshal','ember-smith','hollow-monk','reef-weaver','moon-cantor'].includes(c.id))?'prototype':'planned'}))));
CATALOG.push({id:'thornrunner-ash-fern-bracers',classId:'thornrunner',style:'coat',slot:'gloves',tier:2,variant:true,name:'Ash Fern Hinged Bracers',status:'prototype'});
CATALOG.push({id:'tide-physician-tideweave-gloves',classId:'tide-physician',style:'robe',slot:'gloves',tier:2,variant:true,name:'Tideweave Fitted Gloves',status:'prototype'});
CATALOG.push({id:'star-archivist-dusk-selvedge',classId:'star-archivist',style:'robe',slot:'shoulders',tier:2,variant:true,name:'Dusk Selvedge Shoulder Scarf',status:'prototype'});
CATALOG.push({id:'thornrunner-willow-grip',classId:'thornrunner',style:'coat',slot:'gloves',tier:2,variant:true,name:'Willow Grip Training Gloves',status:'prototype'});
CATALOG.push({id:'cinder-witch-blackberry-dress-gloves',classId:'cinder-witch',style:'robe',slot:'gloves',tier:2,variant:true,name:'Blackberry Dress Gloves',status:'prototype'});
CATALOG.push({id:'cinder-witch-pants-merlot-pocket',classId:'cinder-witch',style:'robe',slot:'pants',tier:2,variant:true,name:'Merlot Pocket Formal Trousers',status:'prototype'});
CATALOG.push({id:'storm-lancer-saddlewrap',classId:'storm-lancer',style:'coat',slot:'gloves',tier:2,variant:true,name:'Saddlewrap Riding Gloves',status:'prototype'});
CATALOG.push({id:'storm-lancer-loomfall-sleeveless',classId:'storm-lancer',style:'coat',slot:'robe',tier:2,variant:true,name:'Loomfall Sleeveless Riding Wool',status:'prototype'});
CATALOG.push({id:'storm-lancer-loomfall',classId:'storm-lancer',style:'coat',slot:'robe',tier:2,variant:true,name:'Loomfall Riding Wool',status:'prototype'});
CATALOG.push({id:'ironward-robe-citadel-gather',classId:'ironward',style:CLASSES.find(c=>c.id==='ironward').style,slot:'robe',tier:3,variant:true,name:'Citadel Gather Wool Overcoat',status:'prototype'});
CATALOG.push({id:'storm-lancer-robe-keelcourt',classId:'storm-lancer',style:CLASSES.find(c=>c.id==='storm-lancer').style,slot:'robe',tier:3,variant:true,name:'Keelcourt Split-Front Quilted Vest',status:'prototype'});
CATALOG.push({id:'thornrunner-robe-graystep',classId:'thornrunner',style:CLASSES.find(c=>c.id==='thornrunner').style,slot:'robe',tier:3,variant:true,name:'Graystep Double Welt and Riding Trousers',status:'prototype'});
CATALOG.push({id:'thornrunner-boots-stirrup',classId:'thornrunner',style:CLASSES.find(c=>c.id==='thornrunner').style,slot:'boots',tier:3,variant:true,name:'Graystep Stirrup Boots',status:'prototype'});
CATALOG.push({id:'star-archivist-bias-raglan',classId:'star-archivist',style:CLASSES.find(c=>c.id==='star-archivist').style,slot:'robe',tier:2,variant:true,name:'Vesper Bias Raglan Field Wrap',status:'prototype'});
CATALOG.push({id:'star-archivist-lune-wrap',classId:'star-archivist',style:CLASSES.find(c=>c.id==='star-archivist').style,slot:'robe',tier:2,variant:true,name:'Vesper Two-Leaf Field Wrap',status:'prototype'});
CATALOG.push({id:'bell-keeper-robe-passrider',classId:'bell-keeper',style:CLASSES.find(c=>c.id==='bell-keeper').style,slot:'robe',tier:3,variant:true,name:'Passrider Riding Twill and Dispatch Wallet',status:'prototype'});
CATALOG.push({id:'salt-marshal-robe-bridgewatch',classId:'salt-marshal',style:CLASSES.find(c=>c.id==='salt-marshal').style,slot:'robe',tier:3,variant:true,name:'Indigo Bridgewatch Greatcoat',status:'prototype'});
CATALOG.push({id:'ember-smith-robe-hearthsmith',classId:'ember-smith',style:CLASSES.find(c=>c.id==='ember-smith').style,slot:'robe',tier:3,variant:true,name:'Hearthsmith Canvas and Hide Apron',status:'prototype'});
CATALOG.push({id:'moon-cantor-robe-glassworker',classId:'moon-cantor',style:CLASSES.find(c=>c.id==='moon-cantor').style,slot:'robe',tier:3,variant:true,name:'Glassworker Linen and Split Apron',status:'prototype'});
CATALOG.push({id:'moon-cantor-robe-frostline',classId:'moon-cantor',style:CLASSES.find(c=>c.id==='moon-cantor').style,slot:'robe',tier:3,variant:true,name:'Frostline Wrap and Trousers',status:'prototype'});
CATALOG.push({id:'frost-shepherd-travel-silk',classId:'frost-shepherd',style:'coat',slot:'robe',tier:2,variant:true,name:'River Path Travel Silks',status:'prototype'});
CATALOG.push({id:'frost-shepherd-riding-tunic',classId:'frost-shepherd',style:'coat',slot:'robe',tier:2,variant:true,name:'Keswick Riding Tunic',status:'prototype'});
CATALOG.push({id:'mirror-duelist-gloves-ringhand',classId:'mirror-duelist',style:'coat',slot:'gloves',tier:2,variant:true,name:'Ringhand Tapered Leather Bracers',status:'prototype'});
CATALOG.push({id:'thornrunner-body-bowfield',classId:'thornrunner',style:'coat',slot:'body',tier:3,variant:true,name:'Bowfield Short Petal Jacket',status:'prototype'});
CATALOG.push({id:'mirror-duelist-body-evenrill',classId:'mirror-duelist',style:'plate',slot:'body',tier:3,variant:true,name:'Evenrill Independently Cut Wrap',status:'prototype'});
CATALOG.push({id:'mirror-duelist-body-coppergate',classId:'mirror-duelist',style:'plate',slot:'body',tier:3,variant:true,name:'Coppergate Short Jacket · Cinched',status:'prototype'});
CATALOG.push({id:'mirror-duelist-body-coppergate-open',classId:'mirror-duelist',style:'plate',slot:'body',tier:3,variant:true,name:'Coppergate Short Jacket · Relaxed',status:'prototype'});
CATALOG.push({id:'mirror-duelist-pants-auroraline',classId:'mirror-duelist',style:'plate',slot:'pants',tier:3,variant:true,name:'Auroraline Curved-Panel Trousers',status:'prototype'});
CATALOG.push({id:'mirror-duelist-boots-slipstream',classId:'mirror-duelist',style:'plate',slot:'boots',tier:3,variant:true,name:'Slipstream Fitted Mid-Calf Boots',status:'prototype'});
CATALOG.push({id:'mirror-duelist-robe-farstep',classId:'mirror-duelist',style:'plate',slot:'robe',tier:3,variant:true,name:'Farstep Sateen Outrider',status:'prototype'});
CATALOG.push({id:'mirror-duelist-robe-ringhand',classId:'mirror-duelist',style:'plate',slot:'robe',tier:3,variant:true,name:'Ringhand Training Separates',status:'prototype'});
CATALOG.push({id:'frost-shepherd-bellgrove-boots',classId:'frost-shepherd',style:'coat',slot:'boots',tier:2,variant:true,name:'Bellgrove Ceremony Boots',status:'prototype'});
CATALOG.push({id:'frost-shepherd-lilac-step',classId:'frost-shepherd',style:'coat',slot:'boots',tier:2,variant:true,name:'Lilac Step Silk Ankle Boots',status:'prototype'});
CATALOG.push({id:'frost-shepherd-embassy-jacket',classId:'frost-shepherd',style:'coat',slot:'robe',tier:2,variant:true,name:'Embassy Midnight Jacket',status:'prototype'});
CATALOG.push({id:'frost-shepherd-river-cairncoat',classId:'frost-shepherd',style:'coat',slot:'robe',tier:2,variant:true,name:'Silt Cairn Split Overcoat',status:'prototype'});
CATALOG.push({id:'frost-shepherd-reedclasp',classId:'frost-shepherd',style:'coat',slot:'gloves',tier:2,variant:true,name:'Reedclasp Silk Wrist Tie',status:'prototype'});
CATALOG.push({id:'frost-shepherd-keel-rider',classId:'frost-shepherd',style:'coat',slot:'robe',tier:2,variant:true,name:'Keel Rider Striped Coat',status:'prototype'});
CATALOG.push({id:'frost-shepherd-wicker-current',classId:'frost-shepherd',style:'coat',slot:'robe',tier:2,variant:true,name:'Wicker Current Bias Coat',status:'prototype'});
CATALOG.push({id:'frost-shepherd-autumn-harvest',classId:'frost-shepherd',style:'coat',slot:'robe',tier:2,variant:true,name:'Autumn Harvest Pleated Silk',status:'prototype'});
CATALOG.push({id:'moon-cantor-boots-frostline',classId:'moon-cantor',style:CLASSES.find(c=>c.id==='moon-cantor').style,slot:'boots',tier:3,variant:true,name:'Frostline Split-Sole Spats',status:'prototype'});
CATALOG.push({id:'frost-shepherd-river-boots',classId:'frost-shepherd',style:'coat',slot:'boots',tier:2,variant:true,name:'River Path Supple Gaiters',status:'prototype'});
CATALOG.push({id:'moon-cantor-boots-terrace',classId:'moon-cantor',style:'boots',slot:'boots',tier:2,variant:true,name:'Terrace Calfskin Riding Boots',status:'prototype'});
CATALOG.push({id:'moon-cantor-robe-garnet-terrace',classId:'moon-cantor',style:'robe',slot:'robe',tier:2,variant:true,name:'Garnet Terrace Silks',status:'prototype'});
CATALOG.push({id:'cinder-witch-witness-coat',classId:'cinder-witch',style:'coat',slot:'robe',tier:2,variant:true,name:'Night Witness Waistcoat',status:'prototype'});
CATALOG.push({id:'thornrunner-waymark-gaiters',classId:'thornrunner',style:CLASSES.find(c=>c.id==='thornrunner').style,slot:'boots',tier:1,variant:true,name:'Waymark Pocket Gaiters',status:'prototype'});
CATALOG.push({id:'thornrunner-robe-bridgewarden',classId:'thornrunner',style:CLASSES.find(c=>c.id==='thornrunner').style,slot:'robe',tier:3,variant:true,name:'Bridgeward Canvas Field Coat',status:'prototype'});
CATALOG.push({id:'mirror-duelist-robe-sablepoint',classId:'mirror-duelist',style:'plate',slot:'robe',tier:3,variant:true,name:'Sablepoint Fencing Doublet',status:'prototype'});
CATALOG.push({id:'storm-lancer-saddlewing',classId:'storm-lancer',style:'coat',slot:'robe',tier:2,variant:true,name:'Saddlewing Riding Silks',status:'prototype'});
CATALOG.push({id:'storm-lancer-road-silk',classId:'storm-lancer',style:'coat',slot:'robe',tier:2,variant:true,name:'Night Road Silks',status:'prototype'});
CATALOG.push({id:'star-archivist-cinder-ledger',classId:'star-archivist',style:CLASSES.find(c=>c.id==='star-archivist').style,slot:'robe',tier:2,variant:true,name:'Cinder Ledger Scholar Coat',status:'prototype'});
CATALOG.push({id:'cinder-witch-evenshade-coat',classId:'cinder-witch',style:'coat',slot:'robe',tier:2,variant:true,name:'Evenshade Bias Coat',status:'prototype'});
CATALOG.push({id:'cinder-witch-evenshade-boots',classId:'cinder-witch',style:'coat',slot:'boots',tier:2,variant:true,name:'Evenshade Close Boots',status:'prototype'});
CATALOG.push({id:'moon-cantor-after-dark-trousers',classId:'moon-cantor',style:'robe',slot:'pants',tier:2,variant:true,name:'After Dark Bias Trousers',status:'prototype'});
CATALOG.push({id:'moon-cantor-ivory-bias-tunic',classId:'moon-cantor',style:'robe',slot:'body',tier:2,variant:true,name:'Ivory Bias Tunic',status:'prototype'});
CATALOG.push({id:'moon-cantor-silvercourt-gloves',classId:'moon-cantor',style:'robe',slot:'gloves',tier:2,variant:true,name:'Silvercourt Ribbon Gloves',status:'prototype'});
CATALOG.push({id:'ivory-arbiter-pants-bonewake',classId:'ivory-arbiter',style:'plate',slot:'pants',tier:2,variant:true,name:'Bonewake Articulated Skirt Guard',status:'prototype'});
CATALOG.push({id:'thornrunner-pants-fernbank',classId:'thornrunner',style:'leather',slot:'pants',tier:2,variant:true,name:'Fernbank Bias Travel Wrap',status:'prototype'});
CATALOG.push({id:'thornrunner-pants-ashvale',classId:'thornrunner',style:'leather',slot:'pants',tier:2,variant:true,name:'Ashvale Bias Riding Skort',status:'prototype'});
CATALOG.push({id:'moon-cantor-sawtooth-skirt',classId:'moon-cantor',style:'robe',slot:'pants',tier:2,variant:true,name:'Sawtooth Bias Skirt',status:'prototype'});
CATALOG.push({id:'moon-cantor-tidebone-overboots',classId:'moon-cantor',style:'robe',slot:'boots',tier:2,variant:true,name:'Tidebone Slant Overboots',status:'prototype'});
CATALOG.push({id:'ink-cartographer-pants-oxbow',classId:'ink-cartographer',style:'coat',slot:'pants',tier:2,variant:true,name:'Oxbow Double-Waist Travel Trousers',status:'prototype'});
CATALOG.push({id:'ink-cartographer-body-cairnline',classId:'ink-cartographer',style:'coat',slot:'body',tier:3,variant:true,name:'Cairnline Slate Field Jacket',status:'prototype'});
CATALOG.push({id:'ink-cartographer-body-cairnline-raglan',classId:'ink-cartographer',style:'coat',slot:'body',tier:3,variant:true,name:'Cairnline Raglan Field Jacket',status:'prototype'});
CATALOG.push({id:'salt-marshal-pants-glenmark',classId:'salt-marshal',style:CLASSES.find(c=>c.id==='salt-marshal').style,slot:'pants',tier:2,variant:true,name:'Glenmark Saddle Breeches',status:'prototype'});
CATALOG.push({id:'ember-smith-pants-quarry-loom',classId:'ember-smith',style:CLASSES.find(c=>c.id==='ember-smith').style,slot:'pants',tier:2,variant:true,name:'Quarry Loom Split Apron and Trousers',status:'prototype'});
export const CONFLICTS={robe:['body','pants'],body:['robe'],pants:['robe']};
export function equip(kit,item){const next={...kit};for(const slot of CONFLICTS[item.slot]||[])delete next[slot];next[item.slot]=item.id;return next;}

export function gradeLoadout(classId,tier,mode='armor',catalog=CATALOG){
 const items=catalog.filter(item=>item.classId===classId&&item.tier===tier&&!item.variant&&item.status==='prototype');
 if(!items.length||(mode==='robe'&&!items.some(item=>item.slot==='robe')))return null;
 return items.reduce((kit,item)=>{
  if(mode==='robe'?(item.slot==='body'||item.slot==='pants'):item.slot==='robe')return kit;
  return equip(kit,item);
 },{});
}
export function fieldLoadout(classId,mode='armor',catalog=CATALOG){
 return gradeLoadout(classId,0,mode,catalog);
}
