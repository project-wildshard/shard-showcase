// Short entry URLs for the verified art districts. Existing specific
// comparisons and the published shooter stay independent of these presets.
const watershed=[
 'shardbreak-rock-pocket-woodland','east-valley-continuous-watershed',
 'shardbreak-keeper-switchbacks','east-ironwash-settling-pools',
 'shardbreak-east-road-reveal','shardbreak-wide-composition-light','shardbreak-layered-valley-air',
 'east-grown-forest-floor','shardbreak-weathered-cliff-outcrop','shardbreak-water-motion'
];
const stable=[
 'ward-morning','main-street','town-infinite-sky','basin-wide-weather-sky','west-ridge-horizon','west-tower-crown',
 'stable-yard-renovation','stable-paddock-approach','stable-lane-pasture','stable-paddock-threshold',
 'stable-paddock-groundcloth','stable-dressed-threshold-piers','stable-field-commons','rounded-verge-planting',
 'harvest-terraces','stable-pasture-sightlines','stable-shepherd-lane','stable-curtain-frontages','stable-play'
];
const range=[
 'ward-morning','main-street','town-infinite-sky','basin-wide-weather-sky','range-berm','range-chalk-coppice',
 'range-coppice-skyline','range-garden-seats','range-berm-erosion','range-meadow-islands','range-exercise-promenade',
 'range-promenade-landscape','range-native-shrub-canopies','range-terraced-commons','range-wayfarer-pavilions'
];
const games=['arrival-play','watercourt-play','review-controls','animate-ward'];
export function resolveWildshardWorkingDistricts(search){
 const o=new URLSearchParams(search),choice=o.get('preset');
 if(choice==='wildshard-main-street-trading-courts'){
  o.set('preset','wildshard-main-street-survey-bridge');o.set('guild-arrival-courtyards','');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-main-street-survey-bridge'){
  o.set('preset','wildshard-west-gate-trade-precinct');o.set('civic-survey-bridge','');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-watercourt-wooded-overlook'){
  o.set('preset','wildshard-after-rain-watercourt');
  for(const k of ['watercourt-range-reveal','range-coppice-skyline','range-quay-wooded-overlook'])o.set(k,'');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-after-rain-watercourt'){
  o.set('preset','wildshard-watercourt-to-range');o.set('watercourt-quay-stone','');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-watercourt-to-range'){
  o.set('preset','wildshard-watercourt-covered-quays');
  for(const k of ['range-south-escarpment','range-quay-wooded-avenue','range-landing-stone-spread','range-rain-gardens'])o.set(k,'');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-watercourt-covered-quays'){
  o.set('preset','civic-working-watercourse');
  for(const flag of ['watercourt-covered-quays','working-watercourt','pump-workroom','civic-watercourt-bridgework','watercourt-keepers-ceramics','watercourt-bank-gardens'])o.set(flag,'');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-west-gate-trade-precinct'){
  o.set('preset','wildshard-civic-garden-square');
  for(const k of ['west-arrival-trade-precinct','arrival-exchange-canopies','arrival-workshop-masses','farrier-and-zip','west-gate-arcade'])o.set(k,'');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-terraced-riding-amphitheatre'){
  o.set('preset','wildshard-hover-south-terraces');o.set('hover-stone-riding-bowl','');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-hover-south-terraces'){
  o.set('preset','wildshard-hover-west-coppice');o.set('hover-south-terrain-belt','');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-hover-west-coppice'){
  o.set('preset','wildshard-range-working-riding-yard');o.set('hover-west-coppice-horizon','');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-range-working-riding-yard'){
  o.set('preset','wildshard-range-into-the-riding-yard');
  o.set('hover-yard-weathered-timber','');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-range-into-the-riding-yard'){
  o.set('preset','wildshard-south-range-spring-court');
  for(const k of ['hover-yard-surface','hover-yard-east-worklanes','hover-yard-spectator-courts'])o.set(k,'');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-south-range-spring-court'){
  o.set('preset','range-wooded-springline');o.set('range-spring-court','');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-civic-garden-square'){
  o.set('preset','wildshard-civic-copper-gates');
  for(const flag of ['civic-court-planes','civic-mature-planes','civic-garden-square'])o.set(flag,'');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-civic-copper-gates'){
  o.set('preset','wildshard-working-guild-to-civic');
  o.set('civic-gatehouse-lantern-roofs','');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-park-nursery-player'){
  o.set('preset','park-east-orchard');o.set('park-nursery-player','');return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-working-guild-to-civic'){
  o.set('preset','wildshard-open-guild-trades');
  o.set('civic-open-market','');o.set('service-board-fronts','');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-open-guild-trades'){
  o.set('preset','wildshard-guild-lime-streets');o.set('main-street-open-trades','');return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-guild-lime-streets'){
  o.set('preset','wildshard-weathered-streets');o.set('guild-lime-wall-dressing','');return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-weathered-streets'){
  o.set('preset','wildshard-journey-via-watercourt');
  for(const f of ['journey-west-weathered-road','west-market-carriageway'])o.set(f,'');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-journey-via-watercourt'){
  o.set('preset','wildshard-journey');
  for(const f of ['journey-civic-watercourt-fork','working-watercourt','pump-workroom','civic-watercourt-bridgework'])o.set(f,'');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-journey'){
  o.set('preset','wildshard-coppice-leaves');o.set('wildshard-through-town-play','');return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-coppice-leaves'){
  o.set('preset','civic-beacon-through-town');o.set('east-coppice-leaf-structure','');return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='civic-beacon-through-town'){
  o.set('preset','wildshard-west-shadow-zones');o.set('civic-armillary-beacon','');o.set('civic-beacon-stonework','');return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-west-shadow-zones'){
  o.set('preset','guild-shops-to-shardbreak');o.set('cross-zone-west-shadows','');return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='guild-shops-to-shardbreak'){
  o.set('preset','west-to-shardbreak-spillway-basins');o.set('guild-joined-shopfronts','');o.set('guild-market-street','');return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='wildshard-through-town-play'){
  o.set('preset','west-to-shardbreak-spillway-basins');o.set('wildshard-through-town-play','');return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='west-to-shardbreak-spillway-basins'){
  o.set('preset','west-to-shardbreak-weathered-vault');o.set('shardbreak-spillway-pools','');return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='west-to-shardbreak-weathered-vault'){
  o.set('preset','west-gate-to-shardbreak');o.set('shardbreak-portal-finish','');return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='west-gate-to-shardbreak'){
  for(const f of ['west-to-shardbreak-prologue','west-arrival','market-street-sails','ward-awning-wind','main-street-loom-palette',
   'main-street-roof-lanterns','east-ironwash-working-stations'])o.set(f,'');
  o.set('preset','east-gate-to-spillway');return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='east-gate-to-spillway'){
  o.set('preset','east-gate-weatherline');o.set('shardbreak-spillway-air','');o.set('shardbreak-spill-aprons','');return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='civic-east-to-shardbreak'||choice==='east-gate-rainhouses'||choice==='east-gate-rain-sills'||choice==='east-gate-weatherline'){
  if(choice==='east-gate-weatherline')for(const k of ['east-gate-weatherline','east-gate-verges'])o.set(k,'');
  if(choice==='east-gate-rain-sills'||choice==='east-gate-weatherline')for(const k of ['east-gate-rain-sills','east-gate-masonry','east-gate-rainhouses'])o.set(k,'');
  if(choice==='east-gate-rainhouses')o.set('east-gate-rainhouses','');
  o.set('preset','shardbreak-copper-morning');
  o.set('civic-east-approach','');
  return resolveWildshardWorkingDistricts(o);
 }
 if(choice==='green-street-towns'||choice==='cross-town-sky-galleries'||choice==='cross-town-signed-road'||choice==='cross-town-angled-sun'||choice==='cross-town-rainwater-courts'||choice==='cross-town-warehouses'||choice==='cross-town-park-willows'||choice==='cross-town-park-meadow'||choice==='cross-town-park-horizon'){
  if(choice==='cross-town-angled-sun'||choice==='cross-town-rainwater-courts'||choice==='cross-town-warehouses'||choice==='cross-town-park-willows'||choice==='cross-town-park-meadow'||choice==='cross-town-park-horizon')for(const k of ['cross-town-gallery-roofs','cross-town-road-courses','cross-town-oblique-light'])o.set(k,'');
  if(choice==='cross-town-rainwater-courts'||choice==='cross-town-warehouses'||choice==='cross-town-park-willows'||choice==='cross-town-park-meadow'||choice==='cross-town-park-horizon')o.set('cross-town-water-stops','');
  if(choice==='cross-town-warehouses'||choice==='cross-town-park-willows'||choice==='cross-town-park-meadow'||choice==='cross-town-park-horizon')o.set('cross-town-warehouse-fronts','');
  if(choice==='cross-town-park-willows'||choice==='cross-town-park-meadow'||choice==='cross-town-park-horizon')o.set('park-threshold-willow-folds','');
  if(choice==='cross-town-park-meadow'||choice==='cross-town-park-horizon')o.set('park-threshold-meadow-shoulders','');
  if(choice==='cross-town-park-horizon')o.set('park-southern-watershed-reveal','');
  if(choice==='cross-town-signed-road')o.set('cross-town-road-courses','');
  if(choice==='cross-town-sky-galleries')o.set('cross-town-gallery-roofs','');
  for(const [k,v] of [['batch','west-envelopes'],['block-study','town-walk']]){
   if(o.has(k)&&o.get(k)!==v)throw Error('The green street retains the signed town route');
   o.set(k,v);
  }
  for(const k of ['north-south-green-street','ward-morning','main-street','northwest-lanes','park-lane-houses','park-lane-massing','town-infinite-sky','review-controls'])o.set(k,'');
 }else if(choice==='civic-market-reveal'||choice==='civic-after-rain'||choice==='civic-shade-and-water'||choice==='civic-working-watercourse'||choice==='civic-west-gate-to-pump'||choice==='civic-west-trade-approach'||choice==='civic-west-living-trades'||choice==='civic-west-working-walk'||choice==='civic-west-weathered-markets'){
  o.set('preset','civic-watercourse');
  for(const flag of ['civic-market-reveal','market-street-sails','ward-awning-wind','main-street-roof-lanterns','main-street-loom-palette','civic-avenue-materials','civic-roofline-swifts'])o.set(flag,'');
  if(choice!=='civic-market-reveal')for(const flag of ['civic-reveal-directional-light','civic-stone-rainline','civic-dyers-vaults'])o.set(flag,'');
  if(choice==='civic-shade-and-water'||choice==='civic-working-watercourse'||choice==='civic-west-gate-to-pump'||choice==='civic-west-trade-approach'||choice==='civic-west-living-trades'||choice==='civic-west-working-walk'||choice==='civic-west-weathered-markets')for(const flag of ['civic-mature-planes','civic-pump-masonry'])o.set(flag,'');
  if(choice==='civic-working-watercourse'||choice==='civic-west-gate-to-pump'||choice==='civic-west-trade-approach'||choice==='civic-west-living-trades'||choice==='civic-west-working-walk'||choice==='civic-west-weathered-markets')o.set('civic-watercourt-bridgework','');
  if(choice==='civic-west-gate-to-pump'||choice==='civic-west-trade-approach'||choice==='civic-west-living-trades'||choice==='civic-west-working-walk'||choice==='civic-west-weathered-markets')o.set('civic-west-gate-prologue','');
  if(choice==='civic-west-trade-approach'||choice==='civic-west-living-trades'||choice==='civic-west-working-walk'||choice==='civic-west-weathered-markets')o.set('west-street-working-porches','');
  if(choice==='civic-west-living-trades'||choice==='civic-west-working-walk')o.set('west-living-trades','');
  if(choice==='civic-west-working-walk')o.set('west-living-walk','');
  if(choice==='civic-west-weathered-markets')o.set('west-street-weathered-surfaces','');
 }else if(choice==='shardbreak-watershed'||choice==='shardbreak-ironwash-reveal'||choice==='shardbreak-ironwash-sidelight'||choice==='shardbreak-forge-terraces'||choice==='shardbreak-mineral-faces'||choice==='shardbreak-light-studies'||choice==='shardbreak-copper-morning'||choice==='shardbreak-working-forges'){
  o.set('preset','shardbreak-ridge');
  for(const k of watershed)o.set(k,'');
  if(choice==='shardbreak-ironwash-reveal'||choice==='shardbreak-ironwash-sidelight'||choice==='shardbreak-forge-terraces'||choice==='shardbreak-mineral-faces'||choice==='shardbreak-light-studies'||choice==='shardbreak-copper-morning'||choice==='shardbreak-working-forges'){
   for(const k of ['east-road-coppice-canopy','east-road-shoulder-stonework','braided-weir-weathered-masonry'])o.set(k,'');
   for(const k of games)o.delete(k);
   if(choice==='shardbreak-ironwash-sidelight'||choice==='shardbreak-forge-terraces'||choice==='shardbreak-mineral-faces'||choice==='shardbreak-light-studies'||choice==='shardbreak-copper-morning'||choice==='shardbreak-working-forges')for(const flag of ['shardbreak-gallery-weather-hoods','shardbreak-long-shadow-hour'])o.set(flag,'');
  }
  if(choice==='shardbreak-forge-terraces'||choice==='shardbreak-mineral-faces'||choice==='shardbreak-light-studies'||choice==='shardbreak-copper-morning'||choice==='shardbreak-working-forges')for(const k of ['east-forge-terrace-awnings','east-road-watercatch-runnels'])o.set(k,'');
  if(choice==='shardbreak-mineral-faces'||choice==='shardbreak-light-studies'||choice==='shardbreak-copper-morning')o.set('shardbreak-ironwashed-cliff','');
  if(choice==='shardbreak-working-forges')o.set('east-ironwash-working-stations','');
  if(choice==='shardbreak-light-studies'||choice==='shardbreak-copper-morning')o.set('shardbreak-light-studies','');
  if(choice==='shardbreak-copper-morning')o.set('shardbreak-copper-morning','');
 }else if(choice==='park-nursery-walk'||choice==='park-growing-court-reveal'||choice==='park-orchard-rainfolds'||choice==='park-orchard-sunbreak'||choice==='park-east-orchard'){
  o.set('preset','park-grounds');o.set('park-garden-through-walk','');o.set('park-living-nursery','');
  if(choice!=='park-nursery-walk'){
   for(const k of ['park-growing-court-reveal-active','park-nursery-shelter-courts','park-nursery-back-garden-woods'])o.set(k,'');
  }
  if(choice!=='park-nursery-walk'&&choice!=='park-growing-court-reveal')o.set('park-orchard-terrain-folds','');
  if(choice==='park-orchard-sunbreak'||choice==='park-east-orchard')o.set('park-garden-sunbreak','');
  if(choice==='park-east-orchard')o.set('park-east-orchard-windbreak','');
 }else if(['north-stable-workgrounds','stable-field-windbreak-reveal','north-pasture-watershed-reveal',
  'north-stable-through-reveal','north-paddock-meadow-reveal','north-oval-southern-reveal','north-riding-longlight','north-oval-working-gates'].includes(choice)){
  for(const [k,v] of [['batch','west-envelopes'],['block-study','town-walk']]){
   if(o.has(k)&&o.get(k)!==v)throw Error('This North Stable preview retains the signed route and town geometry');
   o.set(k,v);
  }
  for(const k of stable)o.set(k,'');
  for(const k of games)o.delete(k);
  if(choice!=='north-stable-workgrounds')for(const k of ['stable-saddle-gate-arch','stable-north-field-service-houses','stable-field-windbreak'])o.set(k,'');
  if(['north-pasture-watershed-reveal','north-stable-through-reveal','north-paddock-meadow-reveal','north-oval-southern-reveal','north-riding-longlight','north-oval-working-gates'].includes(choice))o.set('north-pasture-watershed','');
  if(['north-stable-through-reveal','north-paddock-meadow-reveal','north-oval-southern-reveal','north-riding-longlight','north-oval-working-gates'].includes(choice))o.set('north-stable-through-reveal','');
  if(['north-paddock-meadow-reveal','north-oval-southern-reveal','north-riding-longlight','north-oval-working-gates'].includes(choice))for(const k of ['north-course-ground','north-paddock-meadow-ribbons'])o.set(k,'');
  if(['north-oval-southern-reveal','north-riding-longlight','north-oval-working-gates'].includes(choice))for(const k of ['north-course-start-hall','north-course-sawtooth','north-oval-infield-landscape',
   'north-riding-meadow','north-oval-turf-and-hardwood','north-oval-swept-meadow','north-oval-south-leg'])o.set(k,'');
  if(['north-riding-longlight','north-oval-working-gates'].includes(choice))o.set('north-riding-longlight','');
  if(choice==='north-oval-working-gates')o.set('north-oval-working-gates','');
 }else if(choice==='range-exercise-grounds'||choice==='range-catchwater-walk'||choice==='range-springline-reveal'||choice==='range-living-springline'||choice==='range-springline-camera'||choice==='range-wooded-springline'){
  for(const [k,v] of [['batch','west-envelopes'],['block-study','town-walk']]){
   if(o.has(k)&&o.get(k)!==v)throw Error('This Range preview retains the signed route and town geometry');
   o.set(k,v);
  }
  for(const flag of range)o.set(flag,'');
  if(choice==='range-catchwater-walk'||choice==='range-springline-reveal'||choice==='range-living-springline'||choice==='range-springline-camera'||choice==='range-wooded-springline')o.set('range-stone-catchwaters','');
  for(const flag of [...games,'stable-play','park-orchard-play','west-junction-play'])o.delete(flag);
  if(choice==='range-springline-reveal'||choice==='range-living-springline'||choice==='range-springline-camera'||choice==='range-wooded-springline')o.set('range-spring-aqueduct','');
  if(choice==='range-living-springline'||choice==='range-springline-camera'||choice==='range-wooded-springline')o.set('range-catchwater-bank-gardens','');
  if(choice==='range-springline-camera'||choice==='range-wooded-springline')o.set('range-waterline-walk','');
  if(choice==='range-wooded-springline')o.set('range-berm-crown-woods','');
 }else if(choice==='west-junction-flume-reveal'||choice==='west-junction-copper-works'||choice==='west-junction-copper-reveal'||choice==='west-junction-working-vapour'||choice==='west-junction-after-rain'){
  o.set('preset','west-junction');o.set('west-junction-flume-wheel','');
  if(choice==='west-junction-copper-works'||choice==='west-junction-copper-reveal'||choice==='west-junction-working-vapour'||choice==='west-junction-after-rain')o.set('west-junction-standing-seam-courts','');
  if(choice==='west-junction-copper-reveal'||choice==='west-junction-working-vapour'||choice==='west-junction-after-rain')o.set('west-junction-copper-reveal','');
  if(choice==='west-junction-working-vapour'||choice==='west-junction-after-rain')o.set('west-junction-working-vapour','');
  if(choice==='west-junction-after-rain')o.set('west-junction-after-rain','');
 }else if(choice==='north-oval-workgrounds'){
  o.set('north-oval-turf-and-hardwood','');o.set('north-oval-swept-meadow','');
 }
 return o;
}
