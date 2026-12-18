import * as T from 'three';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {finish} from './garment-finish.mjs';
export const HEARTHSMITH='ember-smith-robe-hearthsmith';
export const HEARTH_WOOL=0x635545;
const A=2*Math.PI,{sin:S,cos:C}=Math,{lerp:M,smoothstep:H}=T.MathUtils;

export function fitHearthsmith({spine,b,L,legs,pattern,clothFrames},{surface,strip,fit,follow}){
 const charcoal=finish(0x373738,'linen'),brown=finish(0x5b4232,'hide'),
  oak=finish(0x9c673e,'hide'),wick=finish(0xc2ab86,'linen'),
  brass=finish(0xb98a5f,'bronze'),trouser=finish(0x433c35,'wool');
 const draft=fittedFieldShell(L,b,pattern,.04,{chestBridge:true});
 const rim=a=>.992-.167*Math.abs(S(a))**4.7;
 const fold=(a,v,d=0)=>{
  const t=draft(.5+a/A,.042+.90*v),r=H(v,.907,1);
  const gap=.005+.017*H(Math.abs(S(a)),.39,.91)*Math.exp(-(((v-.76)/.22)**2))+
    .012*H(-C(a),.59,.97)*Math.exp(-(((v-.78)/.183)**2));
  const g=d+gap+.0015*S(7*a+13*v)*S(Math.PI*v);
  return [M(t[0],.069*S(a),r)+g*S(a),M(t[1],(.383+.019*Math.max(-C(a),0))*L,r),M(t[2],.012+.059*C(a),r)+g*C(a)];
 };
 const panel=(parent,n,mat,fn,U=43,V=28)=>{const o=surface(parent,mat,fn,U,V);o.name='Hearthsmith / '+n;};
 const line=(parent,mat,f,w=.0013)=>strip(parent,mat,Array.from({length:41},(_,i)=>f(i/40)),w);
 const shell=(u,v,d=0)=>{const a=(u-.5)*A;return fold(a,rim(a)*v,d);};
 panel(spine,'fitted charcoal canvas',charcoal,shell,84,48);
 line(spine,wick,u=>shell(u,.998,.0016),.00118);
 // A posterior leather saddle follows the back between upper armholes,
 // ending on the canvas before the raglan seam instead of crossing skin.
 const yoke=(u,v,d=0)=>{const a=M(1.88,4.403,u);return fold(a,rim(a)*(.65+.327*v+.038*S(Math.PI*u)*v),.0034+d);};
 panel(spine,'close shoulder yoke',brown,yoke,58,24);
 line(spine,wick,u=>yoke(.01+.98*u,.052,.00102),.00076);
 const apronBib=(u,v,d=0)=>{const w=.49-.125*v+.077*S(Math.PI*v),a=.073+(2*u-1)*w;return fold(a,rim(a)*(.137+.515*v+.043*(2*u-1)**2*v*v),.0035+d+.0019*S(Math.PI*u)*S(Math.PI*v));};
 panel(spine,'ochre hide bib',oak,apronBib,38,37);
 for(const u of [.03,.97])line(spine,brown,v=>apronBib(u,v,.00125),.00122);
 line(spine,wick,u=>apronBib(u,.968,.00141),.00078);
 for(const s of [-1,1]){
  const strap=(u,v)=>{const a=.073+s*(.346+.012*S(4*v)+.068*v)+(u-.5)*.097;return fold(a,rim(a)*(.654+.324*v),.0047);};
  panel(spine,'bib harness pass '+s,brown,strap,16,32);
  panel(spine,'flush rivet '+s,brass,(u,v)=>apronBib(.50+s*.394+.045*v*C(A*u),.925+.030*v*S(A*u),.004+.0011*(1-v)),24,8);
 }
 const girdle=(u,v)=>{const a=(u-.5)*A;return fold(a,.121+.068*v+.009*S(a),.0082);};
 panel(spine,'soft tied belt',brown,girdle,66,12);
 line(spine,wick,u=>girdle(u,.19),.00073);
 for(const [i,leg] of legs.entries()){
  const s=i?1:-1,th=fit(leg.thigh,.0062,.0064),sh=fit(leg.shin,.0049,.0055);
  clothFrames.push(fitTrouserLeg(trouser,leg,L,th,sh));
  const bind=follow(leg.upper,s,false,.62,th,true);
  const tail=fieldTail(L,b,leg,s,false,(u,v)=>fold((u-.5)*A,.007+v,.0053),i?.192:.267,.20);
  const skirt=(u,v,d=0)=>{
   const [x,y,z]=tail((i?.31:.15)+u*(i?.60:.75),v);
   const rise=(i?.031:.044)*(2*u-1)**2*v*v;
   return [x+s*.0032*S(Math.PI*v),y+rise*L,z+.007+.0044*S(Math.PI*u)*S(Math.PI*v)+d];
  };
  panel(bind,'stitched apron '+s,oak,skirt,44,34);
  line(bind,brown,u=>skirt(u,.947,.0013),.00131);
  if(i===0){
   const flap=(u,v,d=0)=>skirt(.29+.67*u,.34+.51*v+.021*C(Math.PI*u),.0026+d+.003*S(Math.PI*u)*S(Math.PI*v));
   panel(bind,'offset leather heat flap',brown,flap,28,25);
   line(bind,wick,u=>flap(u,.943,.001),.0008);
  }
 }
}
