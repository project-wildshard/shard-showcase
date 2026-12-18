import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fitAnkleGusset,ringAt} from './garment-cuff.mjs';
import {flexVamp} from './panel-hang.mjs';

const TAU=2*Math.PI;
const curve=(f,n=51)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
export function inkpetalLast(u,v,side,relief=0){
 const t=(u-.5)*TAU,s=Math.sin(t),c=Math.cos(t),toe=Math.max(0,c),back=Math.max(0,-c);
 const k=v*v*(3-2*v),span=.0385+.0023*Math.sin(Math.PI*toe)-.0086*k+relief;
 const x=s*span*(1-.119*toe*toe)+side*.0034*toe*(1-k);
 const y=-.061+.088*v-.0104*Math.sin(Math.PI*v)*toe+.0034*back*v;
 const z=.044-.040*k+(.101-.053*k+relief)*c;
 return [x,y,z];
}
export function inkpetalBootleg(u,v,L,rings,side,relief=0){
 const t=(u-.5)*TAU,s=Math.sin(t),c=Math.cos(t);
 const y=(-.429+.162*v+(.0068*c-.0048*side*s)*v**5)*L;
 const [rx,rz,z,x]=ringAt(rings,y);
 const gather=.0016*Math.sin(6*t+side*.8-23*v)*Math.exp(-(((v-.26)/.24)**2));
 const ease=.0057+.0036*v*v+gather+relief;
 return [x+(rx+ease)*s,y,z+(rz+ease)*c];
}
export function fitInkpetalBoots({legs,L,clothFrames},{surface,strip,ball}){
 const velvet=finish(0x573740,'velvet'), leather=finish(0x472b36,'hide'), sole=finish(0x2c242a,'hide');
 const cord=finish(0x896158,'silk'),brass=finish(0x9e7e63,'bronze');
 for(const [i,l] of legs.entries()){
  const side=i?1:-1,last=(u,v,d)=>inkpetalLast(u,v,side,d),bootleg=(u,v,d)=>inkpetalBootleg(u,v,L,l.shin,side,d);
  const vamp=new T.Group();l.foot.add(vamp);
  surface(vamp,leather,last,54,32).name='Moon Courier boot / shaped toe';
  surface(l.foot,sole,(u,v)=>{const [x,y,z]=last(u,0,.0009*Math.sin(Math.PI*v));return [x,y-.0092*v,z];},54,7);
  surface(l.foot,sole,(u,v)=>{const [x,,z]=last(1-u,0);return [x*v,-.0702,.044+(z-.044)*v];},54,5);
  strip(l.foot,cord,curve(u=>last(u,.027,.0011)),.00062);
  clothFrames.push(flexVamp(vamp,l.foot));
  clothFrames.push(fitAnkleGusset(l,leather,u=>last(u,.987),u=>bootleg(u,.116)));
  surface(l.lower,velvet,(u,v)=>bootleg(u,.116+.884*v),46,36).name='Moon Courier boot / bias cloth shaft';
  const facing=(u,v,d=0)=>bootleg(u,.948+.049*v,.00112+d);
  surface(l.lower,leather,facing,46,9);
  strip(l.lower,cord,curve(u=>facing(u,.49,.00089)),.00053);
  for(const offset of [0,.115]){
   const wrap=(u,v)=>{
    const t=(u-.5)*TAU,rake=.039*Math.sin(t+side*.52);
    return bootleg(u,.398+offset+rake+.044*v,.00105+.0015*Math.sin(Math.PI*v));
   };
   surface(l.lower,leather,wrap,46,10).name='Moon Courier boot / narrow dyed wrap';
   strip(l.lower,cord,curve(u=>wrap(u,.455)),.00058);
  }
  const [x,y,z]=bootleg(.50+.114*side,.55,.0045);
  ball(l.lower,brass,x,y,z,.0023,.0029,.00165);
 }
}

// Soft calfskin gaiters drafted close to the native shin rings. The vamp
// and ankle bellows stay separate so the instep doesn't collapse in stride.
export function fitRiverPathBoots({legs,L,clothFrames},{surface,strip,ball}){
 const hide=finish(0x34483f,'hide'),facing=finish(0x263a32,'hide'),sole=finish(0x201f1a,'hide');
 const stitch=finish(0xaca180,'linen'),bronze=finish(0x9e8c5a,'bronze');
 for(const [i,l] of legs.entries()){
  const side=i?1:-1;
  const last=(u,v,d=0)=>{
   const [x,y,z]=inkpetalLast(u,v,side,d),toe=Math.max(0,Math.cos((u-.5)*TAU));
   return [x*(1-.055*toe),y-.004*Math.sin(Math.PI*v)*toe,z-.012*toe*(1-v)];
  };
  const shaft=(u,v,d=0)=>{
   const t=(u-.5)*TAU,s=Math.sin(t),c=Math.cos(t),wing=Math.max(0,side*s);
   const y=(-.426+.094*v+.018*wing**2*v**4-.009*Math.max(0,-c)*v**4)*L;
   const [rx,rz,z,x]=ringAt(l.shin,y);
   const crease=.0010*Math.sin(5*t-22*v)*Math.sin(Math.PI*v)**2;
   const ease=.0066+.0024*v+crease+d;
   return [x+(rx+ease)*s,y,z+(rz+ease)*c];
  };
  const vamp=new T.Group();l.foot.add(vamp);
  surface(vamp,hide,last,54,32).name='River Path / recurved vamp';
  surface(l.foot,sole,(u,v)=>{const [x,y,z]=last(u,0,.0012*Math.sin(Math.PI*v));return [x,y-(.008+.004*Math.max(0,-Math.cos((u-.5)*TAU)))*v,z];},52,8);
  surface(l.foot,sole,(u,v)=>{const [x,,z]=last(1-u,0);return [x*v,-.072,.042+(z-.042)*v];},52,8);
  clothFrames.push(flexVamp(vamp,l.foot),fitAnkleGusset(l,hide,u=>last(u,.987),u=>shaft(u,.139)));
  surface(l.lower,hide,(u,v)=>shaft(u,.14+.86*v),50,38).name='River Path / short side-raised shaft';
  surface(l.lower,facing,(u,v)=>shaft(u,.90+.099*v,.00145),50,7);
  strip(l.lower,stitch,curve(u=>shaft(u,.925,.00215)),.00062);
  const center=.5+.21*side;
  const tongue=(u,v)=>shaft(center+(u-.5)*.213,.234+.73*v,.00155+.00115*Math.sin(Math.PI*u));
  surface(l.lower,facing,tongue,23,28).name='River Path / side wrap overlap';
  for(const edge of [.08,.92])strip(l.lower,stitch,curve(v=>{const a=tongue(edge,v);const x=a[0]+.00125*side;return [x,a[1],a[2]];}),.00048);
  for(const v of [.58,.744,.888]){
   const [x,y,z]=shaft(center+.045*side,v,.0042);
   ball(l.lower,bronze,x,y,z,.0021,.0036,.0036);
  }
  strip(vamp,stitch,curve(u=>last(u,.091,.0015)),.00053);
 }
}
