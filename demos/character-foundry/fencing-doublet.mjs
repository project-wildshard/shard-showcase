import {fittedFieldShell} from './fitted-field-shell.mjs';
import {finish} from './garment-finish.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {ringAt} from './garment-cuff.mjs';
import {sew} from './sewn-stitch.mjs';
export const FENCING_DOUBLET='mirror-duelist-robe-sablepoint';
const TAU=2*Math.PI;
const line=(n,f)=>Array.from({length:n},(_,j)=>f(j/(n-1)));
export function fitFencingDoublet({spine,b,L,arms,legs,pattern,clothFrames},{surface,strip,ball,fit}){
 const ivory=finish(0xb9b1a0,'wool'),slate=finish(0x3f515f,'linen'),leather=finish(0x28333c,'hide'),trim=finish(0x8e8374,'linen'),steel=finish(0x8f9ba5,'forged');
 const raw=fittedFieldShell(L,b,pattern,.213,{chestBridge:true});
 const shell=(u,v,d=0)=>{
  const t=(u-.5)*TAU,c=Math.cos(t),s=Math.sin(t);
  const bias=.102+.071*s+.024*Math.max(0,-c);
  const a=bias+(1-bias)*v;
  const [x,y,z]=raw(u,a),liner=.012*Math.max(0,-c)**1.35*(.31+.69*v**1.65)+.021*Math.max(0,-c)**4*Math.exp(-(((v-.64)/.14)**2)),dart=liner+.0028*Math.sin(4*t+1.2*v)*Math.sin(Math.PI*v)**2;
  return [x+(d+dart)*s,y,z+(d+dart)*c];
 };
 for(const [u0,u1,color] of [[0,.11,slate],[.11,.255,ivory],[.255,.327,slate],[.327,.68,ivory],[.68,.757,slate],[.757,.9,ivory],[.9,1,slate]])surface(spine,color,(u,v)=>shell(u0+(u1-u0)*u,v),23,44);
 for(const u of [.11,.255,.327,.68,.757,.90])sew(spine,trim,line(65,v=>shell(u,v,.0013)),{pitch:.009,length:.003,width:.0007,lift:.0007});
 const hem=(u,v)=>shell(u,.003+.068*v,.0018+.0017*Math.sin(Math.PI*v));
 surface(spine,slate,hem,82,11).name='Sablepoint / bias cut keeper hem';
 strip(spine,trim,line(93,u=>hem(u,.82)),.0013);
 const neck=(u,v)=>{
  const a=(u-.5)*TAU,c=Math.cos(a),s=Math.sin(a),r=b.feminine?.056:.066;
  const f=Math.max(0,c),[x,y,z]=shell(u,.982,.002);
  return [x*(1-v)+s*(r+.008)*v,y*(1-v)+(.394-.034*f)*L*v,z*(1-v)+(.016+(r+.010)*c)*v];
 };
 surface(spine,slate,neck,74,22).name='Sablepoint / shaped standing collar';
 strip(spine,trim,line(82,u=>neck(u,.94)),.00162);
 const facing=(u,v)=>shell(.489+.082*v+(u-.5)*(.049+.023*v),.048+.924*v,.0036+.0021*Math.sin(Math.PI*u));
 surface(spine,slate,facing,28,53).name='Sablepoint / parallel closure facing';
 for(const u of [.06,.93])strip(spine,trim,line(66,v=>facing(u,v)),.00135);
 for(const v of [.40,.50,.60,.70,.80]){
  strip(spine,leather,line(18,u=>facing(.12+.76*u,v+.028*Math.sin(Math.PI*u))),.0016);
  const [x,y,z]=facing(.82,v);ball(spine,steel,x,y,z+.002,.0031,.0031,.0022);
 }
 // Line reinforcement sewn directly into the shared shell. No separate
 // broad panel can lift away from its neighbouring fitted cloth.
 for(const u of [.062,.938])sew(spine,trim,line(55,v=>shell(u,.51+.46*v,.00143)),{pitch:.0078,length:.0022,width:.00057,lift:.0005});
 const trousers=finish(0x303b49,'wool');
 for(const leg of legs)clothFrames.push(fitTrouserLeg(trousers,leg,L,fit(leg.thigh,.007,.009),fit(leg.shin,.007,.009)));
 // One sleeve is open down the outside of the free arm. Curved
 // binding turns into the slate stretch underlining at both ends.
 for(const arm of arms){
  const gap=arm.s<0;
  const band=(u,v)=>{
   const w=Math.sin(Math.PI*v)**1.18,opening=gap?.82*w:0,angle=(u-.5)*(TAU-2*opening)+Math.PI*.5;
   const y=(-.057-.139*v+.016*Math.cos(angle)*(.35+Math.sin(Math.PI*v)))*L,[rx,rz,cz,cx]=ringAt(arm.bicep,y);
   const loft=-.00055+.00090*Math.sin(Math.PI*v)**2;
   return [(cx??0)+(rx+loft)*Math.sin(angle),y,(cz??0)+(rz+loft)*Math.cos(angle)];
  };
  if(gap){
   const opening=(u,v)=>{
    const q=.38*Math.sin(Math.PI*v)**.87;
    return band(u<.5?u*q:1-(1-u)*q,v);
   };
   for(const [a,b] of [[0,.070],[.928,1]])surface(arm.arm,slate,(u,v)=>opening(a+(b-a)*u,v),8,34).name='Sablepoint / sleeve slit underlay';
   for(const u of [.042,.958])sew(arm.arm,trim,line(43,v=>opening(u,.11+.78*v)),{pitch:.007,length:.0025,width:.00048,lift:.0001});
  }
  const cuff=(u,v)=>{
   const a=(u-.5)*TAU,y=(-.176+.021*v+.003*Math.cos(a))*L;
   const [rx,rz,z,x]=ringAt(arm.forearm,y),ease=.0009+.00078*Math.sin(Math.PI*v);
   return [x+(rx+ease)*Math.sin(a),y,z+(rz+ease)*Math.cos(a)];
  };
  surface(arm.fore,slate,cuff,56,12).name='Sablepoint / cuff garter';
  strip(arm.fore,trim,line(57,u=>cuff(u,.66)),.00109);
 }
}
