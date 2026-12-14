// Short entry URLs for the verified art districts. Existing specific
// comparisons and the published shooter stay independent of these presets.
const watershed=[
 'shardbreak-rock-pocket-woodland','east-valley-continuous-watershed',
 'shardbreak-keeper-switchbacks','east-ironwash-settling-pools',
 'shardbreak-east-road-reveal','shardbreak-wide-composition-light','shardbreak-layered-valley-air',
 'east-grown-forest-floor','shardbreak-weathered-cliff-outcrop'
];
const stable=[
 'ward-morning','main-street','town-infinite-sky','basin-wide-weather-sky','west-ridge-horizon','west-tower-crown',
 'stable-yard-renovation','stable-paddock-approach','stable-lane-pasture','stable-paddock-threshold',
 'stable-paddock-groundcloth','stable-dressed-threshold-piers','stable-field-commons','rounded-verge-planting',
 'harvest-terraces','stable-pasture-sightlines','stable-shepherd-lane','stable-curtain-frontages','stable-play'
];
const games=['arrival-play','watercourt-play','review-controls','animate-ward'];
export function resolveWildshardWorkingDistricts(search){
 const o=new URLSearchParams(search),choice=o.get('preset');
 if(choice==='shardbreak-watershed'){
  o.set('preset','shardbreak-ridge');
  for(const k of watershed)o.set(k,'');
 }else if(choice==='park-nursery-walk'){
  o.set('preset','park-grounds');o.set('park-garden-through-walk','');o.set('park-living-nursery','');
 }else if(choice==='north-stable-workgrounds'){
  for(const [k,v] of [['batch','west-envelopes'],['block-study','town-walk']]){
   if(o.has(k)&&o.get(k)!==v)throw Error('This North Stable preview retains the signed route and town geometry');
   o.set(k,v);
  }
  for(const k of stable)o.set(k,'');
  for(const k of games)o.delete(k);
 }else if(choice==='north-oval-workgrounds'){
  o.set('north-oval-turf-and-hardwood','');o.set('north-oval-swept-meadow','');
 }
 return o;
}
