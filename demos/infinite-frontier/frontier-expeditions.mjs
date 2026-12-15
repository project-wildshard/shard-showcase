import {FROST_SKIFF_CROSSING} from './frostglass-inlet-skiff-route.mjs';
import {EMBER_QUARRY_TRAVERSED} from './emberbraid-quarry-expedition.mjs';
import {RUSTSPAN} from './emberbraid-rustspan-field.mjs';
import {EMBER_GAUGE_RECORDED,EMBER_STATION} from './emberbraid-gauge-field.mjs';
import {NACRE_HARP_STRAIT,NACRE_STAVE_LANDING} from './nacre-coast-skiff-route.mjs';
import {opalGauges} from './opal-gauge-field.mjs';
import {sillMapPin} from './arc-vault-sill-site.mjs';
import {farExpeditions} from './frontier-far-expeditions.mjs';
import {landmarks} from './frontier-atlas-model.mjs';
const mark=(id)=>landmarks.find(a=>a.id===id);
export const expeditions=[
 ...farExpeditions,
 {id:'frostglass-needle-crossing',title:'Over Frostglass',brief:'Cross the inlet between the timber quays beneath the Needle Islands.',
  goals:[{id:FROST_SKIFF_CROSSING,name:'Moor at Needle Quay',hint:'Press F to board at Coldwater Quay. Steer across the middle of the lake, slow down beside the opposite dock, then press F to moor.',mark:mark('frostglass-coldwater-quay')}]},

 {id:'emberbraid-quarry-expedition',title:'The Road to Copper Quarry',
  brief:'Cross Rustspan from the east bank and climb the long quarry road to the ledge.',
  goals:[{id:EMBER_QUARRY_TRAVERSED,name:'Walk from Rustspan to Copper Quarry',hint:'Start on the east side of Rustspan. Cross on foot and follow the marked road all the way to the top.',mark:RUSTSPAN}]},

 {id:'emberbraid-sluice-expedition',title:'A Reading at Reed Gate',
  brief:'Follow the Saffron Bar towpath into the willow bend and read the gauge under the canvas.',
  goals:[{id:EMBER_GAUGE_RECORDED,name:'Record the Sluice Gauge waterline',hint:'Approach the bronze face on foot and press E.',mark:EMBER_STATION}]},

 {id:'nacre-boat-passage',title:'Through the Inner Narrows',brief:'Take the Nacre skiff from Salt Landing through the channel and moor at Glass Beach.',
  goals:[{id:'nacre-narrows-crossed-by-skiff',name:'Cross the Nacre Narrows by skiff',hint:'Board on the Salt Landing deck with F. Follow the marked channel and moor at Glass Beach with F.',mark:mark('nacre-landing-west')}]},

 {id:'nacre-outer-harp-expedition',title:'Under the Outer Harp',brief:'Sail out from Salt Landing past the western edge of Shell Islet and pass beneath the stone arch.',
  goals:[{id:NACRE_HARP_STRAIT,name:'Sail beneath the Outer Harp',hint:'Board at Salt Landing with F. Follow the Outer Harp line in the Atlas and sail between the shoal feet, towards the open sea.',mark:mark('nacre-landing-west')}]},

 {id:'nacre-stavehaven-expedition',title:'Landfall at Stavehaven',
  brief:'Sail beneath the Outer Harp and follow the outer water to Stavehaven Landing.',
  goals:[{id:NACRE_STAVE_LANDING,name:'Moor on the far island',hint:'From Salt Landing, go under the Outer Harp, follow the Stavehaven line and slow beside the covered dock. Press F to moor.',mark:mark('nacre-landing-west')}]},
 {id:'nacre-tide-ledger',title:'The Salt Market Ledger',brief:'Follow Nacre’s coastal road through the canvas stalls and read the tide record.',
  goals:[{id:'nacre-salt-ledger-recorded',name:'Record the market tide ledger',hint:'Approach the brass ledger marker by the blue canopy on foot and press E.',mark:mark('nacre-salt-market-ledger')}]},

 {id:'morrowpine-watershed',title:'From Rainsong to Greyglass',
  brief:'Cross the footbridge, climb past Feather Falls, and enter the reading at Greyglass without leaving the ground.',
  goals:[{id:'morrowpine-watershed-journey',name:'Walk the watershed end to end',hint:'Start at the near Rainsong bridgehead. Stay on foot to Fallbank Shelf and the watershed trail, then record the waterline at Greyglass.',mark:mark('morrowpine-rainsong-bridge')??mark('morrowpine-basin')}]},

 {id:'greyglass-survey',title:'The Greyglass Waterline',brief:'Reach the high tarn and take a reading at the open timber pavilion.',
  goals:[{id:'greyglass-water-survey-recorded',name:'Record the Greyglass waterline',hint:'Approach the brass dial on foot and press E to record its bearing.',mark:mark('morrowpine-tarn-surveyor')}]},

 {id:'nacre-keeper',title:'The Pearl Light',brief:'Walk up to the Pearl Lantern on Nacre’s coast and light its bronze lens.',
  goals:[{id:'nacre-pearl-lantern-lit',name:'Light the Pearl Lantern',hint:'Approach the arched opening on foot and press E next to the entrance.',mark:mark('nacre-pearl-lantern')}]},

 {id:'nacre-pearl-narrows',title:'Across the Pearl Narrows',
  brief:'Follow a shingle bar out of Nacre, swim the channel, then walk onto Shell Islet.',
  goals:[{id:'nacre-shell-islet-landing',name:'Make landfall on Shell Islet',
   hint:'Start at the mainland Narrows marker. Stay near the sandbar, swim the low part, and walk up the island ramp.',mark:mark('nacre-pearl-narrows')}]},

 {id:'opal-punting-from-reed-pier',title:'Across the High Water',brief:'Take the punt out on the third lake.',goals:[{id:'opal-punt-on-the-lake',name:'Take the Opal punt out from Reed Pier',hint:'Walk to the shelter, board with F, and pole at least 150 m out on the level lake.',mark:mark('opal-reed-pier')}]},

 {id:'opal-terrace-survey',title:'Three Levels of Opal',brief:'Follow the dry rim and record the three stepped watermarks.',goals:opalGauges.map(p=>({id:p.id,name:'Record '+p.title+' at '+p.level+' m',hint:'Walk up to the brass-topped gauge and press E.',mark:p}))},
 {id:'kestrel-mile-arch',title:'A Mile in Slate',brief:'Find the old Mile Arch in the western reach of Kestrel Gates.',goals:[{id:'kestrel-mile-etched',name:'Trace the slate register',hint:'Walk through the stone opening and press E at the tablet beyond it.',mark:mark('kestrel-waystone')}]},

 {id:'shop-below-the-firs',title:'The Willow Mill',brief:'Walk down to the mill and put its waterwheel in motion.',goals:[{id:'cloudroot-mill-open',name:'Start the Willow Mill wheel',hint:'Approach the mill from its open bank and press E.',mark:mark('cloudroot-watermill')}]},
 {id:'across-the-eastern-arc',title:'Across the Eastern Arc',brief:'Set a bearing from the survey rings to the broken volcano.',
  goals:[
   {id:'arc-sill-calibrated',name:'Align the First Arc survey rings',hint:'Land by the slate circle, walk up to the brass rings and press E.',mark:sillMapPin},
   {id:'arc-crown-foot-arrival',name:'Land and walk at the Crown Cirque',hint:'Raise the sail and chart the Crown. Land on the marked shoulder and walk a few steps on the ground.',mark:mark('arc-crown-cirque')},
  ]},
 {id:'arc-sightlines',title:'The First Arc Sightline',brief:'Land on the high survey terrace and send a calibration beam up the eastern sky.',
  goals:[{id:'arc-sill-calibrated',name:'Align the First Arc survey rings',hint:'Land beside the slate survey circle. Step up to the base of the bronze rings and press E.',mark:sillMapPin}]},

 {id:'salt-road',title:'The Salt Road',brief:'Follow the hearths from the valley to a far shore.',
  goals:[
   {id:'bridgewatch-recorded',name:'Record Bridgewatch Hollow',hint:'Walk to the hearth and press E.',mark:{...mark('bridgewatch'),x:-202.1,z:-318.24}},
   {id:'blackglass-lit',name:'Light the Blackglass Signal',hint:'Turn the signal wheel on the western headland.',mark:mark('blackglass')},
   {id:'cairn-mooring',name:'Moor the skiff at Cairn Watch',hint:'Board at Blackglass Quay. Slow down at the far ramp and press F.',mark:mark('blackglass-harbor')},
   {id:'cairn-recorded',name:'Record Cairn Watch',hint:'Follow the cliff ramp and press E at the marker.',mark:mark('cairn-watch')},
  ]},
 {id:'highfold-underpass',title:'Beneath Highfold',brief:'Find the way through the glacier rather than climbing over it.',goals:[
   {id:'highfold-through',name:'Walk through the Highfold Ice Gallery',hint:'The path begins at the snowy entrance and exits on the far side.',mark:mark('highfold-ice-gallery')},
  ]},
 {id:'reedwater-canopy-blind',title:'Through the Cypress',brief:'Follow the older Rookery walk into the backwater and raise its reed blind.',
  goals:[{id:'reedwater-canopy-blind-opened',name:'Open the Canopy Blind',hint:'After the Rookery gate, take the curved walkway and use the blind lever.',mark:mark('reedwater-canopy-blind')}]},
 {id:'ochre-siltworks',title:'Rust and Running Water',brief:'Cross the caldera’s weathered terraces and open the old intake.',
  goals:[{id:'ochre-siltworks-running',name:'Bring the Ochre flume back to life',hint:'Walk through the two stone arches and open the brass intake lever.',mark:mark('ochre-siltworks')}]},
 {id:'whitecrown-steam',title:'The Warm Side of Winter',brief:'Follow the snowy bench past three rising mineral baths.',
  goals:[{id:'whitecrown-thermals-recorded',name:'Record Whitecrown’s steam terraces',hint:'Stay on the western bank and press E at the brass survey marker.',mark:mark('whitecrown-thermals')}]},
 {id:'up-to-skyshard',title:'Above the Clouds',brief:'Fly to the floating shelf and find its archway.',
  goals:[{id:'skyshard-recorded',name:'Record Skyshard Reach',hint:'Raise the survey sail and land from above. The marker stands beside the open arch.',mark:mark('skyshard-reach')}]},
 {id:'rainwood-contours',title:'Across Rainwood',brief:'Follow the contours from the suspended bridge to Fogroot.',
  goals:[{id:'rainwood-trail-traversed',name:'Walk to Fogroot from the Threadbridge',hint:'Pick up the pale trail after the east bridge portal and follow the signs.',mark:mark('rainwood-threadbridge')}]},
 {id:'fen-and-rift',title:'Reeds and Stars',brief:'Follow the lifted gates and turning rings.',goals:[
   {id:'rookery-through',name:'Open and cross the Reedwater gate',hint:'Use the wheel on the boardwalk, then walk through the open gate.',mark:mark('reedwater-rookery')},
   {id:'meridian-aligned',name:'Align the rings at Sable Meridian',hint:'Enter the court and use the wheel beside the plinth.',mark:mark('sable-meridian')},
  ]},
 {id:'dune-caravan',title:'The Caravan Trace',brief:'Cross the hard-packed dune track from Coralglass to Brasswater.',
  goals:[{id:'dune-caravan-finished',name:'Follow the shelter posts to the Spring Court',hint:'Start at the Coralglass Wind Garden and stay with the stone-and-timber wayposts.',mark:mark('coralglass-wind-garden')}]},
 {id:'brasswater-keeper',title:'Water in the Dunes',brief:'Find the shaded court and bring its spring back to life.',
  goals:[{id:'brasswater-flowing',name:'Open the Brasswater spring',hint:'Follow the terrace to the brass wheel at the spring court.',mark:mark('brasswater-spring')}]},
 {id:'wind-garden',title:'Over the Dunes',brief:'Look down on Coralglass from the wind garden.',
  goals:[{id:'coralglass-skydeck',name:'Reach the Wind Garden balcony by lift',hint:'Board the carriage, raise it, and step onto the balcony.',mark:mark('coralglass-wind-garden')}]}
];
const keys=new Set(expeditions.flatMap(x=>x.goals.map(q=>q.id)));
export function makeExpeditionLedger(saved={}){
 const done=new Set(Array.isArray(saved.completed)?saved.completed.filter(k=>keys.has(k)):[]);
 let active=expeditions.some(x=>x.id===saved.active)?saved.active:null;
 function state(){
  return {active,completed:[...done],routes:expeditions.map(r=>{
   const next=r.goals.find(g=>!done.has(g.id))??null;
   return {...r,next,complete:next===null,routesDone:r.goals.filter(g=>done.has(g.id)).length};
  })};
 }
 return {complete(key){
   if(!keys.has(key)||done.has(key))return false;
   done.add(key);return true;
  },
  track(id){const old=active;if(id===null||expeditions.some(q=>q.id===id))active=id;return old!==active;},
  current(){return state().routes.find(r=>r.id===active)??null;},state,
  serial(){return {completed:[...done],active};}
 };
}
