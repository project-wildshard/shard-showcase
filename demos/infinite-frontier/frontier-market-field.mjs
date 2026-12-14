import {groundAtWalk,land,WATER,hash,SEED} from './world.mjs';

export const MARKET_CELL=6144;
const cache=new Map();
const collars=[[0,0,11500],[-19200,-9650,3100],[-17065,15810,2800],[9800,8200,3500],[-1210,19380,2900],[24750,-16800,2400]];
const titles=['Skyrime','Russet','Stillreed','Cinder'];
export const marketStalls=[
 {u:-6.15,v:-3.7,w:4.6,l:5.55},{u:6.8,v:1.2,w:5.5,l:7.8},
 {u:-7.7,v:8.9,w:6.3,l:7.7},{u:8.85,v:14.1,w:7.2,l:9.3},
 {u:-7.0,v:20.6,w:4.65,l:6.3}
];
export const marketGateV=-13.5;
export const marketWorld=(m,u,v)=>({x:m.x+u*m.cz+v*m.sx,z:m.z-u*m.sx+v*m.cz});
export function marketLocal(m,x,z){const a=x-m.x,b=z-m.z;return {u:a*m.cz-b*m.sx,v:a*m.sx+b*m.cz};}
export function marketGround(m,u,v){const {x,z}=marketWorld(m,u,v);return groundAtWalk(x,z);}
function testSeat(m){
 let shift=0,prev=marketGround(m,0,-30),lo=prev,hi=prev;
 for(let v=-29;v<=26;v++){
  const h=marketGround(m,0,v),left=marketGround(m,-1.1,v),right=marketGround(m,1.1,v);
  const grade=Math.max(Math.abs(h-prev),Math.abs(left-h),Math.abs(right-h));if(grade>.44)return null;
  shift+=grade;prev=h;lo=Math.min(lo,h,left,right);hi=Math.max(hi,h,left,right);
 }
 if(lo<WATER+3.6||hi-lo>9.2)return null;
 for(const b of marketStalls){
  const z0=b.v-b.l/2,z1=b.v+b.l/2;
  const ys=[marketGround(m,b.u-b.w/2,z0),marketGround(m,b.u+b.w/2,z0),marketGround(m,b.u-b.w/2,z1),marketGround(m,b.u+b.w/2,z1)];
  if(Math.min(...ys)<WATER+2.5||Math.max(...ys)-Math.min(...ys)>2.1)return null;
  shift+=(Math.max(...ys)-Math.min(...ys))*.56;
 }
 return {shift,lo,hi};
}
export function fieldMarket(i,j){
 const k=i+':'+j;if(cache.has(k))return cache.get(k);
 let best=null,cost=Infinity;
 for(let n=0;n<30;n++){
  const key=SEED+105400,x=Math.round((i+((n%6)+.17+.62*hash(i*17+n,j,key))/6)*MARKET_CELL);
  const z=Math.round((j+((n/6|0)+.18+.61*hash(j*17+n,i,key+2))/5)*MARKET_CELL);
  if(!collars.every(([a,b,r])=>Math.hypot(x-a,z-b)>r))continue;
  const f=land(x,z);if(!f.macro||f.macro.weight<.76||f.y<WATER+6||f.y>270)continue;
  const yaw=hash(i*17+n,j,key+5)*Math.PI*2,kind=f.macro.kind;
  const m={id:'market:'+k,x,z,y:groundAtWalk(x,z),yaw,sx:Math.sin(yaw),cz:Math.cos(yaw),
   kind,name:titles[kind]+' Exchange',seed:key+n*97+i*11+j*17};
  const g=testSeat(m);if(!g)continue;
  const score=g.shift+.09*(g.hi-g.lo)+1.7*hash(i*19+n,j,key+8);
  if(score<cost){best={...m,terrain:g};cost=score;}
 }
 if(cache.size>=96)cache.delete(cache.keys().next().value);
 cache.set(k,best);return best;
}
export function nearestMarket(x,z,limit=670){
 if(Math.hypot(x,z)<11000)return null;
 const a=Math.floor(x/MARKET_CELL),b=Math.floor(z/MARKET_CELL);let pick=null;
 for(let j=b-1;j<=b+1;j++)for(let i=a-1;i<=a+1;i++){
  if(x<i*MARKET_CELL-limit||x>(i+1)*MARKET_CELL+limit||z<j*MARKET_CELL-limit||z>(j+1)*MARKET_CELL+limit)continue;
  const m=fieldMarket(i,j);if(!m)continue;
  const d=Math.hypot(m.x-x,m.z-z);if(d<limit){pick=m;limit=d;}
 }
 return pick;
}
export function marketAllows(m,x,z){
 if(!m||Math.hypot(x-m.x,z-m.z)>34)return true;
 const {u,v}=marketLocal(m,x,z);
 if(Math.abs(v-marketGateV)<.85&&Math.abs(Math.abs(u)-3.55)<.85)return false;
 if((u-2.98)**2+(v-19.40)**2<1.72**2)return false;
 for(const b of marketStalls){
  const face=Math.sign(b.u)*(u-b.u);
  if(face>=b.w*.5-.37&&face<b.w*.5+.36&&Math.abs(v-b.v)<b.l*.535)return false;
  if(Math.abs(v-b.v)<b.l*.5+.23&&Math.abs(v-b.v)>b.l*.5-.20&&Math.abs(u-b.u)<b.w*.52)return false;
  if(Math.abs(face+.2*b.w)<.55&&Math.abs(v-b.v)<b.l*.39)return false;
  if(Math.abs(face+b.w*.59)<.39&&Math.abs(v-b.v)>b.l*.37&&Math.abs(v-b.v)<b.l*.62)return false;
 }
 return true;
}
export function marketEntry(variant='approach',fixture='russet'){
 const k={russet:[11,7],skyrime:[-7,-9],stillreed:[12,17],cinder:[5,-11]}[fixture]??[11,7];
 const m=fieldMarket(...k);if(!m)return null;
 const inside=variant==='court',q=marketWorld(m,inside?-1.45:0,inside?8.2:-27);
 return {...q,yaw:m.yaw+(inside?.43:0),pitch:inside?-.075:.028,marketId:m.id};
}
