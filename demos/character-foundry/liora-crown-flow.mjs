// Editable Liora Crown Flow study. The geodesic chart follows the measured
// neutral skull. The part banks and comb lanes below are vertex displacement,
// not stripes painted on the old cap. Hair and body geometry are independent.
import * as T from 'three';
const S=T.MathUtils.smoothstep,mix=T.MathUtils.lerp,TAU=Math.PI*2;
const wrap=x=>x-Math.floor(x),signed=x=>wrap(x+.5)-.5, bell=(x,w)=>Math.exp(-((x/w)**2));
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const crownPart=v=>-.076+.089*v+.043*Math.sin(v*2.43);
export function crownFlowField(u,v){
 const p=crownPart(v),d=signed(u-p),spread=Math.abs(d),anterior=1-S(spread,.32,.47);
 const crown=S(v,.01,.23)*(1-S(v,.78,.99)),root=S(v,.025,.14)*(1-S(v,.73,.92));
 // Hair grows diagonally away from two low banks. A high bend on one bank
 // and a softer, wider back bank keep the hair from looking mirror perfect.
 const lobe=bell(d+.066,.065)*.0059+bell(d-.074,.100)*.00365;
 const seam=bell(d,.0138)*.00265*root;
 const lane=u*16+1.83*v+.38*Math.sin(v*3.4+TAU*d*2)+.095*Math.sin(TAU*u*4+v*8.1);
 const curved=bell(Math.sin(TAU*lane),.24)*Math.max(0,Math.cos(TAU*lane));
 const group=1+.27*Math.cos(TAU*u*6+.94*Math.sin(v*4.2));
 const fracture=Math.sin(TAU*(59*u+7.3*v)+.71*Math.sin(11*v+TAU*u*12.));
 const gathering=S(Math.abs(signed(u)),.25,.40)*(1-S(v,.50,.94))*S(v,.023,.11);
 const rearLane=16*(u+.029*Math.sin(v*Math.PI))+2.30*v+.14*Math.cos(TAU*u*5);
 const rearPleat=Math.max(0,Math.cos(TAU*rearLane))**3;
 const relief=crown*anterior*(lobe+.00079*curved*group+.00012*fracture)-seam+.00086*gathering*rearPleat;
 return {relief, comb: u+.049*v+.060*Math.sin(TAU*d)*Math.sin(Math.PI*v)+.014*Math.sin(TAU*u*2+2.7*v)};
}
export function sculptCrown(base){
 const pos=base.getAttribute('position'),nx=176,ny=62;
 function sample(u,v){
  const x=64*wrap(u),y=40*Math.max(0,Math.min(.999999,v)),i=Math.floor(x),j=Math.floor(y),k=j*65+i;
  const p=V().fromBufferAttribute(pos,k).lerp(V().fromBufferAttribute(pos,k+1),x-i);
  const q=V().fromBufferAttribute(pos,k+65).lerp(V().fromBufferAttribute(pos,k+66),x-i);
  return p.lerp(q,y-j);
 }
 function normal(u,v){
  const dx=sample(u+.0045,v).sub(sample(u-.0045,v)),dy=sample(u,Math.min(.999999,v+.006)).sub(sample(u,Math.max(0,v-.006)));
  if(dx.lengthSq()<1e-9)return V(0,1,0);
  return dx.cross(dy).normalize();
 }
 function point(u,v){
  const f=crownFlowField(u,v),n=normal(u,v);
  return sample(u,v).addScaledVector(n,f.relief);
 }
 function locate(u,v,lift=0){
  const p=point(u,v);
  if(lift!==0){
   const a=point(u+.0036,v).sub(point(u-.0036,v)),b=point(u,Math.min(.999999,v+.007)).sub(point(u,Math.max(0,v-.007)));
   const n=a.cross(b).normalize();p.addScaledVector(n.lengthSq()>.2?n:normal(u,v),lift);
  }
  return p;
 }
 const p=[],uv=[],idx=[];
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const u=i/nx,v=j/ny,q=point(u,v);p.push(q.x,q.y,q.z);uv.push(crownFlowField(u,v).comb,v);
  if(i&&j){const k=j*(nx+1)+i;idx.push(k-nx-2,k-nx-1,k-1,k-nx-1,k,k-1);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(idx);g.computeVertexNormals();
 const n=g.attributes.normal;
 for(let j=0;j<=ny;j++){const k=j*(nx+1),a=V().fromBufferAttribute(n,k).add(V().fromBufferAttribute(n,k+nx)).normalize();n.setXYZ(k,a.x,a.y,a.z);n.setXYZ(k+nx,a.x,a.y,a.z);}
 return {g,locate};
}
const cubic=(P,A,Q,B,t)=>{
 const u=t*t,w=u*t;
 return P.clone().multiplyScalar(2*w-3*u+1).addScaledVector(A,w-2*u+t).addScaledVector(Q,-2*w+3*u).addScaledVector(B,w-u);
};
export function continuousCrossfall(at,u){
 // The round profile closes at u=0/1 instead of crossing ribbon surfaces
 // with flipped normals at the clear temple. u follows the outer volume
 // left→right, then returns along the thin inner volume.
 const w=.5-.5*Math.cos(TAU*u),arc=Math.sin(TAU*u),mid=.435+.317*w;
 const weight=Math.sin(Math.PI*w)**.79;
 const rootAt=t=>at(mid-.020*(1-t)*weight,.26*(1-t),.00125+.00105*arc*S(t,.2,.96));
 const R=rootAt(1),before=rootAt(.998);
 // Exactly use the measured exit tangent of the fitted scalp. No angular
 // nape joint, no abrupt thinning, and no free root strip over the shell.
 const S1=V(mix(R.x,mix(-.078,-.166,w),.37),R.y-.071,Math.min(R.z-.018,-.112-.014*weight)+.0047*arc);
 const S2=V(mix(-.082,-.160,w),R.y-.223-.043*weight,-.142-.015*weight+.0072*arc);
 const E=V(mix(-.093,-.147,w),at(mid,0,.00125).y-.324-.058*weight+.0105*Math.sin(TAU*w*3.16),-.144-.021*weight);
 const d0=R.clone().sub(before).multiplyScalar(.21/(.28*.002));
 const d1=S2.clone().sub(R).multiplyScalar(.43);d1.z=Math.min(d1.z,-.027);
 const d2=E.clone().sub(S1).multiplyScalar(.42);
 const d3=E.clone().sub(S2).multiplyScalar(.74);
 return {at(t){
  if(t<=.28)return rootAt(t/.28);
  if(t<=.49)return cubic(R,d0,S1,d1.clone().multiplyScalar(.21/.29),(t-.28)/.21);
  if(t<=.78)return cubic(S1,d1,S2,d2,(t-.49)/.29);
  return cubic(S2,d2.clone().multiplyScalar(.22/.29),E,d3,(t-.78)/.22);
 },drag:t=>S(t,.48,1)**1.64};
}
