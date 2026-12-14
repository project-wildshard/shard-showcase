/**
 * One explicit URL for the independently reviewed art and existing walk.
 * Never changes the default review, the game deployment, or any collision.
 */
export const CIVIC_WATERCOURSE_PRESET='civic-watercourse';
const url=new URL('./working-watercourt-query.txt',import.meta.url);
const sceneFlags=Object.freeze([
 'basin-catchment','pump-workroom','guild-market-street','cliff-cistern','east-water-arch',
 'shardbreak-passage','shardbreak-escarpment-relief','shardbreak-runnel-plants',
 'east-road-laminated-stone','east-furnace-service-courts','civic-canopy-courts',
 'market-working-windows','civic-beacon-cistern','civic-court-planes','civic-cloud-ceiling',
 'civic-gatehouse-lantern-roofs','civic-meridian-inlay','east-valley-terrace-orchards',
 'watercourt-bank-gardens','shardbreak-crest-and-saddle','basin-wide-weather-sky',
 'watercourt-keepers-ceramics','civic-armillary-beacon','west-civic-watercourse-review','watercourt-play','arrival-play',
]);
async function fetchBase(){
 const r=await fetch(url);
 if(!r.ok)throw Error('The native Watercourt preview query could not be loaded');
 return r.text();
}
export async function resolveCivicPlayablePreset(search,readBase=fetchBase){
 const params=new URLSearchParams(search);
 if(params.get('preset')!==CIVIC_WATERCOURSE_PRESET)return params;
 const raw=await readBase(),base=new URLSearchParams(raw.trim());
 if(base.get('batch')!=='west-envelopes'||base.get('block-study')!=='town-walk'||
   !base.has('working-watercourt')||!base.has('civic-square')||!base.has('market-basin'))
  throw Error('The staged native walk query is not the calibrated scene');
 // A named review should never silently become a different scene. Unrelated
 // controls can be layered in explicitly without weakening the known base.
 for(const name of ['batch','block-study'])if(params.has(name)&&params.get(name)!==base.get(name))
  throw Error('Cannot change the native review geometry inside the Civic Watercourse preset');
 for(const [k,v] of base)if(!params.has(k))params.set(k,v);
 for(const k of sceneFlags)if(!params.has(k))params.set(k,'');
 return params;
}
