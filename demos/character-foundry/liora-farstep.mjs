import {finish} from './garment-finish.mjs';
import {fittedFieldShell} from './fitted-field-shell.mjs';
import {sew} from './sewn-stitch.mjs';
import {raglanCut} from './vesper-bias-raglan.mjs';

export const FARSTEP='mirror-duelist-robe-farstep';
const TAU=2*Math.PI,points=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
export function farstepSleeveCut(x,y,z,arm,wrist,L){
 return Math.min((x-.017)*16,raglanCut(x,y,z,arm,wrist,L));
}
export function fitFarstep({spine,b,L,pattern},{surface,strip,ball}){
 const pearl=finish(0xb9b6a6,'silk'),ivory=finish(0xd6cbb2,'silk'),roll=finish(0x9f9b8b,'linen');
 const hide=finish(0x533735,'hide'),backing=finish(0x392929,'hide'),thread=finish(0xb19574,'linen');
 const brass=finish(0x978064,'forged');
 const shell=fittedFieldShell(L,b,pattern,.08,{chestBridge:true});
 const top=(u,v,d=0)=>{
  const a=(u-.5)*TAU,s=Math.sin(a),c=Math.cos(a),front=Math.max(0,c),rear=Math.max(0,-c);
  const hem=.344+.017*s+.016*c,neck=.959-.080*front**3-.053*rear**2-.073*Math.max(0,-s)**2-(b.crosswind?(.036+.023*Math.abs(s)**2):0);
  const [x,y,z]=shell(u,hem+(neck-hem)*v);
  const ripple=.0012*Math.sin(8.6*a+9*v)*Math.sin(Math.PI*v)**2;
  const inward=.008*(1-v)**4;
  const gather=.0024*Math.max(0,-s)**4*Math.sin(16*v+2*a)*Math.sin(Math.PI*v)**2;
  return [x+(d+ripple+gather-inward)*s,y,z+(d+ripple+gather-inward)*c];
 };
 for(const [a,b,m] of [[0,.16,ivory],[.16,.315,pearl],[.315,.68,ivory],[.68,.84,pearl],[.84,1,ivory]])
  surface(spine,m,(u,v)=>top(a+(b-a)*u,v),30,41).name='Farstep / bias-cut sateen';
 for(const a of [.16,.315,.68,.84])
  sew(spine,roll,points(54,v=>top(a,v,.00135)),{pitch:.0070,length:.0023,width:.00059,lift:.00031});
 const seamPath=(u,v,d=0)=>{
  const c=.459+.206*v+.094*Math.sin(Math.PI*v*.92),width=.023+.078*v**1.65;
  return top(c+(2*u-1)*width,.015+.979*v,.0025+.00135*Math.sin(Math.PI*u)+d);
 };
 const yoke=(u,v)=>{
  const [x,y,z]=seamPath(u,v);
  return [x,y,z];
 };
 surface(spine,hide,yoke,28,56).name='Farstep / diagonal armscye facing';
 for(const u of [.05,.95])sew(spine,thread,points(71,v=>seamPath(u,v,.0012)),{pitch:.0065,length:.0023,width:.00055,lift:.00038});
 const tipped=(u,v)=>top(u,.968+.030*v,.00145+.00107*Math.sin(Math.PI*v));
 for(const [a,b,m] of [[0,.616,roll],[.616,.748,hide],[.748,1,roll]])surface(spine,m,(u,v)=>tipped(a+(b-a)*u,v),38,8).name='Farstep / sewn sateen neckline';
 const lip=(u,v)=>top(u,.001+.034*v,.00055+.0014*Math.sin(Math.PI*v));
 surface(spine,pearl,lip,85,8).name='Farstep / returned sateen hem';
 sew(spine,roll,points(100,u=>lip(u,.64)),{pitch:.0074,length:.0026,width:.00051,lift:.00029});
 for(const v of [.32,.423,.526]){
  const [x,y,z]=seamPath(.42,v,.0022);
  ball(spine,brass,x,y,z,.0038,.00325,.00208);
  strip(spine,backing,points(19,u=>seamPath(.36+.43*u,v+.015*Math.sin(Math.PI*u),.00170)),.00137);
 }
}
// Matte wool trousers on one continuous hip / leg skin, with seam
// positions frozen in the undeformed pattern. No separate seat shell.
export function farstepTrousers(){
 const mat=finish(0x494748,'wool'),before=mat.onBeforeCompile,key=mat.customProgramCacheKey.bind(mat);
 mat.customProgramCacheKey=()=>key()+'/farstep-knit';
 mat.onBeforeCompile=function(shader){
  before.call(this,shader);
  shader.vertexShader='attribute float shortAcross; attribute float shortRest; varying vec2 farstepRest;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfarstepRest=vec2(shortAcross,shortRest);');
  shader.fragmentShader='varying vec2 farstepRest;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   {vec2 p=farstepRest;float side=abs(p.x);
    float bias=.152+.048*clamp((-p.y-.54)*1.27,0.,1.);
    float shaping=exp(-pow((side-bias)/.045,2.))*.147;
    float seam=exp(-pow((side-bias)/.0016,2.));
    float work=.5+.5*cos((p.y+.14*p.x)*2300.);
    float lock=mix(.40,work,1.-smoothstep(.23,.85,fwidth(p.y)*360.));
    diffuseColor.rgb*=1.+shaping+.41*seam*lock; }
  `);
 };
 return mat;
}
