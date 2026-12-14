export const SHARDBREAK_RIDGE_PRESET='shardbreak-ridge';
const required=Object.freeze([
 'ward-morning','main-street','civic-east','east-outside','east-transition','market-basin','east-water-arch','cliff-cistern',
 'shardbreak-weather','shardbreak-passage','east-edge-planting','shardbreak-escarpment-relief','shardbreak-runnel-plants',
 'shardbreak-spill-aprons','east-furnace-service-courts','east-road-laminated-stone','east-valley-terrace-orchards',
 'shardbreak-crest-and-saddle','shardbreak-dolomite','shardbreak-keepers-stairs','shardbreak-ridge-keeper-hamlet'
]);
const competing=['watercourt-play','arrival-play','review-controls','stable-play','park-orchard-play','west-junction-play','animate-ward'];
export function resolveShardbreakRidgePreset(input){
 const q=new URLSearchParams(input);
 if(q.get('preset')!==SHARDBREAK_RIDGE_PRESET)return q;
 for(const [key,value] of [['batch','west-envelopes'],['block-study','town-walk']]){
  if(q.has(key)&&q.get(key)!==value)throw Error('Shardbreak needs the original combined route');
  q.set(key,value);
 }
 for(const k of competing)q.delete(k);
 for(const k of required)q.set(k,'');
 return q;
}
