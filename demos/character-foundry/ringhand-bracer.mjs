import {finish} from './garment-finish.mjs';
import {ringAt} from './garment-cuff.mjs';
import {sew} from './sewn-stitch.mjs';
const {sin,cos,PI}=Math,TAU=2*PI;
export const RINGHAND_BRACERS='mirror-duelist-gloves-ringhand';
const line=(fn,n=48)=>Array.from({length:n},(_,j)=>fn(j/(n-1)));
export function ringhandBracePoint(rows,s,L,u,v,d=0){
 const a=TAU*(u-.5),c=cos(a),q=sin(a),out=Math.max(0,q*s);
 const y=(-.210+(.093+.025*out**3-.011*Math.max(0,c)**3)*v+.0047*c*(1-v)**3)*L;
 const [rx,rz,z,x]=ringAt(rows,y),p=.0032+.0021*sin(PI*v)**1.45+.00085*cos(s*a*3-4*v)*sin(PI*v)+d;
 return [x+(rx+p)*q,y,z+(rz+p)*c];
}
export function fitRinghandBracers({arms,L},{surface,strip,ball}){
 const glove=finish(0x261e24,'hide'),linen=finish(0x523e39,'linen'),thread=finish(0xaa8065,'silk'),
 inset=finish(0x48352f,'waxed'),alloy=finish(0xa78660,'bronze');
 for(const arm of arms){
  const {s,fore,forearm}=arm;
  const at=(u,v,d)=>ringhandBracePoint(forearm,s,L,u,v,d);
  const add=(m,name,fn,w=53,h=28)=>{const o=surface(fore,m,fn,w,h);o.name='Ringhand bracer / '+name;return o;};
  const stitch=(m,fn,n=47)=>sew(fore,m,line(fn,n),{pitch:.0062,length:.0026,width:.00050,lift:.00056});
  add(glove,'rounded tapered leather shank',at,62,35);
  for(const [name,m,v0,span] of [['wrist turn',linen,.0,.12],['upper hem',glove,.889,.110]]){
   const fold=(u,v,d=0)=>at(u,v0+span*v,.00098+d+.00153*sin(PI*v));
   add(m,name,fold,61,12);stitch(thread,u=>fold(u,.44,.00074));
  }
  const outer=(u,v,d=0)=>{
   const drift=.5+s*(.195+.046*v-.019*sin(PI*v));
   const w=.117+.017*sin(PI*v)-.038*v*v;
   return at(drift+(u-.5)*w,.139+.720*v,.00186+d+.00128*sin(PI*u)*sin(PI*v));
  };
  add(inset,'curved reinforced outside panel',outer,31,32);
  for(const w of [.08,.92])stitch(thread,v=>outer(w,v,.00064));
  const overlap=(u,v,d=0)=>{
   const arc=.5+s*(.171+.045*u),len=.21+.404*v+.071*u;
   return at(arc+(.20+s*.064)*(u-.5),len,.0035+d+.0014*sin(PI*v)*sin(PI*u));
  };
  add(linen,'diagonal overlapping keeper',overlap,37,19);
  const buckle=t=>{
   const a=TAU*t,p=Math.sign(cos(a))*Math.abs(cos(a))**.50,q=Math.sign(sin(a))*Math.abs(sin(a))**.50;
   return overlap(.54+.20*p,.54+.159*q,.0023);
  };
  strip(fore,alloy,line(buckle,38),.00138);
  strip(fore,glove,line(u=>overlap(.41+.30*u,.52,.0023),19),.0012);
  const [x,y,z]=outer(.58,.82,.0031);ball(fore,alloy,x,y,z,.0022,.0021,.0014);
 }
}
