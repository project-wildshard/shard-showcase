import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';
import {hangTabard} from './panel-hang.mjs';

export function fitBell(slot,rig,draw){
 const {spine,b,L,trunk,arms,legs,pattern,clothFrames}=rig,{loft,row,fit,surface,strip,ball,material,follow,swing}=draw;
 const leather=finish(0x4b3931,'hide'),linen=finish(0x544642,'linen'),verdigris=finish(0x4b695c,'hide'),trim=finish(0x9d744a,'bronze');
 const bronze=finish(0xad8b56,'bronze'),rim=material(0xcda977,.38,.58),iron=material(0x332c29,.62,.55);
 const ring=(p,m,x,y,z,r,thick,tilt=0)=>{
  const loop=new T.Mesh(new T.TorusGeometry(r,thick,7,20),m);
  loop.position.set(x,y,z);loop.rotation.z=tilt;loop.castShadow=true;p.add(loop);return loop;
 };
 const casting=(p,s,x,y,z,angle)=>{
  const bell=new T.Group();bell.name='swinging carillon bell';bell.position.set(x,y,z);bell.rotation.z=angle;p.add(bell);
  loft(bell,bronze,[row(-s*.042,s*.033,s*.029),row(-s*.030,s*.038,s*.034),row(-s*.010,s*.028,s*.024),row(s*.015,s*.024,s*.022),row(s*.038,s*.013,s*.012)]);
  loft(bell,rim,[row(-s*.040,s*.035,s*.031),row(-s*.033,s*.039,s*.034),row(-s*.027,s*.039,s*.034)]);
  loft(bell,iron,[row(-s*.037,s*.032,s*.028),row(-s*.019,s*.023,s*.021)]);
  ball(bell,iron,0,-s*.041,0,s*.008,s*.014,s*.008);
  for(const h of [-.008,.018])loft(bell,trim,[row(h*s,s*(h<0?.029:.023),s*(h<0?.026:.021)),row((h+.005)*s,s*(h<0?.028:.022),s*(h<0?.025:.020))]);
  ring(bell,rim,0,s*.046,0,s*.010,s*.0027,0);
  swing?.(bell,angle,.70+s*.25,x*41+y*27);
 };
 const cordovan=finish(0x684938,'hide'),russet=finish(0x795b4a,'linen'),oldTeal=finish(0x557167,'waxed');
 const brassThread=material(0xb9a58a,.90),wool=finish(0x63473e,'wool'),leatherLining=finish(0x4b3931,'hide');
 const cut=fittedFieldShell(L,b,pattern,.28,{chestBridge:true});
 const circle=(f,n=38)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v,n)=>circle(u=>f(u,v),n),line=(f,u,n)=>circle(v=>f(u,v),n);
 const stitch=(parent,pts,dense=false)=>sew(parent,brassThread,pts,{pitch:dense?.0044:.0088,length:dense?.00268:.00279,width:dense?.00077:.00056,lift:.00115});
 const around=(u,v,x=0)=>{
  const t=(u-.5)*2*Math.PI,[px,py,pz]=cut(u,v);
  return [px+x*Math.sin(t),py,pz+x*Math.cos(t)];
 };
 if(slot==='body'||slot==='robe'){
  const coat=slot==='robe';
  for(const [a,z] of [[0,.24],[.24,.50],[.50,.765],[.765,1]])surface(spine,coat?wool:linen,(u,v)=>cut(a+(z-a)*u,v),25,35);
  const neckline=(u,v)=>{
   const t=.28+(2*Math.PI-.56)*u,back=Math.max(0,-Math.cos(t));
   const [x,y,z]=cut((.5+t/(2*Math.PI))%1,.985-.008*v),taper=(.060+.161*back)*v;
   return [x*(1-taper),y+(.009+.024*back)*v*L,.015+(z-.015)*(1-taper)];
  };
  surface(spine,verdigris,neckline,55,16);stitch(spine,edge(neckline,.883,57));
  const tuck=(u,v)=>{
   const q=2*u-1,m=.501+.086*v-.037*Math.sin(Math.PI*v),w=.049+.058*Math.sin(Math.PI*v);
   const pull=.0036*Math.sin(8.4*q+4.1*v)*Math.exp(-((v-.23)**2)/.019)*Math.sin(Math.PI*u);
   return around(m+q*w,.132+.827*v+.016*q*v,.0034+.0050*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+pull);
  };
  surface(spine,coat?linen:oldTeal,tuck,35,34);
  for(const u of [.081,.918])stitch(spine,line(tuck,u,41));
  for(const v of [.225,.382,.551,.722,.86]){
   const [x,y,z]=tuck(.63,v);ball(spine,bronze,x,y,z+.0026,.0042,.0048,.0025);
  }
  const emblem=(u,v)=>{
   const [x,y,z]=tuck(.242+.504*u,.454+.326*v);
   return [x,y,z+.0018];
  };
  const bellMark=[[.123,.20],[.226,.32],[.28,.62],[.393,.792],[.50,.861],[.618,.80],[.724,.62],[.774,.34],[.877,.20],[.123,.20]];
  stitch(spine,bellMark.map(q=>emblem(...q)),true);
  stitch(spine,[[.441,.132],[.5,.078],[.553,.138]].map(q=>emblem(...q)),true);
  const band=(u,v)=>around(u,.062+.089*v+.006*Math.sin((u-.5)*2*Math.PI),.0039+.0022*Math.sin(Math.PI*v));
  surface(spine,leather,band,65,12);strip(spine,iron,edge(band,.928,56),.00178);
  if(!coat){
   // Bell harness takes weight into the shoulders and crosses low on
   // the back. Its return meets the hip carrier instead of floating.
   for(const side of [-1,1]){
    const strap=(u,v)=>{
     const q=2*u-1,phi=.50+side*(.104+.418*v+.050*Math.sin(Math.PI*v));
     const y=.133+.839*Math.sin(Math.PI*v)**.63+.020*q*side*Math.sin(Math.PI*v);
     const lead=.0062+.0027*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     return around((phi+q*(.021-.006*Math.sin(Math.PI*v))+1)%1,y,lead);
    };
    surface(spine,cordovan,strap,22,58);
    for(const u of [.105,.904])stitch(spine,line(strap,u,66));
    const tab=(u,v)=>{
     const [x,y,z]=strap(.148+.700*u,.080+.088*v);
     const t=Math.atan2(x,z-.015),d=.0019+.0013*Math.sin(Math.PI*v);
     return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
    };
    surface(spine,verdigris,tab,19,11);
    stitch(spine,edge(tab,.86,33));
    const [x,y,z]=tab(.52,.62);ball(spine,trim,x,y,z+.0026,.0044,.0046,.0019);
   }
   // The short apron is cut across the bias to one hip. Its upper
   // edge is caught in the belt; the lower flare follows leg swing.
   const tabard=(u,v)=>{
    const q=2*u-1,uv=.498+(.172-.018*v)*q-.021*v*v;
    const [x,y,z]=band(uv,.489);
    const fall=(.060+.077*(1-q*q)+.029*q)*L*v;
    const gather=.0031*Math.cos(8.8*q+4.4*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const roll=.0032*Math.exp(-((q+.37-.17*v)**2)/.097)*Math.sin(Math.PI*v);
    return [x+(.0073*q-.008)*v*v,y-fall,z+.0021+.0069*v*v+gather+roll];
   };
   const apron=new T.Group();apron.name='bias cut work apron';spine.add(apron);
   surface(apron,russet,tabard,46,32);
   const folded=(u,v)=>{
    const [x,y,z]=tabard(.011+.978*u,.905+.091*v);
    const t=Math.atan2(x,z-.015),gap=.0019+.0014*Math.sin(Math.PI*v);
    return [x+gap*Math.sin(t),y,z+gap*Math.cos(t)];
   };
   surface(apron,cordovan,folded,46,11);
   stitch(apron,edge(folded,.76,57));
   for(const u of [.074,.93])stitch(apron,line(tabard,u,42));
   clothFrames.push(hangTabard(apron,tabard(.5,0),.138*L,legs));
  }
  // The swinging badge uses a sewn carrier folded around the
  // belt and pinned at its top. Its suspension ring stays on the leather.
  const cradle=(u,v)=>{
   const q=2*u-1,centre=.593+.012*v,span=.043-.010*Math.sin(Math.PI*v);
   return around(centre+q*span*.5,.077+.117*v+.011*q,.0055+.0055*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,verdigris,cradle,24,25);
  for(const u of [.121,.871])stitch(spine,line(cradle,u,37));
  const [cx,cy,cz]=cradle(.50,.791);ball(spine,bronze,cx,cy,cz+.0018,.0031,.0038,.00175);
  const [x,y,z]=cradle(.49,.182),scale=coat?.355:.400;
  ring(spine,rim,x,y-.006,z+.0021,.0094,.0018,.14);
  casting(spine,scale,x,y-.007-scale*.046,z+.0058,-.14);
  if(coat)for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.009,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(linen,l,L,thigh,shin));
   for(const back of [false,true]){
    const tail=fieldTail(L,b,l,s,back,cut,s<0?.342:.401,back?.527:.496);
    const frill=(u,v)=>{
     const q=2*u-1,linger=Math.max(0,(v-.12)/.88),t=linger*linger*(3-2*linger);
     const [x,y,z]=tail(.5+(u-.5)*(1-(back?.029:.107)*v),v);
     const gather=.0091*Math.exp(-((q-.297*s+.16*v)**2)/.077)*Math.sin(Math.PI*v);
     const broad=.0037*Math.cos(7.5*q+3.33*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     return [x+s*(.0041*v*v+.014*t),y+(.010+.017*q*s)*v*v*L,z+(back?-1:1)*(gather+broad+(back?.005:.002)*t)];
    };
    const panel=follow(l.upper,s,back,back?.64:.79,thigh,true);
    surface(panel,back?wool:linen,frill,49,34);
    const facing=(u,v)=>{
     const q=2*u-1,guide=s<0?.414:.586,span=.051+.108*v**1.44;
     const [x,y,z]=frill(guide+q*span+.051*s*v,.207+.748*v+.025*q*v);
     return [x,y,z+(back?-1:1)*(.0026+.0030*Math.sin(Math.PI*u)*Math.sin(Math.PI*v))];
    };
    surface(panel,finish(back?0x4a5754:s<0?0x7c725b:0x576e64,back?'wool':'silk'),facing,31,27);
    for(const u of [.071,.931])stitch(panel,line(facing,u,46));
    const binding=(u,v)=>{
     const [x,y,z]=frill(u,.934+.065*v);
     return [x,y,z+(back?-1:1)*(.0012+.0015*Math.sin(Math.PI*v))];
    };
    surface(panel,leatherLining,binding,47,9);stitch(panel,edge(binding,.77,55));
    stitch(panel,line(frill,s<0?.17:.83,43));
   }
  }
 }else if(slot==='shoulders'){
  for(const a of arms){
   const lead=a.s<0;
   const plate=(u,v)=>{
    const q=2*u-1,t=q*(1.09-.12*v)+a.s*(.145-.177*v);
    const y=((lead?.020:.014)-(.057+.009*Math.sin(Math.PI*u))*v-.014*q*q+.010*q*a.s*v)*L;
    const [rx,rz,z,x]=ringAt(a.bicep,y),r=.0027+.0024*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+r)*Math.sin(t),y,z+(rz+r)*Math.cos(t)];
   };
   surface(a.arm,lead?verdigris:wool,plate,34,24);
   stitch(a.arm,edge(plate,.916,49));
   if(lead){
    const keeper=(u,v)=>{
     const [x,y,z]=plate(.357+.309*u,.312+.455*v+.074*(u-.5));
     return [x,y,z+.0020+.0027*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
    };
    surface(a.arm,leather,keeper,25,19);
    for(const u of [.13,.88])stitch(a.arm,line(keeper,u,28));
    // A double-back keeper captures the upper eye; a small link
    // carries the moving bell clear of the coat without a deep mount.
    const loop=(u,v)=>{
     const q=2*u-1,[x,y,z]=keeper(.53+q*.156,.37+.456*v);
     return [x,y,z+.0012+.0042*Math.sin(Math.PI*v)*Math.sin(Math.PI*u)];
    };
    surface(a.arm,cordovan,loop,21,17);stitch(a.arm,line(loop,.30,26));
    const [x,y,z]=loop(.50,.65);
    ring(a.arm,rim,x,y-.0016,z+.00195,.0048,.00125);
    const carrier=ring(a.arm,iron,x,y-.0081,z+.0029,.00415,.00113,.23);
    carrier.rotation.y=.61;
    casting(a.arm,.26,x,y-.0215,z+.0040,-.15);
   }
  }
 }else if(slot==='pants'){
  loft(spine,leather,[row(-.063*L,b.hip+.023,.108),row(-.024*L,b.hip+.030,.118),row(.016*L,b.waist+.031,.107)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.009,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(linen,l,L,thigh,shin));
   const facing=(u,v)=>{
    const q=2*u-1,t=s*(.839+.146*v)+q*(.412+.095*v),y=(-.298+.325*v-.025*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y),d=.0035+.0064*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(l.upper,verdigris,facing,27,26);
   for(const u of [.095,.897])stitch(l.upper,line(facing,u,36));
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const base=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true}),cuff=(u,v)=>base(u,.102+.687*v);
   surface(a.fore,leather,cuff,39,22);
   for(const v of [.107,.918])stitch(a.fore,edge(cuff,v,47));
   const tab=(u,v)=>{
    const q=2*u-1,[x,y,z]=cuff(.51+q*(.165-.04*v)*Math.sin(.48+2.1*v),.115+.744*v);
    return [x,y,z+.0032+.0042*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,verdigris,tab,25,23);
   const [x,y,z]=tab(.64,.64);ball(a.fore,bronze,x,y,z+.0026,.0038,.0041,.0022);
  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.foot,iron,[row(-.071,.049,.105,.052),row(-.060,.052,.109,.052),row(-.051,.051,.108,.052)]);
   const ox=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.052-.016*v)*Math.sin(t)*(.938+.062*f)+s*.0080*f**5*(1-.57*v),-.054+.080*v+.008*c*c*v,.052+(.108-.046*v)*c];
   };
   surface(l.foot,leather,ox,48,27);stitch(l.foot,edge(ox,.087,52));
   const toe=(u,v)=>{
    const q=2*u-1,[x,y,z]=ox(.5+.216*q,.10+(.420-.129*q*q)*v);
    return [x,y+.0023+.0040*Math.sin(Math.PI*v),z+.0024*Math.cos(.51*q*Math.PI)];
   };
   surface(l.foot,leatherLining,toe,34,21);
   stitch(l.foot,edge(toe,.902,49));
   const tall=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.414+.199*v+.010*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),d=.0091+.0026*Math.sin(8.2*t+14.8*v)*(1-v)**2;
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
   };
   surface(l.lower,leather,tall,46,26);strip(l.lower,iron,edge(tall,.936,51),.00178);
   const strap=(u,v)=>{
    const [x,y,z]=tall(.502+s*.131+(u-.5)*(.197-.043*v),.165+.667*v);
    return [x+s*.002,y,z+.0038+.0011*Math.sin(Math.PI*u)];
   };
   surface(l.lower,verdigris,strap,26,24);
   for(const u of [.104,.892])stitch(l.lower,line(strap,u));
  }
 }
}
