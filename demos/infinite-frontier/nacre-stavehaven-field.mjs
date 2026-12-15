// Wave-cut island platform in the outer Nacre shelf. Coordinates are Nacre-local.
export const STAVEHAVEN=Object.freeze({s:-1768,v:-1758,a:322,b:219});
const sat=v=>Math.max(0,Math.min(1,v));
const S=(a,b,v)=>{const t=sat((v-a)/(b-a));return t*t*(3-2*t);};
export const STAVE_COVE={s:STAVEHAVEN.s+97,v:STAVEHAVEN.v+141};
export function staveLocal(s,v){
 const u=(s-STAVEHAVEN.s)/STAVEHAVEN.a,w=(v-STAVEHAVEN.v)/STAVEHAVEN.b,t=Math.atan2(w,u);
 return {u,w,t,r:Math.hypot(u+.165*w,w)/(1+.112*Math.sin(t*3+.8)+.076*Math.cos(t*5-1.3))};
}
export function stavehavenHeight(s,v,bed,noise){
 if(Math.abs(s-STAVEHAVEN.s)>476||Math.abs(v-STAVEHAVEN.v)>359)return bed;
 const {u,w,t,r}=staveLocal(s,v);
 if(r>1.43)return bed;
 const swale=S(.02,.80,Math.abs(w+.272+.15*Math.sin(u*7.6))),outer=S(.71,1.03,r);
 const rim=1-S(.77,1.085,r);
 const shelf=7-25*S(.96,1.34,r)+rim*14;
 const tilted=(1-S(.44,.86,r))*(27+21*swale+14*S(-.70,.60,-u));
 const peaks=
  (1-S(.10,.77,Math.hypot((u+.45)*1.12,(w+.34)*1.55)))*62+
  (1-S(.07,.54,Math.hypot((u-.41)*1.33,(w+.25)*1.17)))*44;
 const saltCut=(1-S(.055,.209,Math.abs(u-.30+.22*(w-.65))))*S(.31,.91,w);
 const bay=1-S(.39,1.34,Math.hypot((u-.284)*3.12,(w-.72)*2.14));
 const ledge=rim*(.85+.15*Math.cos(3*t+w*3.6));
 const rockNoise=(noise(s*.016+94,v*.017-33)-.53)*9+(noise(s*.048+11,v*.056-23)-.5)*3;
 const ground=shelf+tilted+peaks+rockNoise*ledge*(.38+.62*outer);
 const flooded=-16+14*S(.284,.83,Math.abs(u-.29+.10*Math.sin(w*3.3)));
 const amount=Math.max(bay*.96,saltCut*.90);
 return Math.max(bed,ground+(flooded-ground)*amount);
}
// The road rises on the inside of the fold, then reaches the twin summit ribs.
export const STAVE_TRACE=[
 [-173,195,12],[-162,177,16],[-140,158,22],[-111,151,28],[-85,146,34],
 [-92,118,40],[-128,110,47],[-158,104,54],[-172,85,59],[-158,65,64],
 [-127,62,69],[-94,50,74],[-69,26,80],[-68,-11,87],[-93,-40,94],
 [-132,-46,101],[-167,-61,106],[-157,-88,111],[-122,-94,116]
].map(([x,z,y])=>Object.freeze({s:STAVEHAVEN.s+x,v:STAVEHAVEN.v+z,y}));
const maps=STAVE_TRACE.slice(1).map((q,i)=>{
 const a=STAVE_TRACE[i],ds=q.s-a.s,dv=q.v-a.v,ss=ds*ds+dv*dv;
 return {a,q,ds,dv,ss};
});
export const staveTraceLength=maps.reduce((total,x)=>{
 x.before=total;x.len=Math.sqrt(x.ss);return total+x.len;
},0);
export function staveTracePoint(metres){
 const n=Math.max(0,Math.min(staveTraceLength,metres)),m=maps.find(a=>n<=a.before+a.len)??maps.at(-1);
 const t=(n-m.before)/m.len;
 return {s:m.a.s+t*m.ds,v:m.a.v+t*m.dv,y:m.a.y+(m.q.y-m.a.y)*t};
}
export function staveTraceAt(s,v){
 if(Math.abs(s-STAVEHAVEN.s)>231||Math.abs(v-STAVEHAVEN.v)>228)return null;
 let near=null,r2=1280;
 for(const {a,q,ds,dv,ss,before,len} of maps){
  const dS=s-a.s,dV=v-a.v,t=sat((dS*ds+dV*dv)/ss),d=(dS-ds*t)**2+(dV-dv*t)**2;
  if(d<r2){r2=d;near={dist:Math.sqrt(d),along:before+len*t,y:a.y+(q.y-a.y)*t};}
 }
 return near;
}
export function gradeStaveTrace(s,v,h){
 const p=staveTraceAt(s,v);
 if(!p)return h;
 return h+(p.y-h)*(1-S(3.55,28,p.dist));
}
