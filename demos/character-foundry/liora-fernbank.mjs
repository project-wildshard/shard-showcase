import * as T from 'three';
import {finish,anchorWeave} from './garment-finish.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {ridingContact} from './liora-ashvale.mjs';
export const FERNBANK='thornrunner-pants-fernbank';
const {sin,cos,PI}=Math,TAU=2*PI,ss=T.MathUtils.smoothstep,mix=T.MathUtils.lerp,origin=.016;
const peak=(a,w)=>Math.exp(-(Math.atan2(sin(a),cos(a))**2)/w);
export function fernbankWrap(b,L,u,v,state={},d=0){
 const fall=ss(v,.24,.89),foldIn=ss(v,.12,.56);
 // Closed diagonal overlap at the waist opening into a narrow knee vent.
 // The two ends share an angle band at the top, then their hems part.
 const seam=.575-.232*ss(v,0,1),opening=.246*ss(v,.32,.98);
 const a=seam-.117+.090*sin(v*PI*.91)+u*(TAU+.231-opening);
 const s=sin(a),c=cos(a),front=Math.max(0,c),left=peak(a+1.08,.44),right=peak(a-1.15,.30),rear=peak(a-PI,.66);
 const length=.329+.052*left-.092*front**4-.073*right-.027*rear;
 const y=(.052-length*v-.013*left*sin(PI*v)+.011*sin(a+.6)*v**5)*L;
 const box=ss(v,0,.51),flutter=state.walk?.0028*sin(state.phase-.9*v+.8*a)*fall:0;
 const pleats=foldIn*(.0047*sin(a*12+.72*v)+.0017*sin(a*24-2.2*v))*(.69+.31*left);
 const r1=mix(b.waist*.987+.003,b.hip+.006,box)+.010*fall+pleats+flutter;
 const r2=mix(.091*b.depth,.124*b.depth,box)+.010*fall+pleats*.71+flutter;
 const shell=Math.hypot(s*r1,c*r2);
 // Smoothly absorb the measured local leg contact without overbuilding
 // the rest of the hip. The first 10% remains continuously sewn.
 const e=state.envelope;
 const fit=e?Math.max(e(a,y),e(a-.078,y)-.0025,e(a+.078,y)-.0025,e(a,y-.011*L)-.002,e(a,y+.011*L)-.002):0;
 const r=mix(shell,Math.max(shell,fit+.0056),ss(v,.046,.177));
 const overlap=(.0018-.0003*v)*ss(u,.962,1)*(1-ss(v,.61,.99));
 return [s*(r+d+overlap),y,origin+c*(r+d+overlap)];
}
export function fitFernbank({spine,b,L,legs,clothFrames},{fit,surface}){
 const main=finish(0x533d4a,'linen'),inner=finish(0x413342,'silk'),binding=finish(0x4a4038,'hide'),
 flax=finish(0x6d5c55,'linen'),stock=finish(0x39333a,'wool');
 const tubes=[];
 for(const leg of legs){
  const thigh=fit(leg.thigh,.0021,.0024).map(([y,x,z,d,c])=>{
   const q=ss(y/L,-.235,.011);return [y,x*(1-.53*q),z*(1-.52*q),d,c];
  });
  clothFrames.push(fitTrouserLeg(stock,leg,L,thigh,fit(leg.shin,.0017,.0019)));tubes.push(leg.upper.children.at(-1));
 }
 const contact=ridingContact(tubes,spine,L*1.25),state={walk:false,phase:0,envelope:contact.at},surfaces=[];
 const outline=(u,v,d=0)=>fernbankWrap(b,L,u,v,state,d);
 const ribbon=(u,v)=>outline(.992+.007*u,.215+.781*v,.00118);
 const patterns=[
  [outline,main,103,39,'long bias canvas'],
  [(u,v)=>outline(1-u,v,-.00133),inner,102,39,'quiet lining'],
  [(u,v)=>outline(u,.975+.025*v,.0007),binding,103,6,'turned hem'],
  [ribbon,flax,12,39,'woven diagonal overlap facing'],
  [(u,v)=>outline(u,.929+.007*sin(TAU*11*u)+.008*v,.00116),flax,126,3,'subtle fold-linked weft']
 ];
 for(const [pattern,mat,cols,rows,name] of patterns){
  const mesh=surface(spine,mat,pattern,cols,rows),p=mesh.geometry.attributes.position;
  mesh.name='Fernbank / '+name;mesh.frustumCulled=false;
  anchorWeave(mesh,Float32Array.from(p.array));surfaces.push({mesh,p,pattern,cols,rows});
 }
 const waist=(u,v)=>{const [x,y,z]=outline(u,0,-.00145+.0037*v);return [x,y-.026*v*L,z];};
 surface(spine,binding,waist,100,7).name='Fernbank / closely matched wrap waist';
 clothFrames.push((phase,walk)=>{
  Object.assign(state,{phase,walk});contact.update();
  for(const {mesh,p,pattern,cols,rows} of surfaces){
   for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++)p.setXYZ(j*(cols+1)+i,...pattern(i/cols,j/rows));
   p.needsUpdate=true;mesh.geometry.computeVertexNormals();
  }
 });
}
