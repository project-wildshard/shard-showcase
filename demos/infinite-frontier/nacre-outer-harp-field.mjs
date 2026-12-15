// Pure local-space footprint; leaves the Inner Narrows and its tideway alone.
export const NACRE_HARP={s:-1608,v:-1196};
export const NACRE_HARP_LEGS=[{s:-57,v:0,r:27},{s:57,v:0,r:27}];
export const NACRE_HARP_STACKS=[
 {s:-131,v:-45,r:22,h:75,lean:10},{s:-165,v:-72,r:16,h:51,lean:-9},
 {s:126,v:3,r:20,h:62,lean:-11},{s:167,v:-45,r:13,h:49,lean:5},
 {s:183,v:-70,r:11,h:35,lean:-7}
];
const sm=(a,b,x)=>{const u=Math.min(1,Math.max(0,(x-a)/(b-a)));return u*u*(3-2*u);};
const feet=[...NACRE_HARP_LEGS,...NACRE_HARP_STACKS];
export function nacreHarpShoal(s,v,bed){
 const u=s-NACRE_HARP.s,w=v-NACRE_HARP.v;
 if(Math.abs(u)>233||Math.abs(w)>129)return bed;
 for(const q of feet){
  const r=Math.hypot(u-q.s,(w-q.v)*1.18)/q.r;
  if(r<1.18)bed=Math.max(bed,11.1-36*sm(.48,1.18,r));
 }
 return bed;
}
