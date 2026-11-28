// One opt-in for the tested local Executioner. Never touches another rival or
// normal Forge Yard. Explicit study flags still support isolated comparisons.
const defaults=Object.freeze({
 opponent:'executioner',recovery:'step',costume:'glove',gait:'stalk',reaction:'play',
 face:'cowl',turn:'step',special:'bellows',boots:'forge',coat:'oxide',visor:'gill',
 motion:'weighted',shoulder:'draped',lens:'detail',gaze:'lead',cloth:'tailored',
});
export function executionerProfile(input){
 const q=new URLSearchParams(input);
 if(q.get('study')!=='executioner'||q.has('opponent')&&q.get('opponent')!=='executioner')return q;
 for(const [key,value] of Object.entries(defaults))if(!q.has(key))q.set(key,value);
 return q;
}
