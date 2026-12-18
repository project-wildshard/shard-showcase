import {finish} from './garment-finish.mjs';
import {fittedFieldShell} from './fitted-field-shell.mjs';
import {sew} from './sewn-stitch.mjs';
export const IVORY_BIAS_TUNIC='moon-cantor-ivory-bias-tunic';
export const IVORY_BIAS_YOKE=0xc5bb9f;
const TAU=2*Math.PI;
export function ivoryBiasDraft(L,b,pattern){
 const fit=fittedFieldShell(L,b,pattern,.038,{chestBridge:true});
 const top=(u,v,d=0)=>{
  const t=(u-.5)*TAU,s=Math.sin(t),c=Math.cos(t),front=Math.max(0,c),rear=Math.max(0,-c);
  const low=.22+.059*front+.028*Math.sin(t-.45);
  const collar=.925-.097*front**4+.037*rear**2;
  const p=fit(u,low+(collar-low)*v),shell=.0033+.0042*Math.pow(front,3)*Math.sin(v*Math.PI)**1.45;
  const dart= -.0036*Math.sin(t)**2*Math.exp(-(((v-.25)/.18)**2));
  const dip= -.0065*L*(1-v)**3*Math.sin(t-.47);
  return [p[0]+s*(shell+dart+d),p[1]+dip,p[2]+c*(shell+dart+d)];
 };
 const split=u=>{
  const t=(u-.5)*TAU,side=Math.abs(Math.sin(t)),front=Math.max(0,Math.cos(t));
  return .886-.228*side**1.24-.113*front**2+.086*Math.sin(t-.28);
 };
 return {top,split};
}
export function fitIvoryBiasTunic({spine,L,b,pattern},{surface,strip,ball}){
 const ivory=finish(0xd9d0ba,'linen'),yoke=finish(IVORY_BIAS_YOKE,'linen'),piping=finish(0xa29889,'silk'),stitch=finish(0x707584,'silk'),button=finish(0x9198a0,'forged');
 const {top,split}=ivoryBiasDraft(L,b,pattern);
 const row=(f,n=78)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 surface(spine,ivory,(u,v)=>top(u,v*split(u)),105,45).name='Ivory Bias / lower tunic shell';
 surface(spine,yoke,(u,v)=>{const a=split(u);return top(u,a+(1-a)*v,.00042);},105,19).name='Ivory Bias / angled yoke';
 const seam=u=>top(u,split(u),.00112);
 strip(spine,piping,row(seam,110),.00123);
 sew(spine,stitch,row(u=>top(u,split(u)-.009,.00122)),{pitch:.006,length:.0029,width:.00056,lift:.0005});
 const facing=(u,v)=>top(u,.958+.041*v,.0011);
 surface(spine,piping,facing,105,7).name='Ivory Bias / set-in neck binding';
 const overlap=(u,v,d=0)=>top(.53-.108*v+(u-.5)*(.02+.024*Math.sin(Math.PI*v)),.04+.72*v,.00125+d);
 surface(spine,yoke,overlap,27,50).name='Ivory Bias / narrow off-grain placket';
 sew(spine,stitch,row(v=>overlap(.83,v,.0008),45),{pitch:.0064,length:.0027,width:.00055,lift:.0004});
 for(const v of [.28,.43,.58]){const p=overlap(.69,v,.0016);ball(spine,button,...p,.0029,.0027,.0011);}
 const hem=(u,v)=>top(u,.002+.029*v,.00121);
 surface(spine,piping,hem,105,6).name='Ivory Bias / wrapped angular hem';
}
