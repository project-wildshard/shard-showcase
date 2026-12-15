import {VEIL,veilSeat,veilLocal,veilAxis,smooth} from './veilbreak-field.mjs';
// Each control is axial position, offset from the valley thalweg, surveyed
// height. Smooth metre space keeps road / walking / atlas on the same spline.
const K=[[830,-67,98],[990,55,98],[1210,168,97],[1450,268,97],[1640,373,135],
 [1540,410,149],[1340,466,164],[1140,513,210],[942,554,273],[839,615,321],[775,678,349]];
const controls=K.map(([s,v,y])=>({s,v:veilAxis(s)+v,y}));
const S=[];let L=0;
function spline(a,b,c,d,t){
 return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-a-3*c+d)));
}
for(let n=1;n<controls.length;n++){
 const a=controls[Math.max(0,n-2)],b=controls[n-1],c=controls[n],d=controls[Math.min(controls.length-1,n+1)],
       count=Math.ceil(Math.hypot(c.s-b.s,c.v-b.v)/17);
 for(let i=n===1?0:1;i<=count;i++){
  const t=i/count,q={s:spline(a.s,b.s,c.s,d.s,t),v:spline(a.v,b.v,c.v,d.v,t),y:spline(a.y,b.y,c.y,d.y,t)};
  const old=S.at(-1);if(old)L+=Math.hypot(q.s-old.s,q.v-old.v);
  q.d=L;S.push(q);
 }
}
export const veilClimbLength=L;
const refs=new Map(),CELL=84;
for(let i=1;i<S.length;i++){
 const a=S[i-1],b=S[i],minX=Math.floor((Math.min(a.s,b.s)-115)/CELL),maxX=Math.floor((Math.max(a.s,b.s)+115)/CELL),
  minZ=Math.floor((Math.min(a.v,b.v)-115)/CELL),maxZ=Math.floor((Math.max(a.v,b.v)+115)/CELL);
 for(let X=minX;X<=maxX;X++)for(let Z=minZ;Z<=maxZ;Z++){const name=X+':'+Z;if(!refs.has(name))refs.set(name,[]);refs.get(name).push(i);}
}
function closest(s,v){
 let q=null,D=115**2;
 for(const i of refs.get(Math.floor(s/CELL)+':'+Math.floor(v/CELL))??[]){
  const a=S[i-1],b=S[i],u=b.s-a.s,w=b.v-a.v,
   t=Math.max(0,Math.min(1,((s-a.s)*u+(v-a.v)*w)/(u*u+w*w))),
   l=s-a.s-u*t,n=v-a.v-w*t,m=l*l+n*n;
  if(m>=D)continue;
  const dist=b.d-a.d;D=m;q={s:a.s+u*t,v:a.v+w*t,y:a.y+(b.y-a.y)*t,d:a.d+dist*t,offset:Math.sqrt(m),signed:(l*w-n*u)/dist};
 }
 return q;
}
export function veilClimbClosest(x,z){
 if(Math.abs(x-VEIL.x)>2700||Math.abs(z-VEIL.z)>1400)return null;
 const q=veilLocal(x,z);if(q.s<660||q.s>1790)return null;
 return closest(q.s,q.v);
}
export function veilClimbGround(x,z,orig){
 const p=veilClimbClosest(x,z);if(!p)return orig;
 const change=p.y-orig,walk=smooth(0,28,p.d),fall=Math.min(98,24+.87*Math.abs(change));
 const w=1-smooth(5.2,fall,p.offset);
 return orig+change*w*walk;
}
export function veilClimbSeat(d,side=0){
 const x=Math.max(0,Math.min(L,d));let lo=0,hi=S.length-1;
 while(hi-lo>1){const j=(hi+lo)>>1;if(S[j].d>x)hi=j;else lo=j;}
 const a=S[lo],b=S[hi],len=b.d-a.d,u=(x-a.d)/len,
 s=a.s+(b.s-a.s)*u+(b.v-a.v)/len*side,v=a.v+(b.v-a.v)*u-(b.s-a.s)/len*side;
 return {...veilSeat(s,v),s,v,y:a.y+(b.y-a.y)*u,d:x};
}
export const VEIL_CLIMB_START={id:'veilbreak-ladder-trailhead',name:'Veilbreak · Ladder Trailhead',...veilClimbSeat(7)};
export const VEIL_CLIMB_END={id:'veilbreak-ochre-skyledge',name:'Veilbreak · Ochre Skyledge',...veilClimbSeat(L-9)};
export function veilClimbEntry(){
 const a=VEIL_CLIMB_START,b=veilClimbSeat(36);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.08};
}

export function veilClimbUpperEntry(){
 const a=veilClimbSeat(1681),b=veilClimbSeat(1697);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.056};
}
