import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
export const SAWTOOTH_SKIRT='moon-cantor-sawtooth-skirt';
const TAU=2*Math.PI,ss=T.MathUtils.smoothstep;
const gauss=(x,s)=>Math.exp(-((x/s)**2));
const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
export function sawtoothDraft(b,L){
 return (u,v,pose={t:0,w:false,front:0,back:0},d=0)=>{
  // The open overlap begins nearly closed at the waist, then traces
  // a narrow bias slit down the front right. Two overlapping ridge
  // creases continue past the smooth hip and break the hem's silhouette.
  const opening=.020+.145*ss(v,.22,1);
  const a=.59-opening+u*(TAU-2*opening),s=Math.sin(a),c=Math.cos(a);
  const right=gauss(angle(a-1.37),.62),left=gauss(angle(a+1.78),.73),front=Math.max(0,c),rear=Math.max(0,-c);
  const foldBand=ss(v,.25,.82),f=a/TAU*13+.14*Math.sin(2.9*a+v*.88),pleat=((f%1)+1)%1;
  // A crease is a face with an asymmetric steep return, not a deep spike.
  const crease=(pleat<.79?pleat/.79:(1-pleat)/.21)-.50;
  const fold=foldBand*(.007+.008*right)*crease;
  const cut=.312+.083*right-.081*left-.064*front**4+.016*Math.sin(a+.6);
  const hip=ss(v,0,.233),flare=ss(v,.26,1);
  const y=(.059-cut*v)*L+.011*L*Math.cos(a*2.03)*v**4;
  const clearance=flare*(pose.front*front**2+pose.back*rear**2);
  const swing=pose.w?.012*Math.sin(pose.t-1.21*v+.62*a)*v*v:.0025*Math.sin(pose.t*.30+a)*v*v;
  const hipEase=gauss(v-.29,.19)*ss(v,0,.16)*(1-ss(v,.38,.69));
  const rx=T.MathUtils.lerp(b.waist+.014,b.hip+.012,hip)+.014*hipEase*Math.abs(s)**2+.045*flare+fold+d;
  const rz=T.MathUtils.lerp(.089*b.depth,.132*b.depth,hip)+.021*hipEase*(.42+.58*rear)+.050*flare+fold+d;
  let xx=rx*s+swing,zz=(rz+clearance)*c+.55*swing;
  if(pose.envelope){
   const cur=Math.hypot(xx,zz),target=pose.envelope(Math.atan2(xx,zz),y)+d;
   const push=Math.max(0,target-cur)*ss(v,.085,.18);
   if(cur>1e-8){xx+=push*xx/cur;zz+=push*zz/cur;}
  }
  return [xx,y,.017+zz];
 };
}
export function fitSawtooth({spine,b,L,legs,clothFrames},{surface,fit,strip}){
 const face=finish(0x354655,'wool'),inside=finish(0x212a35,'silk'),binding=finish(0x4c5660,'linen'),stock=finish(0x2b2736,'velvet');
 const pattern=sawtoothDraft(b,L),state={t:0,w:false,front:0,back:0};
 const outer=(u,v)=>pattern(u,v,state),lining=(u,v)=>pattern(1-u,v,state,-.00137),
 hem=(u,v)=>pattern(u,.969+.031*v,state,.00125),slit=(u,v)=>pattern(.016*u,.130+.87*v,state,.00134);
 const layers=[[outer,face,144,53,'angled pleated shell'],[lining,inside,144,53,'backed lining'],[hem,binding,144,7,'turned irregular hem'],[slit,binding,6,45,'bias slit facing']].map(([fn,mat,c,r,n])=>{
  const o=surface(spine,mat,fn,c,r);o.name='Sawtooth / '+n;return {o,fn,c,r};});
 const waist=(u,v)=>pattern(u,.005+.067*v,state,.0021);
 surface(spine,binding,waist,124,8).name='Sawtooth / shaped waist binding';
 strip(spine,inside,Array.from({length:120},(_,i)=>waist(i/119,.88)),.00095);
 const tubes=[];
 for(const l of legs){
  // The garment owns the hip crown. Stocking panels start inside it
  // and widen toward the visible thigh, so they cannot cross the outside
  // edge of the fabric at a raised leg or give the skirt false holes.
  const thigh=fit(l.thigh,.0038,.0038).map(([y,x,z,d,c])=>{
   const inner=ss(y/L,-.168,.023);
   return [y,x*(1-.38*inner),z*(1-.34*inner),d,c];
  });
  clothFrames.push(fitTrouserLeg(stock,l,L,thigh,fit(l.shin,.0021,.0025)));
  tubes.push(l.upper.children.at(-1));
 }
 // Cache the actual moving stocking envelope in a polar chart. The
 // skirt relaxes outside the thigh's swept surface rather than adding
 // blanket width to both hips or disguising the collision with texture.
 const p=new T.Vector3(),A=72,H=36,lim=.41*L,grid=new Float32Array(A*H);
 const ta=v=>((v/TAU%1+1)%1)*A,ty=y=>T.MathUtils.clamp((.068*L-y)/lim,0,.9999)*(H-1);
 state.envelope=(a,y)=>{
  const x=ta(a),q=ty(y),i=Math.floor(x),j=Math.floor(q),s=x-i,t=q-j,r=Math.min(H-1,j+1);
  const l=i%A,h=(i+1)%A;
  return (grid[j*A+l]*(1-s)+grid[j*A+h]*s)*(1-t)+(grid[r*A+l]*(1-s)+grid[r*A+h]*s)*t;
 };
 clothFrames.push((t,w)=>{
  Object.assign(state,{t,w,front:0,back:0});spine.updateWorldMatrix(true,false);
  for(const l of legs){
   l.upper.updateWorldMatrix(true,false);l.upper.localToWorld(p.set(0,-.286*L,0));spine.worldToLocal(p);
   state.front=Math.max(state.front,Math.min(.124,(p.z-.046)*.84));
   state.back=Math.max(state.back,Math.min(.116,(-p.z-.043)*.86));
  }
  grid.fill(0);
  for(const tube of tubes){
   tube.updateWorldMatrix(true,false);const attr=tube.geometry.attributes.position;
   for(let row=0;row<=21;row++)for(let col=0;col<40;col+=2){
    p.fromBufferAttribute(attr,row*41+col);tube.localToWorld(p);spine.worldToLocal(p);
    if(p.y<-.36*L||p.y>.07*L)continue;
    const z=p.z-.017,a=ta(Math.atan2(p.x,z)),q=ty(p.y),i=Math.floor(a),j=Math.floor(q),r=Math.hypot(p.x,z)+.009;
    for(let m=Math.max(0,j-3);m<=Math.min(H-1,j+3);m++)for(let n=-3;n<=3;n++){
     const k=m*A+(i+n+A)%A,b=r-.0026*Math.abs(i+n-a)-.0016*Math.abs(m-q);
     grid[k]=Math.max(grid[k],b);
    }
   }
  }
  for(const {o,fn,c,r} of layers){
   const a=o.geometry.attributes.position;
   for(let j=0;j<=r;j++)for(let k=0;k<=c;k++)a.setXYZ(j*(c+1)+k,...fn(k/c,j/r));
   a.needsUpdate=true;o.geometry.computeVertexNormals();o.geometry.computeBoundingSphere();
  }
 });
}
