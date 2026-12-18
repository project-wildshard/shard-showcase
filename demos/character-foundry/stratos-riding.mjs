// Field boot in waxed leather, with tread, carved toe volume and a live ankle fold.
import {finish,anchorWeave} from './garment-finish.mjs';
import {fitAnkleGusset,ringAt} from './garment-cuff.mjs';
const TAU=2*Math.PI,{sin,cos,max}=Math;
export function stratosShaftPoint(leg,L,u,v,d=0){
 const a=(u-.5)*TAU,c=cos(a),s=sin(a),front=max(0,c),back=max(0,-c);
 const y=(-.395+.234*v+.014*front*v**5-.008*back*v**5)*L*(leg.legLengths?leg.legLengths[1]/.394:1);
 const [rw,rd,z,x]=ringAt(leg.shin,y);
 const crease=.00118*max(0,-c)**1.35*sin(v*48-1.8*s)*Math.exp(-(((v-.23)/.21)**2));
 const allowance=.0044+d+crease;
 return [x+s*(rw+allowance),y,z+c*(rd+allowance)];
}
export function stratosFootPoint(side,u,v,d=0){
 const a=(u-.5)*TAU,c=cos(a),s=sin(a),fore=max(0,c),back=max(0,-c),v0=max(0,v);
 const front=.104*(1-v0**1.42)+.030*v0,heel=.044-.013*v0;
 const z=(c>=0?front:heel)*c+.035*(1-v0)**1.21;
 const w=(.044-.012*v0)*(1-.18*fore**1.8-.074*back);
 const x=(w+d)*s+side*.006*fore*(1-v0);
 const y=-.057+.065*v+.025*v*back+.008*(1-v0)*fore**3;
 return [x,y,z+d*c];
}
export function fitStratosBoots({legs,L,clothFrames},{surface,strip,ball}){
 const wax=finish(0x32333b,'waxed'),hem=finish(0x2a3034,'hide'),lining=finish(0x433338,'hide'),edge=finish(0xab8c65,'bronze'),sole=finish(0x141d21,'hide');
 wax.roughness=.49;wax.clearcoat=.11;wax.clearcoatRoughness=.63;hem.roughness=.69;
 const piece=(p,name,m,fn,w=52,h=23)=>{const o=surface(p,m,fn,w,h);o.name='Stratos / '+name;anchorWeave(o,Float32Array.from(o.geometry.attributes.position.array));return o;};
 const line=(p,m,fn,w)=>strip(p,m,Array.from({length:49},(_,i)=>fn(i/48)),w);
 for(const [i,l] of legs.entries()){
  const s=i?1:-1,foot=(u,v,d=0)=>stratosFootPoint(s,u,v,d),shaft=(u,v,d=0)=>stratosShaftPoint(l,L,u,v,d);
  piece(l.foot,'shaped leather vamp',wax,foot,66,32);piece(l.lower,'tailored riding shaft',wax,shaft,64,36);
  clothFrames.push(fitAnkleGusset(l,wax,u=>foot(u,.95,.0001),u=>shaft(u,.0,-.0001)));
  // A low planted edge preserves the established sole plane on the gait rig.
  const welt=(u,v)=>{const [x,_,z]=foot(u,0,.002+.0017*sin(Math.PI*v));const a=(u-.5)*TAU;
   const toe=max(0,cos(a));return [x,-.072+.017*v+.008*toe**4,z];};
  piece(l.foot,'thin welt and heel',sole,welt,64,12);
  const outsole=(u,v)=>{const a=(u-.5)*TAU,[x,y,z]=welt(u,0);
   return [x*(.0001+.9999*v),y+.002*(1-v),.034+(z-.034)*v];};
  piece(l.foot,'continuous closed outsole',sole,outsole,64,12);
  line(l.foot,lining,u=>welt(u,.77),.00075);
  const vamp=(u,v)=>foot(.5+(u-.5)*(.32+.09*v),.125+.527*v-.067*sin(u*Math.PI),.00108);
  piece(l.foot,'saddle seam vamp',wax,vamp,34,24);
  line(l.foot,hem,u=>vamp(u,.03),.00074);
  const cuff=(u,v)=>shaft(u,.956+.042*v,.0006);
  piece(l.lower,'turned boot opening',lining,cuff,60,8);
  line(l.lower,hem,u=>cuff(u,.981),.00071);
  const go=(u,v)=>shaft(.5+s*.235+s*(u-.5)*(.135-.057*v),.19+.68*v,.00130);
  piece(l.lower,'inset leather quarter',hem,go,20,34);
  line(l.lower,lining,v=>go(.11,v),.00072);
  line(l.lower,lining,v=>go(.88,v),.00065);
  line(l.lower,wax,v=>go(.27,v),.00092);
  const seamReinforcement=(u,v)=>shaft(.5+s*.214+(u-.5)*.034,.32+.49*v,.00136);
  piece(l.lower,'running flat inseam',lining,seamReinforcement,10,22);
  line(l.lower,wax,v=>seamReinforcement(.61,v),.00062);
  // Buckle lies flush with the outer quarter and is smaller than a thumb.
  const [x,y,z]=go(.57,.81);ball(l.lower,edge,x+s*.0022,y,z,.0018,.0046,.0034);
 }
}
