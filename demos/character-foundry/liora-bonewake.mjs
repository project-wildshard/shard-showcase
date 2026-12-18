import * as T from 'three';
import {finish,anchorWeave} from './garment-finish.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {ridingContact} from './liora-ashvale.mjs';
export const BONEWAKE='ivory-arbiter-pants-bonewake';
const {PI,sin,cos}=Math,TAU=PI*2,ss=T.MathUtils.smoothstep;
const mix=T.MathUtils.lerp,origin=.016;
export function bonewakeShell(b,L,a,v,state={},d=0){
 const s=sin(a),c=cos(a),front=Math.max(0,c),back=Math.max(0,-c);
 const trim=.299+.040*back+.025*Math.abs(s)-.061*front**3;
 const y=(.053-trim*v+.007*sin(3*a)*v**4)*L;
 const root=ss(v,0,.522),spring=ss(v,.24,.94);
 const rx=mix(b.waist*.987+.003,b.hip+.008,root)+.018*spring;
 const rz=mix(.092*b.depth,.125*b.depth,root)+.012*spring;
 const soft=(.0034*sin(9*a+1.9*v)+.0019*sin(17*a-3.55*v))*spring;
 const radial=Math.hypot(s*rx,c*rz)+soft;
 const f=state.envelope,near=f?Math.max(f(a,y),f(a-.063,y)-.0024,f(a+.063,y)-.0024,f(a,y-.012*L)-.0020):0;
 const contact=mix(radial,Math.max(radial,near+.0058),ss(v,.044,.186));
 return [s*(contact+d),y,origin+c*(contact+d)];
}
export function bonewakeLame(b,L,side,k,u,v,state={},out=0){
 const upper=.091+k*.177,lo=.197+k*.032,span=.343-.053*k;
 const hinge=(state.walk?.017*sin(state.phase*1.02+side*.83-k*.49):0)*v;
 const edge=(u-.5)*2,a=side*(.753+.180*k+.209*v+edge*(span-.060*v))+hinge;
 const drop=upper+lo*v+.021*(1-edge*edge)*v**5;
 const relief=.0046+.00175*(1-edge*edge)+.0025*ss(v,.66,.97)+out;
 return bonewakeShell(b,L,a,drop,state,relief);
}
export function fitBonewake({spine,b,L,legs,clothFrames},{surface,fit}){
 const canvas=finish(0x837365,'linen'),lining=finish(0x4c453a,'wool'),band=finish(0x51453b,'hide');
 const bone=finish(0xc4bda0,'bone'),steel=finish(0x56534f,'forged'),brown=finish(0x8e704e,'bronze');
 const under=finish(0x433e3c,'wool'),tubes=[];
 for(const l of legs){
  const thigh=fit(l.thigh,.0024,.0026).map(([y,x,z,d,c])=>{
   const t=ss(y/L,-.235,.021);return [y,x*(1-.51*t),z*(1-.50*t),d,c];
  });
  clothFrames.push(fitTrouserLeg(under,l,L,thigh,fit(l.shin,.0015,.0016)));tubes.push(l.upper.children.at(-1));
 }
 const live=ridingContact(tubes,spine,L*1.24),state={phase:0,walk:false,envelope:live.at},pieces=[];
 const add=(fn,mat,cols,rows,name)=>{
  const mesh=surface(spine,mat,fn,cols,rows),p=mesh.geometry.attributes.position;
  mesh.name='Bonewake / '+name;mesh.frustumCulled=false;
  anchorWeave(mesh,Float32Array.from(p.array));pieces.push({mesh,p,fn,cols,rows});
 };
 const skirt=(u,v,d=0)=>{
  const slit=.027+.23*ss(v,.37,.98),a=.142+slit+(TAU-2*slit)*u;
  return bonewakeShell(b,L,a,v,state,d);
 };
 add(skirt,canvas,102,38,'unbleached twill split skirt');
 add((u,v)=>skirt(1-u,v,-.0012),lining,102,38,'backing inside front vent');
 add((u,v)=>skirt(u,.984+.016*v,.0007),band,102,5,'turned lower binding');
 add((u,v)=>bonewakeShell(b,L,TAU*u,.004+.102*v,state,.00116),band,94,9,'low leather carrier');
 // Thin crossed leads make the belt-to-lame attachment visible from
 // front and stay bound to the same soft cloth as it moves.
 for(const side of [-1,1]){
  const lead=(u,v,d=0)=>bonewakeShell(b,L,side*(.48+.233*v+(u-.5)*.069),.024+.150*v,state,.0023+d);
  add(lead,band,9,19,'woven descending leather lead');
  add((u,v)=>lead(.14+.71*u,.045+.066*v,.0012),brown,11,7,'flattened carrier buckle');
 }
 for(const side of [-1,1])for(let k=0;k<3;k++){
  const plate=(u,v,d=0)=>bonewakeLame(b,L,side,k,u,v,state,d);
  add(plate,bone,27,21,'curved articulated bone lame');
  add((u,v)=>plate(1-u,v,-.0019),steel,27,21,'rolled forged back');
  add((u,v)=>plate(u,.932+.067*v,.0007),steel,27,5,'forged beveled heel');
  for(const sideU of [0,1]){
   add((u,v)=>plate(sideU?1-u*.052:u*.052,v,.00114),steel,5,27,'forged side bevel');
  }
  for(const p of [.21,.79])add((u,v)=>{
   const a=(u-.5)*TAU,c=mix(.005,.013,v);
   return plate(p+sin(a)*c,.171+cos(a)*c*1.46,.0021*(1-v*v)+.00068);
  },brown,13,6,'small pierced belt eyelet');
 }
 clothFrames.push((phase,walk)=>{
  Object.assign(state,{phase,walk});live.update();
  for(const {mesh,p,fn,cols,rows} of pieces){
   for(let y=0;y<=rows;y++)for(let x=0;x<=cols;x++)p.setXYZ(y*(cols+1)+x,...fn(x/cols,y/rows));
   p.needsUpdate=true;mesh.geometry.computeVertexNormals();
  }
 });
}
