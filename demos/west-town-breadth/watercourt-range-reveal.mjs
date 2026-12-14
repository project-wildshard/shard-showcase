import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const {lerp:L,smoothstep:S,clamp}=T.MathUtils;
export function composeWatercourtRangeReveal(promenade,floorY){
 if(!promenade?.receipt?.sourceGroundSamples||promenade.receipt.collisionChanged!==false)
  throw Error('Verified southern promenade required');
 const p0=promenade.view(0),p1=promenade.view(.012);
 const origin=[-37.36,34.02];
 const points=[origin,[-36.54,36.34],[-36.16,40.2],[-36.1,46.81],[p0.eye[0],p0.eye[2]]];
 const c=new T.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z)),false,'centripetal',.40);
 c.arcLengthDivisions=420;
 const d=c.getLength(),n=Math.ceil(d/.12),samples=[];
 let probes=0,steepest=0,old=null;
 for(let i=0;i<=n;i++){
  const t=i/n,u=c.getPointAt(t),f=c.getTangentAt(t);
  const heights=[-.43,0,.43].map(k=>{
   const h=floorY(u.x-f.z*k,u.z+f.x*k);probes++;
   if(!Number.isFinite(h)||h<-.08||h>.27)throw Error('Bridge-to-gate lacks native ground at '+[u.x,u.z].map(x=>x.toFixed(3)));
   return h;
  });
  const y=heights[1];
  if(old!==null)steepest=Math.max(steepest,Math.abs(y-old));
  if(Math.max(...heights)-Math.min(...heights)>.14||steepest>.19)
   throw Error('Bridge-to-gate connector has a hard native change');
  samples.push(y);old=y;
 }
 const outer=promenade.receipt.meters,join=d/(outer+d);
 const anchor=[
  [0,[-42.11,2.45,45.22],64],
  [.32,[-40.77,2.26,46.88],63],
  [.66,[-37.70,2.56,58.11],64],
  [1,p0.aim,p0.fov],
 ];
 function frame(t){
  t=clamp(t,0,1);
  if(t>=join){const f=promenade.view((t-join)/(1.-join));return {...f,chapter:t<join+.13?'Range Gate':'Wooded road and southern ridge'};}
  const s=t/join,u=c.getPointAt(s),j=Math.floor(s*n),a=s*n-j;
  const adj=p0.eye[1]-(samples[n]+1.72);
  const y=L(samples[j],samples[Math.min(n,j+1)],a)+1.72+adj*S(s,.82,1.);
  const k=Math.max(0,anchor.findIndex(row=>row[0]>=s)-1),g=anchor[k],h=anchor[k+1],w=S(s,g[0],h[0]);
  return {eye:[u.x,y,u.z],aim:g[1].map((v,i)=>L(v,h[1][i],w)),fov:L(g[2],h[2],w),chapter:'Working Watercourt quay'};
 }
 const before=frame(join-1e-5),after=frame(join);
 const seam=V(...before.eye).distanceTo(V(...after.eye));
 if(seam>.02||p1.eye[2]<=p0.eye[2])throw Error('Watercourt connector continuity is broken');
 return {frame,receipt:{cameraOnly:true,editingOriginalFloors:false,meters:+(d+outer).toFixed(2),
  connectorMeters:+d.toFixed(2),connectorFloorProbes:probes,originalPromenadeFloorChecks:promenade.receipt.sourceGroundSamples,
  originalPromenadeClearance:promenade.receipt.clearedSideAndCenterRays,transitionJumpMeters:+seam.toFixed(4),artOnly:true}};
}
