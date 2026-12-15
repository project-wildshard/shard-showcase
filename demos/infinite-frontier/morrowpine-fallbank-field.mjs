import {morrowSeat,morrowLocal,smoothMorrow} from './morrowpine-basin-field.mjs';
const N=[[-1795.4,-231.7,14.4],[-1774,-252,18.7],[-1710,-270,23.3],[-1658,-296,25.2],[-1640,-359,28.3],[-1650,-437,33.8],[-1672,-500,39],[-1692,-574,45.8]];
const interp=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
const P=[];
for(let i=0;i<N.length-1;i++){
 const c=N[i],d=N[i+1],m=Math.ceil(Math.hypot(d[0]-c[0],d[1]-c[1])/3.5);
 for(let j=0;j<m;j++)P.push(c.map((_,k)=>interp(N[Math.max(0,i-1)][k],c[k],d[k],N[Math.min(N.length-1,i+2)][k],j/m)));
}
P.push(N.at(-1));
let length=0;
const B=new Map(),key=(s,v)=>Math.floor(s/40)+':'+Math.floor(v/40);
const SEG=[];
for(let i=0;i<P.length-1;i++){
 const a=P[i],b=P[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),s={i,along:length,d};
 SEG.push(s);length+=d;
 for(let k=Math.floor((Math.min(a[0],b[0])-28)/40);k<=Math.floor((Math.max(a[0],b[0])+28)/40);k++)
  for(let j=Math.floor((Math.min(a[1],b[1])-28)/40);j<=Math.floor((Math.max(a[1],b[1])+28)/40);j++){
   const key=k+':'+j,q=B.get(key)??[];q.push(s);B.set(key,q);
  }
}
export const MORROW_FALLBANK_LENGTH=length;
export function fallbankAt(along,v=0){
 const q=Math.max(0,Math.min(MORROW_FALLBANK_LENGTH,along)),seg=SEG.find(s=>s.along+s.d>=q)??SEG.at(-1),a=P[seg.i],b=P[seg.i+1],f=(q-seg.along)/seg.d;
 return {...morrowSeat(a[0]+(b[0]-a[0])*f+(b[1]-a[1])/seg.d*v,a[1]+(b[1]-a[1])*f-(b[0]-a[0])/seg.d*v),y:a[2]+(b[2]-a[2])*f,along:q};
}
export function fallbankLocal(x,z){
 if(Math.abs(x-447540)>290||Math.abs(z-69020)>340)return null;
 const {s,v}=morrowLocal(x,z),q=B.get(key(s,v));
 if(!q)return null;
 let best=Infinity,out=null;
 for(const e of q){
  const a=P[e.i],b=P[e.i+1],dx=b[0]-a[0],dy=b[1]-a[1],f=Math.max(0,Math.min(1,((s-a[0])*dx+(v-a[1])*dy)/(e.d**2)));
  const d=Math.hypot(s-a[0]-dx*f,v-a[1]-dy*f);
  if(d<best){best=d;out={offset:d,y:a[2]+(b[2]-a[2])*f,along:e.along+e.d*f};}
 }
 return out;
}
export function cutFallbank(x,z,base){
 const a=fallbankLocal(x,z);
 if(!a||a.offset>21)return base;
 const edge=1-smoothMorrow(3.1,21,a.offset);
 const fade=smoothMorrow(0,14,a.along)*(1-.65*smoothMorrow(MORROW_FALLBANK_LENGTH-9,MORROW_FALLBANK_LENGTH,a.along));
 return base+(a.y-base)*edge*fade;
}
export const MORROW_FALLBANK={id:'morrowpine-fallbank-shelf',name:'Morrowpine · Fallbank Shelf',...fallbankAt(MORROW_FALLBANK_LENGTH-4)};
export function fallbankEntry(){
 const p=fallbankAt(1),q=fallbankAt(9);
 return {...p,yaw:Math.atan2(q.x-p.x,q.z-p.z),pitch:-.06};
}
