import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fitAnkleGusset,ringAt} from './garment-cuff.mjs';
import {flexVamp} from './panel-hang.mjs';
export const SILK_ANKLE='frost-shepherd-lilac-step';
const P=Math.PI,R=2*P,S=Math.sin,C=Math.cos,mix=(a,b,t)=>a+(b-a)*t;
const curve=(fn,n=65)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
export function silkAnkleLast(u,v,side,d=0){
 const a=(u-.5)*R,s=S(a),c=C(a),f=Math.max(0,c),r=Math.max(0,-c);
 const lift=T.MathUtils.smoothstep(v,0,1);
 const w=.0367+.0031*Math.exp(-(((f-.68)/.28)**2))-.0092*lift+d;
 return [s*w*(1-.27*f**2)+side*.0042*f**3*(1-lift),-.061+.086*v+.0095*f**5*(1-v)**4+.0039*r**2*(1-lift),
  .042-.039*lift+(.103-.058*lift+d)*c+.0031*f**7*(1-lift)];
}
export function silkAnkleShaft(u,v,L,rings,side,d=0){
 const a=(u-.5)*R,s=S(a),c=C(a),f=Math.max(0,c),h=Math.max(0,-c),turn=S(P*v);
 const y=(-.424+.096*v+(.012*f-.003*h+.005*side*s)*v**4)*L;
 const [rx,rz,z,x]=ringAt(rings,y);
 const ease=.0055+.0017*v+.0014*S(4*a-23*v+side*.73)*turn+d;
 return [x+(rx+ease)*s,y,z+(rz+ease)*c];
}
export function fitSilkAnkles({legs,L,clothFrames},{surface,strip,ball}){
 const silk=finish(0x4f354d,'silk'),petal=finish(0x69445f,'silk'),turn=finish(0x4c545b,'silk');
 const lining=finish(0x39414c,'linen'),sole=finish(0x252225,'hide'),edge=finish(0xb99d81,'linen'),button=finish(0xa58165,'bronze');
 silk.roughness=.73;petal.roughness=.71;silk.sheen=.10;petal.sheen=.12;turn.roughness=.785;
 for(const [i,leg] of legs.entries()){
  const side=i?1:-1,f=(u,v,d)=>silkAnkleLast(u,v,side,d),g=(u,v,d)=>silkAnkleShaft(u,v,L,leg.shin,side,d);
  const ankle=(u,v,d=0)=>g(u,.103+.897*v,d);
  const vamp=new T.Group();vamp.name='Lilac Step / flexible split vamp';leg.foot.add(vamp);
  surface(vamp,silk,f,60,36).name='Lilac Step / asymmetrical toe former';
  for(const half of [-1,1]){
   const face=(u,v,d=0)=>{
    const q=.50+half*(.012+u*(.155+.062*v))+.0060*side*S(P*v)+.023*half*S(P*v)**2*u;
    return f(q,.079+(.45+.055*(half===side))*v,.00145+.00155*S(P*u)*S(P*v)+d);
   };
   surface(vamp,half===side?petal:silk,face,36,29).name='Lilac Step / overlapping bias vamp leaf';
   strip(vamp,edge,curve(v=>face(.096+.064*v,v,.00082),53),.00049);
  }
  const welt=(u,v,d=0)=>{
   const a=(u-.50)*R,bb=Math.max(0,-C(a)),[x,y,z]=f(u,0,.0008*S(P*v)+d);
   const drop=.0069+.0041*bb**1.45;
   return [x,y-drop*v,z];
  };
  surface(leg.foot,sole,welt,61,9);
  surface(leg.foot,sole,(u,v)=>{const [x,y,z]=welt(1-u,1);return [x*v,y-.00075*S(P*v),.041+(z-.041)*v];},60,8);
  strip(leg.foot,edge,curve(u=>welt(u,.36,.00035),88),.00051);
  clothFrames.push(flexVamp(vamp,leg.foot),fitAnkleGusset(leg,silk,u=>f(u,.987),u=>g(u,.109)));
  surface(leg.lower,silk,ankle,54,38).name='Lilac Step / fitted padded ankle';
  // Two fitted silk strips brace the actual boot seam without forming
  // chunky horizontal leather plates across the phone silhouette.
  const seam=(u,v,d=0)=>g(u,.104+.126*v,.0021+.00043*S(P*v)+d);
  surface(leg.lower,turn,seam,55,8);
  strip(leg.lower,edge,curve(u=>seam(u,.67,.00051),64),.00042);
  const cuff=(u,v,d=0)=>g(u,.889+.110*v,.0011+.00163*S(P*v)+d);
  surface(leg.lower,turn,cuff,55,11).name='Lilac Step / cloth collar facing';
  strip(leg.lower,edge,curve(u=>cuff(u,.69,.00085)),.00057);
  const hinge=.5+.164*side;
  const pane=(u,v,d=0)=>g(hinge+(.079+.022*v)*(u-.5),.228+.687*v,.0021+.001*S(P*u)+d);
  surface(leg.lower,lining,pane,19,31).name='Lilac Step / bias outer gusset';
  for(const u of [.09,.91])strip(leg.lower,edge,curve(v=>pane(u,v,.00084),42),.00045);
  for(let j=0;j<3;j++){
   const [x,y,z]=pane(.53,.55+.194*j,.00231);
   ball(leg.lower,button,x,y,z,.0014,.0026,.0023);
  }
 }
}
