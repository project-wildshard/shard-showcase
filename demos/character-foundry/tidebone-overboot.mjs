import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fitAnkleGusset,ringAt} from './garment-cuff.mjs';
import {flexVamp} from './panel-hang.mjs';
import {sew} from './sewn-stitch.mjs';
export const TIDEBONE_BOOT='moon-cantor-tidebone-overboots';
const TAU=2*Math.PI,ss=T.MathUtils.smoothstep;
const line=(f,n=58)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
export function tideboneLast(u,v,side,d=0){
 const a=(u-.5)*TAU,c=Math.cos(a),s=Math.sin(a),toe=Math.max(0,c),back=Math.max(0,-c);
 const blend=ss(v,.01,.99),instep=Math.sin(Math.PI*v);
 const width=.040+.0018*Math.sin(Math.PI*toe)-.0084*blend-.0042*back*(1-blend)+d;
 const x=s*width*(1-.18*toe**2)+side*.0032*toe*(1-blend);
 const y=-.0615+.084*v-.0154*toe*instep-.0108*toe*toe*blend*(1-blend)+.0034*back*v+.0094*toe**4*(1-v);
 const z=.045-.040*blend+(.101-.055*blend+d)*c+.0053*toe**3*(1-v);
 return[x,y,z];
}
export function tideboneShaft(rows,side,L,u,v,d=0){
 const a=(u-.5)*TAU,c=Math.cos(a),s=Math.sin(a),outer=side*s;
 const top=-.181+.022*outer+.019*outer**3-.009*Math.max(0,-c);
 const y=(-.412+(.412+top)*v+.009*c*v*(1-v))*L;
 const [rx,rz,z,x]=ringAt(rows,y),f=.00137*Math.cos(a*4-14*v+.4*side)*Math.sin(Math.PI*v)**2;
 const ease=.00635+.0021*v**2+f+d;
 return [x+(rx+ease)*s,y,z+(rz+ease)*c];
}
export function fitTidebone({legs,L,clothFrames},{surface,strip}){
 const timber=finish(0x1c242a,'hide'),wax=finish(0x34505a,'waxed'),pearl=finish(0xafa99a,'linen'),
 sideWarm=finish(0x795d52,'hide'),thread=finish(0xb7afa2,'linen'),cuff=finish(0x526468,'wool');
 for(const [i,l] of legs.entries()){
  const side=i?1:-1,last=(u,v,d=0)=>tideboneLast(u,v,side,d),shaft=(u,v,d=0)=>tideboneShaft(l.shin,side,L,u,v,d);
  const vamp=new T.Group();l.foot.add(vamp);
  const tread=(u,v)=>{const [x,y,z]=last(u,0,.00105*Math.sin(Math.PI*v));return[x,y-(.0062+.0023*(1-ss(z,.071,.117)))*v,z];};
  surface(vamp,wax,last,74,34).name='Tidebone / closed sculpted heel and toe shell';
  surface(l.foot,timber,tread,74,7).name='Tidebone / rocker welt';
  surface(l.foot,timber,(u,v)=>{
   const [x,y,z]=tread(1-u,1);
   return [x*v,-.070+(y+.070)*v,.044+(z-.044)*v];
  },74,9).name='Tidebone / sealed outsole';
  const heel=(u,v,d=0)=>last(.820+.36*u,.035+.59*v,.0012+d);
  surface(vamp,sideWarm,heel,34,24).name='Tidebone / warm russet heel counter';
  const tip=(u,v,d=0)=>last(.5+(u-.5)*(.355-.095*v),.031+.28*v+.038*Math.sin(Math.PI*u)*v,.00115+d);
  surface(vamp,pearl,tip,37,18).name='Tidebone / shaped bone toe facing';
  strip(vamp,wax,line(u=>tip(u,.990,.00064)),.0008);
  clothFrames.push(flexVamp(vamp,l.foot));
  clothFrames.push(fitAnkleGusset(l,wax,u=>last(u,.978),u=>shaft(u,.072)));
  surface(l.lower,wax,(u,v)=>shaft(u,.070+.929*v),72,44).name='Tidebone / sloped midcalf shaft';
  const outer=(u,v,d=0)=>{
   const t=.5+side*(.166+.060*v-.026*Math.sin(Math.PI*v))+(u-.5)*(.134+.055*Math.sin(Math.PI*v)-.049*v*v);
   return shaft(t,.135+.78*v,.00155+.0013*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+d);
  };
  surface(l.lower,pearl,outer,42,45).name='Tidebone / overlapping bone side facing';
  const flange=(u,v,d=0)=>outer(.825+.175*u,.061+.882*v,.0014+d);
  surface(l.lower,sideWarm,flange,16,38).name='Tidebone / burnished side return';
  sew(l.lower,thread,line(v=>outer(.075,v,.00085),53),{pitch:.0058,length:.0025,width:.00052,lift:.00042});
  const turn=(u,v)=>shaft(u,.938+.060*v,.00123+.00085*Math.sin(Math.PI*v));
  surface(l.lower,cuff,turn,72,12).name='Tidebone / soft turned shaft edge';
  sew(l.lower,pearl,line(u=>turn(u,.76),73),{pitch:.0051,length:.0024,width:.00058,lift:.00042});
 }
}
