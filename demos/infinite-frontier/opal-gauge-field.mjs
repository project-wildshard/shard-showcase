// Independent geography so that Atlas workers need no rendering imports.
import {opalSeat} from './opal-terraces.mjs';
import {opalRimTrail} from './opal-west-rim-field.mjs';
export const opalGauges=[
 {s:-3020,tier:'low',title:'Lower Terraces',level:115},
 {s:-100,tier:'middle',title:'Middle Terraces',level:181},
 {s:3100,tier:'high',title:'High Terraces',level:252}
].map(a=>{
 const trail=opalRimTrail(a.s),p=opalSeat(a.s,trail.t+7.1);
 return {...a,...p,t:trail.t+7.1,id:'opal-gauge-'+a.tier,name:'Opal · '+a.title};
});
export function opalGaugeEntry(){
 const g=opalGauges[0],trail=opalRimTrail(g.s-21),b=opalSeat(g.s-1,g.t-1.9);
 return {...trail,yaw:Math.atan2(b.x-trail.x,b.z-trail.z),pitch:.015};
}
