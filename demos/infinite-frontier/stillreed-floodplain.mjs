export const stillreed={x:74511,z:109000,s:-.9757020152896694,c:-.21910175115611857};
const sm=(a,b,t)=>{const q=Math.max(0,Math.min(1,(t-a)/(b-a)));return q*q*(3-2*q);};
const blend=(a,b,t)=>a+(b-a)*t;
export function stillreedLocal(x,z){
 const X=x-stillreed.x,Z=z-stillreed.z,{s,c}=stillreed;return {u:X*c-Z*s,v:X*s+Z*c};
}
export function stillreedSeat(u,v){
 const {x,z,s,c}=stillreed;return {x:x+c*u+s*v,z:z-s*u+c*v};
}
export function floodedStillreed(x,z,h,N){
 if(Math.abs(x-stillreed.x)>1570||Math.abs(z-stillreed.z)>1570)return h;
 const {u,v}=stillreedLocal(x,z);
 const edge=sm(67,233,v)*(1-sm(903,1290,v))*(1-sm(435,680,Math.abs(u)));
 if(edge<.00001)return h;
 const rip=N(u*.0082-14,v*.011+36,581347),seed=N(u*.019,v*.016,581351);
 const low=.27*Math.sin(v*.029+u*.044)+.43*(seed-.5);
 const spine=30*Math.sin(v*.0094)+90*Math.sin(v*.0032-.8)+15*(rip-.5),du=u-spine;
 const esker=.9+5.9*sm(.38,.65,rip);
 const lag=1.-sm(22.,70.,Math.abs(du));
 const west=Math.abs(du+131.+64*Math.cos(v*.0063)),east=Math.abs(du-153-55*Math.sin(v*.0104));
 const left=(1.-sm(8,40,west))*sm(242,421,v),right=(1.-sm(9,46,east))*sm(198,480,v);
 const islands=sm(.46,.72,N(u*.0056+12,v*.0081-39,581353));
 const higher=2.6+9.2*islands+3.44*sm(249,425,Math.abs(u));
 const inland=blend(8.96+esker+low,higher+esker*.73+low,.61);
 const bed=inland-Math.max(lag*9.6,Math.max(left,right)*8.9);
 const shoals=5.8*sm(.16,.51,Math.abs(v-538)/340)*sm(.42,.81,seed);
 return blend(h,bed+shoals,edge*.985);
}
export function stillreedWater(x,z){
 if(Math.abs(x-74511)>1600||Math.abs(z-109000)>1600)return 0;
 const {u,v}=stillreedLocal(x,z);
 return sm(56,186,v)*(1.-sm(920,1340,v))*(1.-sm(475,705,Math.abs(u)));
}
