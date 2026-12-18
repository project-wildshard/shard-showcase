import {finish,anchorWeave} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {ringAt} from './garment-cuff.mjs';
import {sew} from './sewn-stitch.mjs';
import {terraceEmbroidery} from './terrace-embroidery.mjs';
export const GARNET_TERRACE='moon-cantor-robe-garnet-terrace';
export const TERRACE_SILK=0x71392f;
const {sin,cos,PI}=Math,TAU=2*PI;
export function fitGarnetTerrace({spine,b,L,arms,legs,pattern,clothFrames},{surface,strip,ball,fit,follow}){
 const red=finish(TERRACE_SILK,'silk'),lapel=finish(0xad583f,'linen'),ivory=finish(0xd6c19b,'linen'),trim=finish(0xda9f61,'silk'),coal=finish(0x2c292d,'wool'),gilt=finish(0xb78554,'bronze');
 const woven=finish(0xffffff,'silk');woven.map=terraceEmbroidery();woven.userData.surfaceUV=true;woven.roughness=.62;
 const shell=fittedFieldShell(L,b,pattern,.053,{chestBridge:true});
 const panel=(p,m,name,fn,w=56,h=32)=>{const o=surface(p,m,fn,w,h);o.name='Garnet Terrace / '+name;return o;};
 const line=(fn,n=40)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
 const seam=(p,m,fn)=>sew(p,m,line(fn),{pitch:.0062,length:.0025,width:.00054,lift:.0011});
 const fitTop=(u,v,e=0)=>{
  const a=(u-.5)*TAU,s=sin(a),c=cos(a),scoop=Math.max(0,c);
  const [x,y,z]=shell(u,.115+.885*v-(.106*scoop**4+.074*Math.abs(s)**5)*v**6);
  const breath=.0036+e-.0065*Math.abs(s)**7*v**7+.00087*cos(7*a+v*4)*sin(PI*v)**2;
  return[x+s*breath,y,z+c*breath];
 };
 panel(spine,red,'curved silk bodice with set-in sleeves',fitTop,86,51);
 const collar=(u,v)=>fitTop(u,.955+.038*v,.0014+.0013*sin(PI*v));
 panel(spine,lapel,'turned bound neckline',collar,86,12);
 seam(spine,trim,u=>fitTop(u,.978,.0031));
 const crossover=(u,v,e=0)=>{
  const t=.647-.245*v+.020*sin(PI*v),w=.034+.004*v+.009*sin(PI*v)**2;
  return fitTop(t+(2*u-1)*w,.175+.791*v,e+.0023+.00135*sin(PI*u)*sin(PI*v));
 };
 panel(spine,ivory,'turned ivory crossover',crossover,29,49);
 for(const x of [.08,.92])seam(spine,trim,v=>crossover(x,v,.0010));
 const lowerEdge=(u,v,e=0)=>fitTop(u,.052+.108*v+.015*sin((u-.5)*TAU),e+.0041+.0011*sin(PI*v));
 panel(spine,coal,'bias-cut soft sash',lowerEdge,85,20);
 for(const y of [.19,.83])seam(spine,trim,u=>lowerEdge(u,y,.0011));
 for(let i=0;i<3;i++){
  const [x,y,z]=lowerEdge(.563+i*.022,.52,.0033);
  ball(spine,gilt,x,y,z,.0040,.0031,.0019);
 }
 for(const arm of arms){
  const cuff=(u,v,e=0)=>{const a=(u-.5)*TAU,y=(-.216+.067*v+.005*cos(a)*v**2)*L,[r,q,z,x]=ringAt(arm.forearm,y);
   const d=.0026+e+.0022*sin(PI*v);return[x+(r+d)*sin(a),y,z+(q+d)*cos(a)];};
  panel(arm.fore,ivory,'turned pale cuff',cuff,44,20);
  seam(arm.fore,trim,u=>cuff(u,.28,.0010));
 }
 const seat=(u,v)=>{
  const a=(u-.5)*TAU,s=sin(a),c=cos(a),front=Math.max(0,c),back=Math.max(0,-c);
  const [x,y,z]=fitTop(u,.095,.0015),w=v*v*(3-2*v);
  // Two convex half panels meet at the fly. Lift the exposed front edge
  // at the thighs instead of hanging a flat shelf across both legs.
  const fall=(.066+.016*front**8+.029*Math.abs(s)**2+.011*back**3)*L;
  const rx=b.hip-.009,rz=(.080+.018*Math.abs(s)**.9+.012*back)*b.depth;
  const hip=1/Math.hypot(s/rx,c/rz),us=(.003*front**5+.0012*back)*(v*(1-v));
  return[(hip*s*(1-w)+x*w),y*v-fall*(1-v),(.011+hip*c)*(1-w)+z*w+us*c];
 };
 panel(spine,coal,'continuous trouser seat',seat,84,32).castShadow=false;
 seam(spine,coal,v=>{const a=seat(.5,.075+.86*v);return[a[0],a[1],a[2]+.0008];});
 for(const l of legs){
  clothFrames.push(fitTrouserLeg(coal,l,L,fit(l.thigh,.007,.008),fit(l.shin,.005,.006)));
  // One narrow split leaf at the thigh and a second drape on the opposite
  // rear hip. Independent hang follows the same joint as the cloth below.
  const side=Math.sign(l.upper.position.x),rear=side>0;
  const leaf=fieldTail(L,b,l,side,rear,lowerEdge,rear?.300:.315,rear?.411:.387);
  const hanger=follow(l.upper,side,rear,.68,null,true);
  const form=(u,v,e=0)=>{const [x,y,z]=leaf(.10+.80*u,v);return[x+side*.006*v,y+.018*sin(PI*u)*v*v,z+(rear?-1:1)*(.014*v+e)];};
  const outer=panel(hanger,woven,'split wrap laid on hip',form,42,32);
  const inner=panel(hanger,lapel,'turned brick-red lining',(u,v)=>form(u,v,-.0022),42,32);
  const edge=panel(hanger,lapel,'rust bound hem',(u,v)=>form(u,.937+.063*v,.0013),42,8);
  for(const m of [outer,inner,edge])anchorWeave(m,Float32Array.from(m.geometry.attributes.position.array));
  seam(hanger,trim,u=>form(u,.953,.0020));
  for(const x of [.037,.963])strip(hanger,lapel,line(v=>form(x,v,.0012)),.00105);
 }
}
