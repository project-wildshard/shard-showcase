import {marketWorld,marketGround,fieldMarket} from './frontier-market-field.mjs';
import {WATER,groundAtWalk} from './world.mjs';
const STEP=7, HALF=75, ROW=108, WIDTH=HALF*2+1;
const V0=25, LIMIT=.57;
const dirs=[[0,1],[1,1],[-1,1],[1,0],[-1,0],[0,-1],[1,-1],[-1,-1]];
const hard=(u,v)=>v>71&&(Math.abs(u)>17||v>81);
const lerp=(a,b,t)=>a+(b-a)*t;
const ij=(a,b)=>b*WIDTH+a;
const U=a=>(a-HALF)*STEP;
const Z=b=>V0+b*STEP;
function heap(){
 const a=[];
 return {
  get size(){return a.length;},
  push(x){let i=a.length;a.push(x);while(i){const p=(i-1)>>1;if(a[p][1]<=x[1])break;a[i]=a[p];i=p;}a[i]=x;},
  pull(){const top=a[0],x=a.pop();if(!a.length)return top;
   let i=0;for(let j=1;j<a.length;j=i*2+1){
    if(j+1<a.length&&a[j+1][1]<a[j][1])j++;
    if(a[j][1]>=x[1])break;a[i]=a[j];i=j;
   }a[i]=x;return top;}
 };
}
function seat(m,u,v,n){
 const y=marketGround(m,u,v);
 if(y<WATER+2.3)return false;
 if(n){const s=[[u-6,v],[u+6,v],[u,v-6],[u,v+6]];
  if(s.some(([a,b])=>Math.abs(marketGround(m,a,b)-y)>3.7))return false;
 }
 return y;
}
function fit(m,a,b,y){
 const len=Math.hypot(a.u-b.u,a.v-b.v),n=Math.max(2,Math.ceil(len/1.3));
 let diff=0,old=y;
 for(let i=1;i<=n;i++){
  const h=seat(m,lerp(a.u,b.u,i/n),lerp(a.v,b.v,i/n),false);
  if(h===false)return Infinity;
  const g=Math.abs(old-h)/(len/n);if(g>LIMIT)return Infinity;diff=Math.max(g,diff);old=h;
 }
 return diff;
}
export function solveRussetCliff(site=fieldMarket(11,7)){
 if(!site)return null;
 const y=new Float32Array(ROW*WIDTH),dist=new Float64Array(ROW*WIDTH),parents=new Int32Array(ROW*WIDTH),closed=new Uint8Array(ROW*WIDTH);
 dist.fill(Infinity);parents.fill(-1);y.fill(NaN);
 const H=(a,b)=>{const id=ij(a,b),o=y[id];if(!Number.isNaN(o))return o;
  return y[id]=marketGround(site,U(a),Z(b));
 };
 const from=ij(HALF,0),Y=H(HALF,0),goals=[];
 for(let b=41;b<99;b+=2)for(let a=3;a<WIDTH-3;a+=2){
  const u=U(a),v=Z(b),h=H(a,b);if(h<90||h>122||!hard(u,v))continue;
  if(seat(site,u,v,true)===false)continue;
  const rank=Math.abs(v-455)*.48+Math.abs(u+310)*.19+Math.abs(h-118)*.98;
  goals.push({a,b,rank,h});
 }
 const options=goals.sort((a,b)=>a.rank-b.rank).slice(0,68),gset=new Set(options.map(x=>ij(x.a,x.b)));
 const heuristic=(a,b)=>options.reduce((v,x)=>Math.min(v,Math.hypot(a-x.a,b-x.b)*STEP),Infinity);
 const open=heap();dist[from]=0;open.push([from,heuristic(HALF,0)]);let found=-1,scanned=0;
 while(open.size){
  const [id]=open.pull();if(closed[id])continue;closed[id]=1;scanned++;
  if(gset.has(id)){found=id;break;}
  const a=id%WIDTH,b=id/WIDTH|0,h=H(a,b),U0=U(a),V=Z(b);
  for(const [dx,dz] of dirs){
   const na=a+dx,nb=b+dz;if(na<0||nb<0||na>=WIDTH||nb>=ROW)continue;
   const key=ij(na,nb);if(closed[key])continue;
   const x=U(na),z=Z(nb),k=H(na,nb),d=(dx&&dz?Math.SQRT2:1)*STEP;
   if((Math.abs(x)>11&&z<62)||Math.abs(k-h)>LIMIT*d*.97||k<WATER+2)continue;
   const cross=Math.max(Math.abs(marketGround(site,x+1.33,z)-k),Math.abs(marketGround(site,x,z+1.33)-k))/1.33;
   if(cross>.81)continue;
   const g=fit(site,{u:U0,v:V},{u:x,v:z},h);if(!Number.isFinite(g))continue;
   const cost=dist[id]+d*(1+g*g*6.8+cross*.15)+Math.max(0,h-k)*.87;
   if(cost>=dist[key])continue;
   dist[key]=cost;parents[key]=id;open.push([key,cost+heuristic(na,nb)]);
  }
 }
 if(found<0)return null;
 const nodes=[];for(let i=found;i>=0;i=parents[i])nodes.push({u:U(i%WIDTH),v:Z(i/WIDTH|0)});nodes.reverse();
 const simplified=[nodes[0]];let p=0;
 while(p<nodes.length-1){
  let best=p+1;
  for(let j=p+2;j<Math.min(nodes.length,p+6);j++){
   const q=fit(site,nodes[p],nodes[j],marketGround(site,nodes[p].u,nodes[p].v));
   if(q<=.47)best=j;else break;
  }
  simplified.push(nodes[best]);p=best;
 }
 const points=simplified.map(q=>{const g=marketWorld(site,q.u,q.v);return {...g,y:groundAtWalk(g.x,g.z),...q};});
 const grade=Math.max(...simplified.map((q,i)=>i?fit(site,simplified[i-1],q,points[i-1].y):0));
 const length=points.reduce((a,q,i)=>a+(i?Math.hypot(q.x-points[i-1].x,q.z-points[i-1].z):0),0);
 return {points,length,rise:points.at(-1).y-Y,grade,scanned,marketId:site.id};
}
export function cliffPathSeat(path,d){
 if(!path)return null;
 let left=Math.max(0,Math.min(d,path.length));
 for(let i=1;i<path.points.length;i++){
  const a=path.points[i-1],b=path.points[i],len=Math.hypot(a.x-b.x,a.z-b.z);
  if(left>len&&i<path.points.length-1){left-=len;continue;}
  const t=Math.max(0,Math.min(1,left/len)),x=lerp(a.x,b.x,t),z=lerp(a.z,b.z,t);
  return {x,z,y:groundAtWalk(x,z),yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.044};
 }
 return null;
}
