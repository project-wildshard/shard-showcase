export const NORTH_OVAL_WORKGROUNDS_PRESET='north-oval-workgrounds';
const featured=[
 'main-street','ward-morning','town-infinite-sky','basin-wide-weather-sky','stable-yard-renovation','stable-paddock-approach','stable-lane-pasture',
 'stable-dressed-threshold-piers','north-course-start-hall','north-course-ground','north-course-sawtooth',
 'north-riding-meadow','north-ridge-lithology','northern-ridge-fir-sprays','northern-coppice-bands',
 'northern-oval-overlooks','north-oval-infield-landscape','west-ridge-horizon','west-tower-crown',
 'junction-tank-fabric','junction-bridge-trusses'
];
export function resolveNorthOvalWorkgroundsPreset(location){
 const q=new URLSearchParams(location);
 if(q.get('preset')!==NORTH_OVAL_WORKGROUNDS_PRESET)return q;
 for(const [k,value] of [['batch','west-envelopes'],['block-study','town-walk']]){
  if(q.has(k)&&q.get(k)!==value)throw Error('The oval uses its original practice circuit');
  q.set(k,value);
 }
 for(const f of featured)q.set(f,'');
 for(const f of ['watercourt-play','arrival-play','stable-play','park-orchard-play','review-controls','animate-ward'])q.delete(f);
 return q;
}
