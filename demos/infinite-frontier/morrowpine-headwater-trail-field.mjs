import {morrowSeat,morrowLocal,smoothMorrow as sm} from './morrowpine-basin-field.mjs';
const O=morrowSeat(-1570,-1050);
const N=[[-1690.2,-567.2,44.4],[-1698,-602,38],[-1630,-639,38],[-1530,-682,42],[-1502,-739,49],
 [-1551,-804,71],[-1480,-876,92],[-1392,-927,121],[-1450,-981,145],[-1490,-1020,165],
 [-1468,-1078,182],[-1545,-1100,198],[-1601,-1138,209],[-1618,-1203,212],
 [-1576,-1260,212],[-1548,-1321,212],[-1543,-1406,212],[-1550,-1476,214],[-1585,-1521,213],[-1616.95,-1559.10,210.50]];
const P=[],G=new Map(),F=[];
const spline=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
for(let i=0;i<N.length-1;i++){
 const c=N[i],d=N[i+1],steps=Math.ceil(Math.hypot(d[0]-c[0],d[1]-c[1])/4);
 for(let j=0;j<steps;j++)P.push(c.map((_,k)=>spline(N[Math.max(0,i-1)][k],c[k],d[k],N[Math.min(N.length-1,i+2)][k],j/steps)));
}
P.push(N.at(-1));
let length=0;
for(let i=0;i<P.length-1;i++){
 const a=P[i],b=P[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),f={a,b,d,s:length};
 F.push(f);length+=d;
 for(let u=Math.floor((Math.min(a[0],b[0])-47)/48);u<=Math.floor((Math.max(a[0],b[0])+47)/48);u++)
  for(let v=Math.floor((Math.min(a[1],b[1])-47)/48);v<=Math.floor((Math.max(a[1],b[1])+47)/48);v++){
   const k=u+':'+v,g=G.get(k)??[];g.push(f);G.set(k,g);
  }
}
export const HEADWATER_TRAIL_LENGTH=length;
export function headwaterTrailAt(s,off=0){
 const q=Math.max(0,Math.min(length,s)),{a,b,d,s:n}=F.find(f=>f.s+f.d>=q)??F.at(-1),t=(q-n)/d,
  u=a[0]+(b[0]-a[0])*t+(b[1]-a[1])*off/d,v=a[1]+(b[1]-a[1])*t-(b[0]-a[0])*off/d;
 return {...morrowSeat(u,v),y:a[2]+(b[2]-a[2])*t,s:q};
}
export function headwaterTrailLocal(x,z){
 if(Math.abs(x-O.x)>730||Math.abs(z-O.z)>730)return null;
 const {s,v}=morrowLocal(x,z),list=G.get(Math.floor(s/48)+':'+Math.floor(v/48));if(!list)return null;
 let best=Infinity,out=null;
 for(const e of list){
  const {a,b,d}=e,dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((s-a[0])*dx+(v-a[1])*dy)/d**2)),
   off=Math.hypot(s-a[0]-dx*t,v-a[1]-dy*t);
  if(off<best){best=off;out={offset:off,along:e.s+t*d,y:a[2]+(b[2]-a[2])*t};}
 }
 return out;
}
export function gradeHeadwaterTrail(x,z,y){
 const q=headwaterTrailLocal(x,z);
 if(!q||q.offset>44)return y;
 const feather=(1-sm(5.2,Math.min(44,14+.56*Math.abs(q.y-y)),q.offset))*sm(0,11,q.along)*(1-sm(length-18,length,q.along));
 return y+(q.y-y)*feather;
}
export function headwaterTrailEntry(){
 const a=headwaterTrailAt(1),b=headwaterTrailAt(10);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.023};
}
