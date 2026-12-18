import {finish} from './garment-finish.mjs';
import {fitAnkleGusset,ringAt} from './garment-cuff.mjs';
import {sew} from './sewn-stitch.mjs';
const {sin,cos,PI,exp}=Math,TAU=2*PI;
export const TERRACE_BOOT='moon-cantor-boots-terrace';
export function terraceLast(side,u,v,d=0){
 const a=(u-.5)*TAU,c=cos(a),s=sin(a),front=Math.max(0,c),back=Math.max(0,-c);
 const width=(.042-.013*v)*(1-.144*front**2-.087*back);
 const reach=c>=0?.116*(1-v)**1.25+.032*v:.044-.013*v;
 const z=.027*(1-v)**1.27+(reach+d)*c;
 const y=-.058+.065*v+.024*v*back+.0048*front**3*(1-v);
 return[side*.0056*front*(1-v)+s*(width+d),y,z];
}
export function terraceShaft(u,v,d,L,shin){
 const a=(u-.5)*TAU,s=sin(a),c=cos(a),front=Math.max(0,c),back=Math.max(0,-c);
 const y=(-.395+.213*v+.029*front*v**7-.013*back*v**6)*L;
 const [r,q,z,x]=ringAt(shin,y);
 const flex=exp(-(((v-.18)/.162)**2)),crease=.0010*flex*sin(5.8*a+27*v)*sin(PI*v);
 const ease=.006+d+crease;
 return[x+(r+ease)*s,y,z+(q+ease)*c];
}
export function fitTerraceBoots({legs,L,clothFrames},{surface,strip,ball}){
 const shade=finish(0x26202b,'waxed'),front=finish(0x4b2c31,'waxed'),sole=finish(0x22202a,'hide'),welt=finish(0x6f4439,'hide'),bronze=finish(0x997054,'bronze'),facing=finish(0x3e292d,'hide');
 const thread=finish(0xbe8b6a,'silk');
 shade.clearcoat=.20;shade.roughness=.59;front.roughness=.48;
 const line=(fn,n=55)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
 const render=(p,m,name,fn,w,h)=>{const mesh=surface(p,m,fn,w,h);mesh.name='Terrace boot / '+name;return mesh;};
 for(const [i,l] of legs.entries()){
  const side=i?1:-1;
  const body=(u,v,d=0)=>terraceLast(side,u,v,d),shaft=(u,v,d=0)=>terraceShaft(u,v,d,L,l.shin);
  render(l.foot,shade,'sewn calfskin vamp',body,68,34);
  render(l.lower,shade,'close calf and hollowed waist',shaft,67,42);
  clothFrames.push(fitAnkleGusset(l,shade,u=>body(u,.966),u=>shaft(u,.014)));
  const edge=(u,v,d=0)=>{const a=(u-.5)*TAU,c=cos(a),[x,,z]=body(u,0,.0022+d);
   return[x,-.072+.013*v+.0053*Math.max(0,c)**4,z];};
  render(l.foot,sole,'closed tapered outsole',(u,v)=>{const [x,y,z]=edge(u,0);return[x*(.001+.999*v),y+.0017*(1-v),.036+(z-.036)*v];},64,11);
  render(l.foot,welt,'oxblood stitched rand',edge,66,13);
  sew(l.foot,thread,line(u=>edge(u,.77,.0009)),{pitch:.0045,length:.0015,width:.00039,lift:.00052});
  const saddle=(u,v,d=0)=>body(.5+.326*(u-.5)*(.76+.25*sin(PI*v)),.045+.78*v,.0015+d+.0012*sin(PI*u)*sin(PI*v));
  render(l.foot,front,'polished wing toe panel',saddle,46,38);
  for(const u of [.071,.929])sew(l.foot,thread,line(v=>saddle(u,.06+.86*v,.00075)),{pitch:.0062,length:.0019,width:.0004,lift:.00045});
  const cuff=(u,v,d=0)=>shaft(u,.912+.085*v,.0013+d+.0018*sin(PI*v));
  render(l.lower,facing,'thin rolled upper opening',cuff,64,12);
  strip(l.lower,thread,line(u=>cuff(u,.55,.0007)),.00061);
  const quarter=(u,v,d=0)=>{
   const a=.51+side*(.055+.071*v)+(.107+.021*sin(PI*v))*(u-.5);
   return shaft(a,.086+.796*v,.0024+d+.0013*sin(PI*u)*sin(PI*v));
  };
  render(l.lower,front,'curved outside gaiter facing',quarter,32,34);
  for(const s of [.16,.84])sew(l.lower,thread,line(v=>quarter(s,v,.0008)),{pitch:.0069,length:.0021,width:.00043,lift:.00052});
  for(const v of [.58,.683,.785,.875]){const [x,y,z]=quarter(.66,v,.0032);ball(l.lower,bronze,x,y,z,.0027,.0027,.00158);}
 }
}
