export const WEST_JUNCTION_PRESET='west-junction';
const flags=Object.freeze([
 'ward-morning','main-street','west-arrival','reservoir-and-sailworks','west-ridge-horizon',
 'junction-tank-fabric','junction-bridge-trusses','junction-reservoir-apron','junction-roof-weatherdeck',
 'junction-lift-headhouse','junction-deck-bearings','junction-crosslight','west-reservoir-ravine',
 'west-reservoir-footslopes','west-junction-catchment','west-junction-sedges','west-junction-pressure-yards',
 'west-junction-service-ground','west-junction-approach-fabric','west-junction-shelterbelt','west-junction-review-walk','west-junction-collector-swales','west-junction-lift-works','west-tower-crown'
]);
const disabled=new Set(['watercourt-play','arrival-play','review-controls','stable-play','park-orchard-play','animate-ward']);
export function resolveWestJunctionPreset(search){
 const q=new URLSearchParams(search);
 if(q.get('preset')!==WEST_JUNCTION_PRESET)return q;
 for(const [key,value] of [['batch','west-envelopes'],['block-study','town-walk']]){
  if(q.has(key)&&q.get(key)!==value)throw Error('The West Junction walk uses the original joined town');
  q.set(key,value);
 }
 for(const f of disabled)q.delete(f);
 for(const f of flags)q.set(f,'');
 return q;
}
