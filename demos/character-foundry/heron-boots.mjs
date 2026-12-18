// Tall waxed flight boots. The shaft, foot, and stretching ankle
// overlap in motion rather than pinching together at the pivot.
import {fitAnkleGusset,ringAt} from './garment-cuff.mjs';
import {finish} from './garment-finish.mjs';
const TAU=2*Math.PI,S=Math.sin,C=Math.cos;
export function fitHeronBoots({legs,L,clothFrames},{loft,row,surface,strip,ball}){
 const wax=finish(0x263f42,'waxed'),welt=finish(0x182729,'hide'),sea=finish(0x39716d,'hide'),clasp=finish(0xbd9365,'bronze');
 const line=(fn,n=48)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
 for(const [i,l] of legs.entries()){
  const s=i?1:-1;
  loft(l.foot,welt,[row(-.071,.049,.101,.05),row(-.065,.050,.105,.05),row(-.053,.050,.104,.05)]);
  const toe=(u,v,d=0)=>{
   const a=(u-.5)*TAU,c=C(a),sn=S(a),p=Math.max(0,c);
   return [(.051-.014*v+d)*sn*(1-.06*p)+s*.008*p*p*(1-v),-.054+.089*v+.007*v*p,.050+(.103-.049*v+d)*c];
  };
  const shaft=(u,v,d=0)=>{
   const a=(u-.5)*TAU,c=C(a),sn=S(a),p=Math.max(0,c);
   const y=(-.421+.244*v+.022*v**4*p-.012*v**4*Math.abs(sn))*L;
   const [rx,rz,z,x]=ringAt(l.shin,y),e=.0065+d+.002*Math.sin(9*a-15*v)*Math.exp(-(((v-.23)/.22)**2));
   return [x+(rx+e)*sn,y,z+(rz+e)*c];
  };
  surface(l.foot,wax,toe,58,32).name='Night Heron / shaped waxed foot';
  surface(l.lower,wax,shaft,64,36).name='Night Heron / fitted tall shaft';
  clothFrames.push(fitAnkleGusset(l,wax,u=>toe(u,.954,-.0016),u=>shaft(u,.115,-.0012)));
  const apron=(u,v)=>toe(.5+(u-.5)*(.37-.15*v),.11+.47*v-.043*Math.sin(Math.PI*u),.0016);
  surface(l.foot,sea,apron,29,22);
  strip(l.foot,welt,line(u=>apron(u,.955)),.0016);
  const cuff=(u,v)=>shaft(u,.914+.079*v+.012*Math.cos(TAU*u),.0019);
  surface(l.lower,welt,cuff,60,10);
  strip(l.lower,clasp,line(u=>cuff(u,.89),63),.00091);
  for(const v0 of [.36,.62,.825]){
   const strap=(u,v)=>shaft(.50+s*(.20+.06*u)+(u-.5)*.36,v0+.050*(v-.5)+.026*Math.sin(Math.PI*u),.0033);
   surface(l.lower,welt,strap,29,11);
   strip(l.lower,sea,line(u=>strap(u,.87)),.0009);
   const [x,y,z]=strap(.83,.52);ball(l.lower,clasp,x+s*.0033,y,z,.0043,.0048,.0035);
  }
 }
}
