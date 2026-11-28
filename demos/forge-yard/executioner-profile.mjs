// One opt-in for the tested local Executioner. Never touches another rival or
// normal Forge Yard. Explicit study flags still support isolated comparisons.
const defaults=Object.freeze({
 opponent:'executioner',recovery:'step',costume:'glove',gait:'stalk',reaction:'play',
 face:'cowl',turn:'step',special:'bellows',boots:'forge',coat:'oxide',visor:'gill',
 motion:'weighted',shoulder:'draped',lens:'detail',gaze:'lead',cloth:'tailored',guard:'closed',hood:'seamed',legs:'forged',apron:'settled',finish:'tempered',rim:'authored',enamel:'fired',mail:'links',
});
export function executionerProfile(input){
 const q=new URLSearchParams(input);
 if(q.get('study')!=='executioner'||q.has('opponent')&&q.get('opponent')!=='executioner')return q;
 for(const [key,value] of Object.entries(defaults))if(!q.has(key))q.set(key,value);
 return q;
}

// Fade in while waiting, at the end of the normal step-back, and during
// the first beats of a normal wind-up. The authored hit pose is untouched.
export function guardBlendNext(weight,{state,t=0,recover=0,bellows=false},dt){
 const enters=state==='idle'||!bellows&&(
  state==='windup'&&t<.20||state==='recover'&&t>=recover-.105);
 const step=dt/(enters?.10:.13);
 return Math.max(0,Math.min(1,weight+(enters?step:-step)));
}
