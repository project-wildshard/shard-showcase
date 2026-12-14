import {hash} from './world.mjs';
// Bounded Voronoi masonry: neighboring faces share surveyed edges, and
// the joints vary naturally without holes large enough to read as cobbles
// strewn at random. Grid noise only chooses a seed; it never makes a square.
function cut(poly,nx,nz,limit){
 const r=[];
 for(let i=0;i<poly.length;i++){
  const a=poly[i],b=poly[(i+1)%poly.length],p=a[0]*nx+a[1]*nz-limit,q=b[0]*nx+b[1]*nz-limit;
  if(p<=0)r.push(a);
  if((p>0)!==(q>0)){
   const t=p/(p-q);r.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);
  }
 }
 return r;
}
const W=7,N=64,step=.72,along=.74;
export function seatStreetSetts(seed){
 const points=[],rows=[];
 for(let j=0;j<N;j++)for(let i=0;i<W;i++){
  const f=hash(j,i,seed+7523),g=hash(j,i,seed+7621),p={x:(i-3)*step+(f-.5)*.63,z:-22.1+j*along+(g-.5)*.61};
  points.push({...p,i,j,colour:hash(j,i,seed+7921),bury:hash(i,j,seed+7931)});
 }
 for(const p of points){
  const {i,j,x,z}=p;
  const halfWidth=2.20+.24*Math.sin(z*.21+seed*.087)+.13*Math.sin(z*.63);
  const z0=Math.max(-22.93,z-1.9),z1=Math.min(25.10,z+1.9);
  let q=[[-halfWidth,z0],[halfWidth,z0],[halfWidth,z1],[-halfWidth,z1]];
  for(let v=Math.max(0,j-3);v<=Math.min(N-1,j+3);v++)for(let u=Math.max(0,i-3);u<=Math.min(W-1,i+3);u++){
   const b=points[v*W+u];if(p===b)continue;
   const dx=b.x-x,dz=b.z-z,lim=(b.x*b.x+b.z*b.z-x*x-z*z)*.5;
   q=cut(q,dx,dz,lim);
  }
  if(q.length<3)continue;
  const cx=q.reduce((a,b)=>a+b[0],0)/q.length,cz=q.reduce((a,b)=>a+b[1],0)/q.length;
  const weight=(.050+.061*p.bury)+(i===0||i===W-1?.065:0);
  const vertices=q.map(([x,z])=>{
   const d=Math.hypot(x-cx,z-cz),gap=.013+weight*.16;
   const r=Math.max(.78,(d-gap)/d);return [cx+(x-cx)*r,cz+(z-cz)*r];
  });
  if(i<=1||i>=W-2){
   const edge=Math.abs(cx)/halfWidth;
   if(edge>.76&&p.bury>.74+.13*Math.sin(z*.54))continue;
  }
  const area=vertices.reduce((v,a,i)=>{const b=vertices[(i+1)%vertices.length];return v+a[0]*b[1]-a[1]*b[0];},0)*.5;
  if(area<=.015)continue;
  rows.push({...p,centre:[cx,cz],vertices,edge:(i===0||i===W-1)});
 }
 return rows;
}
