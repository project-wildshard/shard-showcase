// The existing east shoreline has a dry shoulder between the harbor and
// the ridge. Break that visual mass into layered coastal rock; the beach,
// the harbor streets and the offshore collision bed retain their grades.
const clamp=t=>Math.max(0,Math.min(1,t));
const sm=(a,b,x)=>{const q=clamp((x-a)/(b-a));return q*q*(3-2*q);};
export const EAST_HEADLANDS=Object.freeze([
 [906,-977,95,122,44,.43],
 [1073,-939,118,104,69,-.24],
 [1192,-982,112,120,52,.25],
 [1288,-1036,82,92,33,.31]
].map(([s,v,w,d,h,angle])=>({s,v,w,d,h,c:Math.cos(angle),u:Math.sin(angle)})));
export function frostBatteredHeadlandHeight(s,v,h,N){
 if(s<795||s>1420||v< -1220||v> -737||h<20||h>146)return h;
 const dry=sm(20,39,h)*(1-sm(92,146,h));
 const extent=sm(795,858,s)*(1-sm(1350,1420,s))*
  sm(-1220,-1140,v)*(1-sm(-804,-737,v));
 if(dry*extent<.0001)return h;
 let step=0;
 for(const [i,q] of EAST_HEADLANDS.entries()){
  const a=s-q.s,b=v-q.v,x=(a*q.c-b*q.u)/q.w,y=(a*q.u+b*q.c)/q.d;
  const l=N(s*.034+i*71.6,v*.022-7.3),grip=N(s*.013-17.,v*.015+i*23+5.5);
  const e=(Math.abs(x+.075*Math.sin(y*5.4))**3.2+Math.abs(y+.07*Math.sin(x*6.7))**3.2)**(1/3.2);
  const rim=1-sm(.90,1.19,e+(l-.5)*.14);
  const bench=(1-sm(.61,.83,e+(grip-.5)*.15))*26;
  const ledge=(1-sm(.46,.69,e+(.111*Math.sin(y*3.8+x*2.5))+(l-.5)*.10))*q.h;
  const joint=1-Math.abs(2*N(s*.038-v*.019+44.,v*.017+i*41.4)-1.);
  const erode=sm(.61,.91,joint)*(2.9+6.1*sm(.40,.82,l))*rim;
  const strata=1.6*Math.floor((y*.72+x*.25+(.11*l))*3.1);
  const shape=(bench*.59+ledge*.78+3.5*(grip-.40)+strata-erode)*rim;
  step=Math.max(step,shape);
 }
 return h+step*dry*extent;
}
