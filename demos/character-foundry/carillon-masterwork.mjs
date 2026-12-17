import {hangRainYoke} from './panel-hang.mjs';
import * as T from 'three';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';
import {sew} from './sewn-stitch.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {wrappedJacket} from './pattern-fit.mjs';
import {ringAt,wristPattern} from './garment-cuff.mjs';
import {finish} from './garment-finish.mjs';

let bellWeave;
function wovenBellYoke(){
 if(!bellWeave){
  const w=156,h=144,px=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=(x+.5)/w,v=1-(y+.5)/h,dx=Math.abs(u-.5);
   const span=.055+.115*Math.pow(Math.max(0,(v-.35)/.45),1.75);
   const rim=(v>.35&&v<.79&&Math.abs(dx-span)<.010)
    || (dx<.058&&Math.abs(v-(.342-.049*Math.sqrt(Math.max(0,1-(dx/.058)**2))))<.009)
    || (v>.764&&v<.791&&dx<.172)
    || (u>.48&&u<.52&&v>.797&&v<.848);
   const dash=.91+.09*Math.cos((x+2*y)*1.69);
   const thin=(Math.min(u,1-u)<.05||v<.049||v>.951)&&((x+y)%8)<5;
   const col=rim?[143,101,99]:thin?[105,66,81]:[104,60,84];
   const k=(y*w+x)*4;
   for(let j=0;j<3;j++)px[k+j]=Math.round(col[j]*dash);
   px[k+3]=255;
  }
  bellWeave=new T.DataTexture(px,w,h,T.RGBAFormat,T.UnsignedByteType);
  bellWeave.colorSpace=T.SRGBColorSpace;
  bellWeave.magFilter=T.LinearFilter;bellWeave.minFilter=T.LinearMipmapLinearFilter;
  bellWeave.generateMipmaps=true;bellWeave.needsUpdate=true;
 }
 const m=finish(0xffffff,'velvet');m.map=bellWeave;m.userData.surfaceUV=true;return m;
}
// Civic bell-ringer's coat: plum velvet, a woven house mark,
// articulated sleeve cloth and one rigid copper shoulder fitting.
export function fitCarillon(slot,{spine,b,L,trunk,arms,legs,kit,pattern,clothFrames},{surface,loft,row,fit,strip,ball,material,follow}){
 const velvet=finish(0x573249,'velvet'),leather=finish(0x322531,'hide'),veil=finish(0x573446,'linen');
 const satin=finish(0x6e455f,'silk'),deepSatin=finish(0x63445b,'silk');
 const bronze=finish(0xae7351,'bronze'),rim=material(0xa78659,.51,.55),dark=material(0x47312c,.65,.37);
 const agedThread=material(0xc0a176,.91),bindingThread=material(0x8c6d66,.95);
 const ownedCuff=sleeveCuffPlan(kit.gloves);
 const edge=(f,v,n=28)=>Array.from({length:n},(_,i)=>f(i/(n-1),v));
 const line=(f,u,n=19)=>Array.from({length:n},(_,i)=>f(u,i/(n-1)));
 const path=(f,a,c)=>Array.from({length:25},(_,i)=>f(a+(c-a)*i/24));
 // The ceremonial shell is cut from the wearer's torso, not from
 // the envelope needed for the earlier rounded leather liner.
 const cut=(t,y)=>{
  const k=Math.max(0,Math.min(1,(.085*L-y)/(.119*L))),c=Math.cos(t);
  const hip=1/Math.hypot(Math.sin(t)/(b.hip+.012),c/(.109*b.depth+.015+.009*Math.max(0,-c)));
  const base=pattern(t,y);
  return Math.max(base,base*(1-k)+hip*k);
 };
 if(slot==='body'){
  const corset=(u,v)=>{
   const t=(u-.5)*Math.PI*2,c=Math.cos(t),d=Math.sin(t);
   const [x,y,z]=wrappedJacket(t,v,L,cut,.40);
   return [x,y+(.013*d*d-.010*Math.max(0,c)**4)*L*v**5,z];
  };
  for(const [a,z] of [[0,.255],[.255,.5],[.5,.745],[.745,1]]){
   surface(spine,velvet,(u,v)=>corset(a+(z-a)*u,v),21,32);
  }
  strip(spine,leather,edge(corset,.083,63),.0038);
  const throat=(u,v)=>{
   const [x,y,z]=corset(.19+.62*u,.892+.103*v);
   const q=2*u-1;
   return [x,y-.009*Math.sin(Math.PI*v)*(1-q*q),z+.007+.006*Math.sin(Math.PI*v)];
  };
  surface(spine,veil,throat,52,13);
  for(const v of [.08,.92])strip(spine,bronze,edge(throat,v,53),.0025);
  const marking=(u,v)=>{
   const [x,y,z]=corset(.5+(u-.5)*.279,.365+.528*v);
   return [x,y,z+.00215];
  };
  // Thread follows the actual cut, with a flared lip and a separate
  // clapper rather than a raised plate on the chest.
  const bell=(u,v)=>marking(u,v);
  const stitch=(points,params)=>sew(spine,agedThread,points.map(([u,v])=>bell(u,v)),params);
  const sidePoints=[ [.22,.260],[.276,.294],[.318,.360],[.331,.486],[.349,.586],[.380,.655],[.430,.707],[.50,.729] ];
  for(const side of [-1,1])stitch(sidePoints.map(([u,v])=>[.50+side*(u-.50),v]),{pitch:.00350,length:.00275,width:.00089,lift:.0012});
  stitch([[.211,.260],[.32,.244],[.50,.236],[.67,.244],[.789,.260]],{pitch:.00362,length:.00271,width:.00079,lift:.00115});
  stitch([[.445,.175],[.46,.143],[.50,.132],[.54,.143],[.555,.175]],{pitch:.00343,length:.00260,width:.00070,lift:.00112});
  for(const side of [-1,1]){
   const facing=v=>{
    const [x,y,z]=corset(.5+side*(.129+.035*Math.sin(Math.PI*v)),.201+.677*v);
    return [x,y,z+.0017];
   };
   sew(spine,bindingThread,path(facing,0,1),{pitch:.0078,length:.0026,width:.00056,lift:.00115});
  }
  for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,velvet,b,L,a,ownedCuff,'fitted-linen'));
  for(const side of [-1,1]){
   const track=v=>{
    const u=(side>0?1:0)-side*(.081+.051*Math.sin(v*Math.PI*.78));
    const [x,y,z]=corset(u,.17+.75*v);
    return [x+side*.0022,y,z-.0035];
   };
   strip(spine,leather,path(track,0,1),.0021);
  }
  const binding=(u,v)=>{
   const [x,y,z]=corset(u,.205+.095*v+.025*Math.sin(u*Math.PI*2));
   return [x*1.014,y,.014+(z-.014)*1.021];
  };
  surface(spine,dark,binding,62,8);
  strip(spine,rim,edge(binding,.86,62),.00165);
  for(const t of [.16,.36,.64,.84]){
   const [x,y,z]=binding(t,.50);ball(spine,rim,x*1.009,y,z+Math.sign(z-.014)*.004,.0045,.0045,.0032);
  }
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const high=a.s<0;
   // Take the seam from the actual cut sleeve crown and mount the
   // low copper shell over it, with clearance at the bending elbow.
   const raised=(u,v)=>{
    const q=2*u-1,t=q*(1.29-.112*v)+a.s*(.14-.20*v);
    const y=((high?.020:.016)-(high?.075:.061)*v-.014*q*q-.008*a.s*q*v)*L;
    const run=Math.max(0,Math.min(.43,(.024-y/L)/.487));
    const own=kit.body==='bell-keeper-body-1'||kit.robe==='bell-keeper-robe-1';
    const p=own?sleevePanels(run,b,L,a,'fitted-linen'):null;
    const [ux,uz,uc,ux0]=p?[p.ux,p.uz,p.uc,p.ux0]:ringAt(a.bicep,y);
    const layer=Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const r=(own?.0021:.0041)+(high?.0033:.0026)*layer;
    const slope=own?crownSlope(run,Math.sin(t)*a.s,L,true):0;
    return [ux0+(ux+r)*Math.sin(t),y+slope,uc+(uz+r)*Math.cos(t)];
   };
   surface(a.arm,velvet,raised,46,28);
   for(const v of [.22,.918])strip(a.arm,veil,edge(raised,v,40),.0017);
   if(high){
    const carapace=(u,v)=>{
     const q=(u-.5)*2;
     const uAt=.5+q*(.183+.204*Math.sin(Math.PI*v)**.73),vAt=.112+.729*v-.031*q*q*v*v;
     const [x,y,z]=raised(uAt,vAt),angle=(2*uAt-1)*(1.29-.112*vAt)+a.s*(.14-.20*vAt);
     const dome=.0021+.00427*Math.cos(q*Math.PI*.51)*Math.sin(Math.PI*v*.92);
     return [x+dome*Math.sin(angle),y,z+dome*Math.cos(angle)];
    };
    surface(a.arm,bronze,carapace,41,27);
    for(const v of [.17,.87])strip(a.arm,rim,edge(carapace,v,43),.00173);
    for(const u of [.15,.50,.847])strip(a.arm,dark,line(carapace,u),.00185);
    const [x,y,z]=carapace(.5,.53);
    ball(a.arm,leather,x,y,z+.0039,.0090,.0135,.0028);
    ball(a.arm,rim,x,y,z+.0062,.0060,.0094,.0021);
   }else{
    for(const k of [0,1]){
     const fold=(u,v)=>{
      const [x,y,z]=raised(.5+(u-.5)*(.80-.31*v),.24+.26*k+.21*v);
      const roll=(.0026+.0038*Math.sin(Math.PI*v))*Math.sin(Math.PI*u)**.70;
      return [x,y-.008*u,z+roll];
     };
     surface(a.arm,veil,fold,34,15);
     strip(a.arm,bronze,edge(fold,.82,30),.00185);
    }
    const [x,y,z]=raised(.54,.30);
    ball(a.arm,rim,x,y,z+.010,.011,.012,.004);
   }
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   const cuff=wristPattern(a.forearm,L,a.s,{
    longSleeve:kit.body==='bell-keeper-body-1'||kit.robe==='bell-keeper-robe-1'||kit.body==='frost-shepherd-body-1'});
   surface(a.fore,leather,cuff,40,23);
   for(const v of [.16,.901])strip(a.fore,rim,edge(cuff,v,40),.0018);
   const face=(u,v)=>{
    const [x,y,z]=cuff(.5+(u-.5)*(.31-.091*v),.24+.63*v);
    return [x,y,z+.0037+.0035*Math.sin(u*Math.PI)*Math.sin(v*Math.PI)];
   };
   surface(a.fore,bronze,face,21,19);
   for(const u of [.12,.885])strip(a.fore,veil,line(face,u),.0016);
   const hand=(u,v)=>{
    const q=2*u-1;
    return [q*(.034-.011*v)+a.s*.006,(-.020-.057*v+.012*q*a.s)*L,.019+.012*Math.cos(q*Math.PI*.5)];
   };
   surface(a.hand,velvet,hand,25,17);
   for(const v of [.23,.86])strip(a.hand,veil,edge(hand,v),.0023);
  }
 }
 if(slot==='pants'){
  const worsted=finish(0x4d3042,'cloth');
  loft(spine,worsted,[row(-.094*L,b.hip+.021,.107),row(-.043*L,b.hip+.025,.112),row(.029*L,b.waist+.025,.101)]);
  for(const [i,l] of legs.entries()){
   const sign=i?1:-1;
   const lining=fit(l.thigh,.010,.011);
   const shin=kit.boots==='bell-keeper-boots-1'?
    [row(-.401*L,.031,.039),row(-.310*L,.039,.047),row(-.214*L,.046,.052),row(.017*L,b.leg*.57,.058,.013)]:fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(worsted,l,L,lining,shin));
   const gusset=(u,v)=>{
    const q=2*u-1,t=sign*(.98-.12*v)+q*(.45+.24*v);
    const y=(-.337+.352*v+.014*q*q)*L;
    const [rx,rz,z,x]=ringAt(lining,y);
    const pull=.0052*Math.exp(-((q-.30*sign+.21*v)**2)/.071)*Math.sin(Math.PI*v);
    return [x+(rx+.003+pull)*Math.sin(t),y,z+(rz+.004+pull)*Math.cos(t)];
   };
   surface(l.upper,veil,gusset,33,31);
   for(const u of [.085,.920])strip(l.upper,leather,line(gusset,u,31),.0015);
   const welt=(u,v)=>{
    const [x,y,z]=gusset(.13+.69*u,.742+.113*u+.045*v);
    return [x+.0022*sign,y,z+.0032];
   };
   surface(l.upper,leather,welt,24,9);
   strip(l.upper,rim,edge(welt,.73,22),.00130);
   for(const u of [.085,.919]){
    const [x,y,z]=welt(u,.54);ball(l.upper,bronze,x,y,z+.0016,.0029,.0025,.0016);
   }
  }
 }
 if(slot==='robe'){
  const hammeredVelvet=wovenBellYoke(),claretSilk=finish(0x8b5966,'silk'),shadow=finish(0x40313f,'wool');
  const jacket=(u,v)=>{
   const t=(u-.5)*Math.PI*2,c=Math.cos(t);
   const [x,y,z]=wrappedJacket(t,v,L,cut,.39);
   return [x,y-.009*Math.max(0,c)**5*L*v**6,z];
  };
  surface(spine,velvet,jacket,65,32);
  for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,velvet,b,L,a,ownedCuff,'fitted-linen'));
  const waistTape=(u,v)=>{
   const t=(u-.5)*2*Math.PI,[x,y,z]=jacket(u,.071+.092*v);
   const roll=.0034+.0012*Math.sin(v*Math.PI);
   return [x+roll*Math.sin(t),y,z+roll*Math.cos(t)];
  };
  surface(spine,leather,waistTape,62,11);
  strip(spine,veil,edge(waistTape,.86,60),.0018);
  strip(spine,veil,edge(jacket,.949,62),.0020);
  const atBack=(u,v,gap=0)=>{
   const q=2*u-1,w=.103+.083*v+.009*Math.sin(Math.PI*v),t=(1+q*w)%1,angle=(t-.5)*2*Math.PI;
   const [x,y,z]=jacket(t,.551+.420*v+.034*q*q*(1-v));
   const shoulderRoll=.0024*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   const d=.0027+shoulderRoll+.0018*Math.pow(1-v,2)+gap;
   return [x+d*Math.sin(angle),y,z+d*Math.cos(angle)];
  };
  const backYoke=new T.Group();backYoke.name='carillon velvet back yoke';spine.add(backYoke);
  surface(backYoke,hammeredVelvet,(u,v)=>atBack(u,v),44,29);
  const facingYoke=(u,v)=>atBack(.029+.942*u,.031+.091*v,.00148+.00123*Math.sin(Math.PI*v));
  surface(backYoke,deepSatin,facingYoke,44,10);
  sew(backYoke,bindingThread,edge(facingYoke,.877,56),{pitch:.0083,length:.0026,width:.00053,lift:-.0011});
  for(const u of [.101,.891])sew(backYoke,bindingThread,line(atBack,u,44),{pitch:.0082,length:.00265,width:.00059,lift:-.00096});
  clothFrames.push(hangRainYoke(backYoke,atBack(.50,1)[1],.145*L,.67));
  // Velvet back darts taper into a separate flat half-belt.
  // Cloth is shaped into the waist without another raised coat shell.
  const at=(t,v,d=0)=>{
   const a=(t-.5)*Math.PI*2,[x,y,z]=jacket((t+1)%1,v);
   return [x+d*Math.sin(a),y,z+d*Math.cos(a)];
  };
  for(const s of [-1,1]){
   const dart=(u,v)=>{
    const q=2*u-1,t=1+s*(.081+.064*v)+q*(.015+.014*v);
    const lift=.00153+.00265*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return at(t,.141+.487*v+.054*q*s*v,lift);
   };
   surface(spine,shadow,dart,18,31);
   sew(spine,bindingThread,line(dart,s<0?.21:.79,41),{pitch:.0081,length:.00245,width:.00056,lift:-.00097});
  }
  const keeper=(u,v)=>{
   const q=2*u-1,t=1+.151*q;
   return at(t,.132+.054*v-.017*(1-q*q),.00293+.00176*Math.sin(Math.PI*v)*Math.sin(Math.PI*u));
  };
  surface(spine,leather,keeper,38,13);sew(spine,bindingThread,edge(keeper,.822,49),{pitch:.0074,length:.00243,width:.00054,lift:-.00112});
  for(const u of [.122,.878]){
   const [x,y,z]=keeper(u,.51);ball(spine,bronze,x,y,z-.00248,.00383,.00411,.0017);
  }
  for(const s of [-1,1]){
   const facing=(u,v)=>{
    const q=2*u-1,t=.50+s*(.029+.144*v)+q*(.019+.043*Math.sin(Math.PI*v));
    const [x,y,z]=jacket(t,.307+.665*v+.051*q*s*v*v);
    const turn=.0031+.0063*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+turn*Math.sin((t-.5)*2*Math.PI),y,z+turn*Math.cos((t-.5)*2*Math.PI)];
   };
   surface(spine,claretSilk,facing,30,32);
   const roll=(u,v)=>{
    const [x,y,z]=facing((s<0?.095:.740)+.157*u,.110+.837*v);
    return [x,y,z+.00165+.0014*Math.sin(Math.PI*u)];
   };
   surface(spine,deepSatin,roll,11,38);
   sew(spine,agedThread,line(roll,.73,46),{pitch:.0084,length:.00246,width:.00050,lift:.00103});
  }
  for(const [i,l] of legs.entries()){
   const sign=i?1:-1;
   const trousers=fit(l.thigh,.010,.011);
   const shin=kit.boots==='bell-keeper-boots-1'?
    [row(-.408*L,.033,.042),row(-.285*L,.040,.049),row(-.201*L,.048,.056),row(.012*L,b.leg*.59,.057,.013)]:fit(l.shin,.009,.011);
   clothFrames.push(fitTrouserLeg(leather,l,L,trousers,shin));
   for(const rear of [false,true]){
    const pivot=follow(l.upper,sign,rear,rear?.71:.83,trousers,rear?'vent':true),zSign=rear?-1:1;
    const skirt=(u,v)=>{
     const q=2*u-1,t=sign*(.71+.08*v)+q*(.74+.28*v);
     const pleat=(.009*Math.exp(-((q+.28-.16*v)**2)/.074)-.004*Math.exp(-((q-.27)**2)/.093))*
      Math.sin(Math.PI*v*.89);
     const hem=(rear?.531:.437)+.054*Math.cos(q*1.63)+.078*sign*q;
     const x=(b.hip*.76+.027+.023*v+pleat)*Math.sin(t)+sign*.010*v*v;
     const y=(.018-hem*v)*L;
     const z=zSign*(.138+.034*v+pleat)*Math.cos(t);
     const theta=Math.atan2(x+l.upper.position.x,z-.015);
     const top=jacket(.5+theta/(2*Math.PI),.126);
     const a=Math.min(1,v/.20),f=a*a*(3-2*a);
     return [f*x+(1-f)*(top[0]-l.upper.position.x-.009*Math.sin(theta)),
      f*y+(1-f)*(top[1]+.015*L-l.upper.position.y-v*.48*L),
      f*z+(1-f)*(top[2]-.009*Math.cos(theta))];
    };
    surface(pivot,rear?shadow:hammeredVelvet,skirt,51,35);
    // A folded-in hem band follows the pleat, keeping a narrow
    // dark contrasting edge instead of a large bright applique.
    const lining=(u,v)=>{
     const q=2*u-1;
     const [x,y,z]=skirt(.077+.846*u,.827+.120*v+.017*q*sign*(1-v));
     return [x+(rear?-.0016:.0016)*sign,y+.0008,z+zSign*(.0016+.0008*Math.sin(Math.PI*v))];
    };
    surface(pivot,rear?deepSatin:sign>0?claretSilk:satin,lining,42,19);
    sew(pivot,agedThread,edge(lining,.877,58),{pitch:.0073,length:.00249,width:.00057,lift:rear?-.00102:.00102});
    strip(pivot,leather,edge(skirt,.964,58),.0026);
    for(const u of [.087,.912])sew(pivot,bindingThread,line(skirt,u,41),{pitch:.0091,length:.00259,width:.00056,lift:.00102});

   }
  }
 }
 if(slot==='boots'){
  const softened=finish(0x473036,'hide'),sole=finish(0x282129,'hide');
  const stitch=(parent,points)=>sew(parent,bindingThread,points,{pitch:.0065,length:.0022,width:.00051,lift:.00086});
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   // A tailored riding gaiter is lower in front and folds around
   // the actual ankles. The overlap sits on the outside for access.
   const gaiter=(u,v,d=0)=>{
    const t=(u-.5)*Math.PI*2,c=Math.cos(t),sn=Math.sin(t);
    const y=(-.417+.171*v-.008*c*v*v+.006*sn*side*v*v)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const crimp=.0028*Math.sin(8*t-17*v)*(1-v)**2*Math.max(0,c);
    const heelEase=.0080*Math.max(0,-c)**2*Math.exp(-((v-.18)**2)/.044);
    const allow=.0069+.0066*v*v+crimp+d+heelEase;
    return [x+(rx+allow)*sn,y,z+(rz+allow)*c];
   };
   surface(l.lower,velvet,(u,v)=>gaiter(u,v),52,29);
   const cuff=(u,v)=>gaiter(u,.924+.073*v,.0013+.0018*Math.sin(Math.PI*v));
   surface(l.lower,softened,cuff,49,9);
   stitch(l.lower,edge(cuff,.155,56));
   const closure=(u,v)=>{
    const q=2*u-1,span=.128-.035*v;
    return gaiter(.5+side*(.118+.067*v)+q*span*.5,.130+.758*v,.0017+.0022*Math.sin(Math.PI*u));
   };
   surface(l.lower,leather,closure,23,26);
   for(const u of [.132,.865])stitch(l.lower,line(closure,u,38));
   for(const v of [.20,.40,.60,.80]){
    const [x,y,z]=closure(.59,v);ball(l.lower,rim,x+.0012*side,y,z+.0012,.00285,.00335,.00155);
   }
   const toe=(u,v,d=0)=>{
    const t=(u-.5)*Math.PI*2,c=Math.cos(t),f=Math.max(0,c),back=Math.max(0,-c);
    const a=v*v*(3-2*v),r=(.049-.015*v)*(1-.11*back);
    const point=side*.0081*f**4*(1-.64*v);
    const y=-.054+v*(.090-.020*f*(1-a)+.007*back)+.0042*f**4*(1-v);
    return [point+(r+d)*Math.sin(t),y,.052-.046*a+(.109-.062*v+d-.0029*back*a)*c];
   };
   surface(l.foot,leather,(u,v)=>toe(u,v),53,28);
   const vamp=(u,v)=>toe(.279+.442*u,.032+(.42+.092*Math.sin(Math.PI*u))*v,.0012+.0019*Math.sin(Math.PI*v));
   surface(l.foot,softened,vamp,34,21);
   stitch(l.foot,edge(vamp,.922,45));
   const heel=(u,v)=>toe(.784+.432*u,.038+.50*v,.0017);
   surface(l.foot,softened,heel,29,22);stitch(l.foot,edge(heel,.926,43));
   const welt=(u,v)=>{
    const [x,y,z]=toe(u,0,.0012+.0018*Math.sin(Math.PI*v));
    return [x,y+(-.071-y)*v,z];
   };
   surface(l.foot,sole,welt,54,10);
   surface(l.foot,sole,(u,v)=>{const[x,,z]=welt(u,1);return [x*v,-.071,.052+(z-.052)*v];},55,5);
   stitch(l.foot,edge(welt,.236,64));
  }
 }
}
