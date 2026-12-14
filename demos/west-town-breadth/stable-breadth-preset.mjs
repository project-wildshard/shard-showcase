export const STABLE_BREADTH_PRESET='north-stable';
const query=new URL('./working-watercourt-query.txt',import.meta.url);
const flags=Object.freeze([
 'stable-yard-renovation','stable-paddock-approach','stable-lane-pasture','stable-paddock-threshold',
 'stable-dressed-threshold-piers','paddock-oak-crowns','stable-field-commons','stable-paddock-groundcloth',
 'rounded-verge-planting','harvest-terraces','stable-pasture-sightlines','basin-catchment','cliff-cistern','shardbreak-escarpment-relief',
 'shardbreak-crest-and-saddle','shardbreak-dolomite','basin-wide-weather-sky','stable-play',
]);
async function read(){const r=await fetch(query);if(!r.ok)throw Error('Cannot load the staged North Stable scene');return r.text();}
export async function resolveStableBreadthPreset(search,readBase=read){
 const result=new URLSearchParams(search);
 if(result.get('preset')!==STABLE_BREADTH_PRESET)return result;
 const base=new URLSearchParams((await readBase()).trim());
 if(base.get('batch')!=='west-envelopes'||base.get('block-study')!=='town-walk'||!base.has('stable-paddock-approach')||!base.has('market-basin'))
   throw Error('North Stable preset needs the validated art scene');
 for(const k of ['batch','block-study'])if(result.has(k)&&result.get(k)!==base.get(k))throw Error('North Stable preview requires its original geometry');
 // Keep unrelated walking controllers inactive in this preview, even if
 // someone copies parameters from the Watercourt experience.
 for(const k of ['watercourt-play','arrival-play','review-controls'])result.delete(k);
 for(const [k,v] of base)if(!result.has(k)&&!['watercourt-play','arrival-play','review-controls'].includes(k))result.set(k,v);
 for(const k of flags)if(!result.has(k))result.set(k,'');
 return result;
}
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const blend=(a,b,t)=>a+t*(b-a);
export const trackOrigin=Object.freeze({x:-37.61,z:-112.7,yaw:.25,pitch:0});
export function stableTrackCenter(z){
 const t=clamp((z+99.5)/26.5,0,1);return blend(-37.61,-35.99,t*t*(3-2*t));
}
export function stableTrackSurface(x,z,floorY){
 if(z< -113.0||z> -66.7||Math.abs(x-stableTrackCenter(z))>1.92)return null;
 const y=floorY(x,z);
 return Number.isFinite(y)&&y>=-.11&&y<=.28?y:null;
}
export function stableTrackProgress(p){
 if(p.z<-102)return 'Cut meadows on both sides. Follow the original hoof track toward town.';
 if(p.z<-86)return 'The loose hay is gathered near the outer fence.';
 if(p.z<-77)return 'Look for the stone trough and the copper forage shelter.';
 return 'Stable Gate. The preview ends at the original town entrance.';
}
export function verifyStableTrack(floorY){
 let samples=0,span=[Infinity,-Infinity];
 for(let i=0;i<=182;i++){
  const z=blend(-112.7,-67.1,i/182),x=stableTrackCenter(z);
  for(const off of [-.72,0,.72]){
   const h=stableTrackSurface(x+off,z,floorY);
   if(h===null)throw Error('No original hoof track support at '+[(x+off).toFixed(2),z.toFixed(2)]);
   span=[Math.min(span[0],h),Math.max(span[1],h)];samples++;
  }
 }
 return {testedTrackMeters:45.6,groundSamples:samples,range:span,nativeFloorOnly:true};
}
export function stableTrackExperience(floorY){
 const proof=verifyStableTrack(floorY);
 return {origin:trackOrigin,surface:(x,z)=>stableTrackSurface(x,z,floorY),progress:stableTrackProgress,
  label:'Walk the North Stable',controlsLabel:'North Stable walk controls',proof};
}
