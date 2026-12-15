export const LANTERN_ARCH=Object.freeze({s:403,v:104,half:112,rise:112,skew:.14});
const lim=x=>Math.max(0,Math.min(1,x));
const e=(a,b,x)=>{const u=lim((x-a)/(b-a));return u*u*(3-2*u);};
export const LANTERN_ARCH_FEET=Object.freeze([{s:289,v:81,a:38,b:31,h:44},{s:520,v:119,a:41,b:39,h:50}]);
export function lanternArchBed(s,v,bed){
 if(s<227||s>590||v<28||v>179)return bed;
 let floor=bed;
 for(const a of LANTERN_ARCH_FEET){
  const x=(s-a.s)/a.a,z=(v-a.v)/a.b,r=Math.hypot(x,z);
  if(r>1.21)continue;
  const foot=1-e(.49,1.18,r+.055*Math.sin(5*Math.atan2(z,x)));
  floor=Math.max(floor,bed+a.h*foot);
 }
 return floor;
}
