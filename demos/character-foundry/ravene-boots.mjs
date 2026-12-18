import {fitAnkleGusset,ringAt} from './garment-cuff.mjs';
import {finish} from './garment-finish.mjs';
import {flexVamp} from './panel-hang.mjs';
import * as T from 'three';

const TAU=2*Math.PI;
const curve=(f,n=48)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
export function raveneLast(u,v,side,relief=0,evening=false){
 const t=TAU*(u-.5),s=Math.sin(t),c=Math.cos(t),f=Math.max(0,c),r=Math.max(0,-c);
 const taper=v*v*(3-2*v),toe=f*f,ball=.5+.5*Math.sin(Math.PI*f);
 const x=(.039+.0025*ball-.007*taper+relief-(evening?.0023*(1-.4*f):0))*s*(1-.13*toe)+side*.0043*toe*(1-taper);
 const y=-.061+.087*v+.0065*r*v-.012*toe*Math.sin(Math.PI*v);
 const z=.046-.043*taper+(.099-.057*taper+relief)*c;
 return [x,y,z];
}
export function raveneShaft(u,v,L,rings,side,relief=0,evening=false){
 const t=TAU*(u-.5),s=Math.sin(t),c=Math.cos(t);
 const y=(-.427+(evening?.197:.220)*v+.012*c*v**6-.006*side*s*v**5+(evening?.007*side*s*v**3:0))*L;
 const [rx,rz,z,x]=ringAt(rings,y);
 const folds=.0019*Math.sin(5*t-18*v+side*.45)*Math.exp(-(((v-.28)/.20)**2))*(.47+.53*Math.max(0,c));
 const ease=(evening?.0051:.0068)+.0023*v*v+folds+relief;
 return [x+(rx+ease)*s,y,z+(rz+ease)*c];
}
export function fitRaveneBoots({legs,L,clothFrames,evening=false},{surface,strip,ball}){
 const gloveLeather=finish(evening?0x31222c:0x39292f,'hide'),vegetan=finish(0x2b242b,'waxed'),welt=finish(0x231e23,'hide');
 const edge=finish(0x9c7a65,'bronze');
 for(const [i,l] of legs.entries()){
  const side=i?1:-1;
  const last=(u,v,d)=>raveneLast(u,v,side,d,evening),shaft=(u,v,d)=>raveneShaft(u,v,L,l.shin,side,d,evening);
  // Straight-last baseline separated into welt, instep vamp and adjustable
  // shaft, with a flexible gusset supporting the ankle at lift-off.
  const vamp=new T.Group();l.foot.add(vamp);
  surface(vamp,gloveLeather,last,60,32).name='Black Tides boot / articulated last';
  surface(l.foot,welt,(u,v)=>{
   const [x,y,z]=last(u,0,.0011*Math.sin(Math.PI*v));
   return [x,y-.0088*v,z];
  },60,7).name='Black Tides boot / continuous welt';
  surface(l.foot,welt,(u,v)=>{
   const [x,,z]=last(1-u,0);
   return [x*v,-.0698,.046+(z-.046)*v];
  },60,5);
  strip(l.foot,vegetan,curve(u=>last(u,.041,.0013),61),.00105);
  const toe=(u,v)=>last(.5+(u-.5)*(.57-.29*v),.066+.30*v,.00112);
  surface(vamp,vegetan,toe,32,14).name='Black Tides boot / separate toe facing';
  strip(vamp,welt,curve(u=>toe(u,.935),35),.00081);
  clothFrames.push(flexVamp(vamp,l.foot));
  clothFrames.push(fitAnkleGusset(l,gloveLeather,u=>last(u,.985),u=>shaft(u,.12)));
  // End the shaft on the gusset's sewn ring instead of stacking the
  // two leather faces through the flexing ankle.
  surface(l.lower,gloveLeather,(u,v)=>shaft(u,.119+.881*v),46,37).name='Black Tides boot / fitted bootleg';
  const saddle=(u,v)=>shaft(u,(evening?.616:.428)+(evening?.048:.071)*v+.023*Math.sin(TAU*u)*side,.00154);
  surface(l.lower,vegetan,saddle,50,9).name='Black Tides boot / slim instep strap';
  strip(l.lower,welt,curve(u=>saddle(u,.85),53),.00085);
  surface(l.lower,vegetan,(u,v)=>shaft(u,.959+.038*v,.0011),56,8);
  strip(l.lower,welt,curve(u=>shaft(u,.992,.0017),57),.00095);
  const seam=(v,d)=>shaft(.5+side*(.144+.032*Math.sin(Math.PI*v)),.17+.783*v,d);
  strip(l.lower,vegetan,curve(v=>seam(v,.0012),35),.00105);
  const [x,y,z]=saddle(.5+side*.121,.58);
  ball(l.lower,edge,x+side*.0017,y,z+.0022,.0030,.0043,.0022);
 }
}
