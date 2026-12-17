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
 if(tier===2&&SLOTS[i]==='robe'){if(c.id==='glass-oracle')return 'Jade Court Silk Dress';if(c.id==='cinder-witch')return 'Ember Court Petal Dress';}
 return (tier===1&&MASTERWORK_LABELS[c.id]?.[i]) || (grade+' '+c.name+' '+c.labels[i]);
}
export const CATALOG=CLASSES.flatMap(c=>SLOTS.flatMap((slot,i)=>['Field','Masterwork','Relic'].map((grade,tier)=>({id:c.id+'-'+slot+'-'+tier,classId:c.id,style:c.style,slot,tier,name:catalogName(c,i,grade,tier),status:(tier===2&&slot==='robe'&&(c.id==='glass-oracle'||c.id==='cinder-witch'))||(tier===1&&((c.id==='sun-exile'&&ECLIPSED_READY.includes(slot))||(c.id==='frost-shepherd'&&WHITEPASS_READY.includes(slot))||(c.id==='bell-keeper'&&CARILLON_READY.includes(slot))||c.id==='ember-smith'||c.id==='mirror-duelist'||c.id==='glass-oracle'||c.id==='hollow-monk'||c.id==='salt-marshal'||c.id==='cinder-witch'||c.id==='moon-cantor'||c.id==='reef-weaver'||c.id==='ivory-arbiter'||c.id==='bone-gardener'||c.id==='ironward'||c.id==='tide-physician'||c.id==='star-archivist'||c.id==='thornrunner'))||tier===0&&((c.id==='sun-exile'&&SUN_EXILE_READY.includes(slot))||(c.id==='storm-lancer'&&STORM_READY.includes(slot))||(c.id==='mirror-duelist'&&MIRROR_READY.includes(slot))||(c.id==='bone-gardener'&&BONE_READY.includes(slot))||(c.id==='cinder-witch'&&CINDER_READY.includes(slot))||(c.id==='mire-stalker'&&MIRE_READY.includes(slot))||(c.id==='ink-cartographer'&&INK_READY.includes(slot))||(c.id==='star-archivist'&&STAR_READY.includes(slot))||(c.id==='tide-physician'&&TIDE_READY.includes(slot))||(c.id==='bell-keeper'&&BELL_READY.includes(slot))||(c.id==='ivory-arbiter'&&IVORY_READY.includes(slot))||(c.id==='frost-shepherd'&&FROST_READY.includes(slot))||['ironward','thornrunner','glass-oracle','salt-marshal','ember-smith','hollow-monk','reef-weaver','moon-cantor'].includes(c.id))?'prototype':'planned'}))));
export const CONFLICTS={robe:['body','pants'],body:['robe'],pants:['robe']};
export function equip(kit,item){const next={...kit};for(const slot of CONFLICTS[item.slot]||[])delete next[slot];next[item.slot]=item.id;return next;}

export function gradeLoadout(classId,tier,mode='armor',catalog=CATALOG){
 const items=catalog.filter(item=>item.classId===classId&&item.tier===tier&&item.status==='prototype');
 if(!items.length||(mode==='robe'&&!items.some(item=>item.slot==='robe')))return null;
 return items.reduce((kit,item)=>{
  if(mode==='robe'?(item.slot==='body'||item.slot==='pants'):item.slot==='robe')return kit;
  return equip(kit,item);
 },{});
}
export function fieldLoadout(classId,mode='armor',catalog=CATALOG){
 return gradeLoadout(classId,0,mode,catalog);
}
