import {finish} from './garment-finish.mjs';
import {ringAt} from './garment-cuff.mjs';
import {sew} from './sewn-stitch.mjs';
export const WAYMARK_GAITERS='thornrunner-waymark-gaiters';
const {sin,cos,PI}=Math;
export function waymarkCorsetPoint(a,v,L,d=0,shin=null){
 const y=(-.292+.078*v+.006*cos(a-.23))*L;
 // Use the same shin rings and ease as the authored Greenbriar gaiter.
 // The optional bag never replaces the host gaiter's visible construction.
 if(shin){
  const [rx,rz,z,x]=ringAt(shin,y),bump=.0023+.006*Math.pow(Math.max(0,cos(a-1.19)),6);
  return [x+(rx+.0066+bump+d)*sin(a),y,z+(rz+.0081+bump+d)*cos(a)];
 }
 const t=Math.min(1,Math.max(0,(y/L+.336)/.104)),blend=Math.min(1,Math.max(0,(y/L+.232)/.058));
 const rx=.049+.008*t+.007*blend,rz=.056+.010*t+.007*blend;
 return [(rx+.0032+d)*sin(a),y,.004-.003*t+(rz+.0032+d)*cos(a)];
}
export function fitWaymarkPocket(l,L,{surface,strip,ball}){
 const on=(a,v,d=0)=>waymarkCorsetPoint(a,v,L,d,l.shin);
 const boot=l.lower,canvas=finish(0x8b7655,'waxed'),hide=finish(0x4a392b,'hide'),binding=finish(0x68533c,'hide');
 const flax=finish(0xb4a282,'linen'),metal=finish(0x90816a,'forged'),mark=finish(0x595b45,'linen');
 const line=(fn,n=46)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
 const piece=(name,m,fn,u,v)=>{const shape=surface(boot,m,fn,u,v);shape.name='Waymark / '+name;return shape;};
 const stitch=(m,fn)=>sew(boot,m,line(fn),{pitch:.0052,length:.0027,width:.00064,lift:.00075});
 const belt=(u,v,d=0)=>on(u*2*PI,.753+.246*v,.0065+d+.001* sin(PI*v));
 piece('leather boot belt',hide,belt,75,12);
 for(const v of [.15,.87])stitch(flax,u=>belt(u,v,.00085));
 const pocket=(u,v,e=0)=>{
  const q=2*u-1,a=1.19+.62*q*(.86+.14*sin(PI*v)),v2=.10+.81*v+.038*q*q*(1-v);
  const swell=(.004+.025*Math.pow(Math.max(0,1-q**4),.9)*sin(PI*(.095+.80*v)))*(1+.081*cos(6*PI*v+q));
  return on(a,v2,.005+swell+e);
 };
 piece('rounded waxed canvas pocket',canvas,pocket,48,34);
 for(const side of [0,1]){
  const closure=(u,v)=>{
   const front=pocket(side,v),back=on(1.19+(side===0?-.62:.62)*(.86+.14*sin(PI*v)),.10+.81*v+.038*(1-v),.007);
   return front.map((x,i)=>x+(back[i]-x)*u);
  };
  piece('saddle-stitched welt',binding,closure,12,36);
  stitch(flax,v=>pocket(.026+side*.948,.06+.88*v,.0012));
 }
 const base=(u,v)=>{
  const p=pocket(u,.025),b=on(1.19+.62*(2*u-1)*(.86+.14*sin(PI*.025)),.106+.038*(2*u-1)**2,.006);
  return p.map((x,i)=>x+(b[i]-x)*v);
 };
 piece('creased leather bottom gusset',hide,base,48,12);
 const flap=(u,v,e=0)=>pocket(.011+.978*u,.961-.324*v-.031*sin(PI*u)*v,.0024+e+.0027*sin(PI*v));
 piece('shaped weather flap',hide,flap,46,25);
 for(const u of [.06,.94])stitch(flax,v=>flap(u,.18+.79*v,.0011));
 stitch(flax,u=>flap(.03+.94*u,.92,.0012));
 const catchFace=(u,v)=>pocket(.435+.13*u,.519+.269*v,.0039+.0013*sin(PI*u));
 piece('metal catch backing',binding,catchFace,11,15);
 const rivet=catchFace(.50,.48);ball(boot,metal,rivet[0]+.0022,rivet[1],rivet[2]+.0011,.0034,.0034,.0025);
 const mapMark=(u,v)=>pocket(.20+.22*u,.236+.174*v,.0014+.00049*sin(PI*u));
 piece('woven waymark index patch',mark,mapMark,14,17);
 for(const sign of [-1,1])stitch(flax,t=>mapMark(.5+sign*.27*t,.26+.54*t));
 // Real keeper loops wrap into the boot belt and retain the bag even
 // when the knee and shin rotate separately.
 for(const u of [.20,.80]){
  const anchor=(x,v)=>pocket(u+.105*(x-.5),.795+.231*v,.0038+.001*sin(PI*v));
  piece('folded retention loop',binding,anchor,11,17);
  stitch(flax,v=>anchor(.24,.16+.71*v));
 }
}
