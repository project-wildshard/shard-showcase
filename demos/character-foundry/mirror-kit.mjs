import * as T from 'three';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitAnkleGusset,ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';
import {BODIES} from './appearance.mjs';
import {finish} from './garment-finish.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';

// The duelist's narrow metal inlays sit on a tailored wool foundation.
// Keep these close to the actual rig, rather than adding a large pauldron
// to compensate for a general-purpose silhouette.
export function fitMirror(slot,{spine,b,L,trunk,arms,legs,kit,pattern,clothFrames},{loft,row,fit,surface,strip,ball,material,follow}){
 const ownsSleeve=kit.body==='mirror-duelist-body-0'||kit.robe==='mirror-duelist-robe-0';
 const twill=finish(0x304450,'wool'),lining=finish(0x29343e,'hide'),silver=finish(0x92989b,'forged');
 const blue=finish(0x566b75,'pearl'),edgeGold=material(0xba9e71,.49,.50),leather=finish(0x363a3d,'hide');
 const thread=material(0x96938b,.87),facingWool=finish(0x485a60,'linen');
 const curve=(f,n=28)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v)=>curve(u=>f(u,v)),line=(f,u)=>curve(v=>f(u,v));
 const shell=fittedFieldShell(L,b,pattern,.21,{chestBridge:true});
 const collarFacing=(cut,coat=false)=>{
  // Two open collar ends can fold back into the front facing; a full
  // cylinder bridged the open neck and left a padded roll above the coat.
  const band=(u,v)=>{
   const theta=(.235+u*(2*Math.PI-.47)),front=Math.max(0,Math.cos(theta));
   const rear=Math.max(0,-Math.cos(theta)),tip=Math.abs(2*u-1)**11;
   const [x,y,z]=cut((.5+theta/(2*Math.PI))%1,.989-.006*v);
   const stand=(.009+.027*rear+.004*(1-front))*Math.sin(1.57*v);
   const draw=(.059+.17*rear)*(1-.73*tip)*v;
   return [x*(1-draw),y+(stand+.003*v*tip)*L,.015+(z-.015)*(1-draw)-.004*v*rear];
  };
  surface(spine,twill,band,69,14);
  // Pick-stitched edge, not a length of metal tube around the neck.
  strip(spine,lining,edge(band,.946),.0015);
  sew(spine,edgeGold,edge(band,.81),{pitch:coat?.0082:.0092,length:.00245,width:.00048,lift:.0012});
  for(const u of [.013,.987])strip(spine,lining,line(band,u),.00145);
 };
 if(slot==='body'||slot==='robe')for(const a of arms)
  clothFrames.push(fitTailoredSleeve(spine,finish(0x304450,'linen'),b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
 if(slot==='body'){
  for(const [a,z] of [[0,.245],[.245,.50],[.50,.755],[.755,1]])surface(spine,twill,(u,v)=>shell(a+(z-a)*u,v),21,33);
  const facing=(u,v)=>{
   const q=2*u-1;
   const [x,y,z]=shell(.483+.092*v+q*(.079-.020*v),.071+.885*v);
   return [x,y,z+.0041+.0052*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(spine,lining,facing,32,29);
  for(const u of [.085,.912]){
   strip(spine,lining,line(facing,u),.00176);
   sew(spine,edgeGold,curve(v=>facing(u+.031*(.5-u),.09+.82*v),31),{pitch:.008,length:.0028,width:.00046,lift:.0013});
  }
  for(const v of [.216,.344,.477,.616,.749,.869]){
   const [x,y,z]=facing(.56,v);ball(spine,silver,x,y,z+.0026,.0044,.0048,.0023);
  }
  for(const side of [-1,1]){
   const welt=(u,v)=>{
    const [x,y,z]=shell(.50+side*.179+.073*(2*u-1),.217+.071*side*(2*u-1)+.04*v);
    return [x,y,z+.0036+.0021*Math.sin(Math.PI*v)];
   };
   surface(spine,leather,welt,25,12);
   sew(spine,edgeGold,edge(welt,.88),{pitch:.0064,length:.0024,lift:.0013,width:.00046});
  }
  collarFacing(shell);
  for(const dir of [-1,1]){
   const dart=(u,v)=>{
    const theta=(dir<0?0:1)+dir*(.103+.039*Math.sin(Math.PI*v))+(u-.5)*(.013-.006*v);
    const [x,y,z]=shell(theta,.154+.708*v);
    return [x,y,z-.0019-.0017*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(spine,twill,dart,12,29);
   sew(spine,edgeGold,line(dart,.64),{pitch:.0097,length:.00235,lift:.00096,width:.00047});
  }
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const lead=a.s<0;
   const cap=(u,v,layer=0)=>{
    const q=2*u-1,t=q*(1.12-.147*v)+a.s*(.139-.197*v);
    const y=((lead?.019:-.031)-(lead?.063:.059)*v-.016*q*q+.007*q*a.s*v)*L;
    const run=Math.max(0,Math.min(.40,(.024-y/L)/.487));
    const sleeve=ownsSleeve?sleevePanels(run,b,L,a,'fitted-linen'):null;
    const [rx,rz,z,x]=sleeve?[sleeve.ux,sleeve.uz,sleeve.uc,sleeve.ux0]:ringAt(a.bicep,y);
    const ease=(ownsSleeve?(lead?.0032:.0035):lead?.0048:.0037)+.0031*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+layer;
    return [x+(rx+ease)*Math.sin(t),y+(sleeve?crownSlope(run,Math.sin(t)*a.s,L,true):0),z+(rz+ease)*Math.cos(t)];
   };
   surface(a.arm,lead?lining:finish(0x4e6571,'linen'),(u,v)=>cap(u,v),41,26);
   sew(a.arm,edgeGold,curve(u=>cap(u,.918),45),{pitch:.0084,length:.00237,lift:.00110,width:.00054});
   const binding=(u,v)=>{
    return cap(.074+.852*u,.878+.105*v,.0014+.0010*Math.sin(Math.PI*v));
   };
   surface(a.arm,lead?leather:blue,binding,32,9);
   if(!lead)continue;
   // A narrow bevel is fitted into the leading shoulder. It follows
   // the arm's curve instead of adding a protruding mirrored disk.
   const leaf=(u,v)=>{
    const q=2*u-1,span=.249*Math.sin(Math.PI*v*.88)**.84;
    return cap(.485+span*q+.038*Math.sin(Math.PI*v),.126+.682*v,.0014+.0030*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(a.arm,finish(0x647981,'forged'),leaf,34,23);
   strip(a.arm,leather,edge(leaf,.912),.00123);
   const [x,y,z]=leaf(.53,.591);
   ball(a.arm,edgeGold,x,y,z+.00156,.0029,.0032,.0015);
  }
 }
 if(slot==='pants'){
  loft(spine,lining,kit.body==='mirror-duelist-body-0'?[row(-.071*L,b.hip+.014,.101),row(-.041*L,b.hip+.016,.109),row(.013*L,b.waist+.015,.101)]:[row(-.065*L,b.hip+.031,.117),row(-.024*L,b.hip+.035,.124),row(.024*L,b.waist+.035,.106)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.010,.011);
   const shin=kit.boots==='mirror-duelist-boots-0'?
    [row(-.399*L,.034,.042),row(-.308*L,.039,.047),row(-.213*L,.049,.054),row(.013*L,b.leg*.57,.056,.011)]:fit(l.shin,.009,.010);
   clothFrames.push(fitTrouserLeg(twill,l,L,trousers,shin));
   const tailored=(u,v)=>{
    const q=2*u-1,t=s*(.92-.15*v)+q*(.46+.19*v);
    const y=(-.332+.348*v+.019*q*q)*L,[rx,rz,z,x]=ringAt(trousers,y);
    const ease=.0042*Math.exp(-((q-.25*s+.16*v)**2)/.057)*Math.sin(Math.PI*v);
    return [x+(rx+.003+ease)*Math.sin(t),y,z+(rz+.004+ease)*Math.cos(t)];
   };
   surface(l.upper,twill,tailored,25,23);
   for(const u of [.11,.91])strip(l.upper,lining,line(tailored,u),.0016);
   strip(l.upper,edgeGold,line(tailored,.64),.0016);
   for(const v of [.14,.28]){
    const [x,y,z]=tailored(.81,v);ball(l.upper,silver,x,y,z+.006,.0048,.0048,.0025);
   }
   const knee=(u,v)=>{
    const q=2*u-1,t=q*(.81+.31*Math.sin(Math.PI*v))+.033*s;
    const y=(.024-.119*v-.023*q*q)*L;
    const [rx,rz,z,x]=ringAt(shin,y);
    const d=.0041+.0051*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(l.lower,lining,knee,34,21);
   strip(l.lower,blue,edge(knee,.861),.00178);
   for(const u of [.14,.86])sew(l.lower,edgeGold,curve(v=>knee(u,v),28),{pitch:.0079,length:.00244,lift:.00108,width:.00052});
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   const fitted=wristPattern(a.forearm,L,a.s,{longSleeve:kit.body==='frost-shepherd-body-1'||kit.robe==='frost-shepherd-robe-1',desert:true});
   const cuff=(u,v)=>{
    const [x,y,z]=fitted(u,.13+.67*v),t=(u-.5)*2*Math.PI;
    const taper=.0019*(1-v)**2;
    return [x-taper*Math.sin(t),y,z-taper*Math.cos(t)];
   };
   surface(a.fore,lining,cuff,26,18);
   for(const v of [.075,.916])strip(a.fore,lining,edge(cuff,v),.00145);
   const panel=(u,v)=>{
    const [x,y,z]=cuff(.50+(u-.5)*(.371-.14*v),.177+.65*v);
    return [x,y,z+.0035+.0047*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,silver,panel,18,18);
   strip(a.fore,blue,line(panel,.51),.0021);
   const [x,y,z]=panel(.61,.57);
   const jewel=ball(a.fore,blue,x,y,z+.0022,.0049,.0061,.0024);
   jewel.rotation.z=.32*a.s;
   // The fitted skin shader supplies the articulating glove; no floating hand overlay.
  }
 }
 if(slot==='robe'){
  const wrap=fittedFieldShell(L,b,pattern,.27,{chestBridge:true});
  const ink=finish(0x354757,'wool'),lapis=finish(0x6e8292,'silk'),steelLinen=finish(0x536a78,'linen');
  const place=(u,v,lift=0)=>{
   const t=(u-.5)*2*Math.PI,[x,y,z]=wrap(u,v);
   return [x+lift*Math.sin(t),y,z+lift*Math.cos(t)];
  };
  surface(spine,ink,wrap,63,35);
  // Narrow waist panel and a separate broad upper-back shoulder
  // yoke keep the court coat crisp without padding the silhouette.
  const backYoke=(u,v)=>{
   const q=2*u-1,a=(1+q*(.238-.026*v))%1;
   const fall=.367-.142*Math.abs(q)**1.2;
   return place(a,.969-fall*v,.0029+.0031*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,steelLinen,backYoke,50,27);
  sew(spine,thread,curve(t=>backYoke(t,.891),63),{pitch:.0082,length:.0029,width:.0005,lift:.0010});
  for(const side of [-1,1]){
   const dart=(u,v)=>{
    const q=2*u-1, a=(1+side*(.073+.038*v)+q*(.022-.010*v))%1;
    return place(a,.161+.534*v+.013*q*v,.0020+.0037*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,twill,dart,16,31);
   sew(spine,thread,curve(t=>dart(.63,t),38),{pitch:.0088,length:.0024,width:.00048,lift:.00095});
  }
  for(const s of [-1,1]){
   const lapel=(u,v)=>{
    const q=2*u-1, center=.5+s*(.024+.017*v+.027*Math.sin(Math.PI*v));
    const width=.011+.041*Math.sin(Math.PI*v)**.93+.005*v;
    const t=(center+q*width-.5)*2*Math.PI;
    const [x,y,z]=wrap(center+q*width,.36+.627*v+.009*q*s);
    const lift=.0028+.0044*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+lift*Math.sin(t),y,z+lift*Math.cos(t)];
   };
   surface(spine,lapis,lapel,28,35);
   strip(spine,lining,line(lapel,s<0?.06:.94),.0014);
   sew(spine,edgeGold,curve(v=>lapel(s<0?.16:.84,.04+.88*v),42),{pitch:.0088,length:.0025,width:.00049,lift:.0012});
  }
  collarFacing(wrap,true);
  // The waist seam binds the fitted torso to the skirt gores. The
  // band hides their attachment, not the shape of the actual hips.
  const binding=(u,v)=>{
   const t=(u-.5)*2*Math.PI;
   const [x,y,z]=wrap(u,.061+.083*v+.006*Math.sin(t));
   const lift=.0032+.0017*Math.sin(Math.PI*v);
   return [x+lift*Math.sin(t),y,z+lift*Math.cos(t)];
  };
  surface(spine,leather,binding,68,10);
  for(const v of [.16,.84])strip(spine,lining,edge(binding,v),.00156);
  for(const side of [-1,1]){
   const u=.50+side*.093;
   const fastener=(q,v)=>{
    const [x,y,z]=binding(u+(q-.5)*.023,.103+.785*v);
    return [x,y,z+.002+.0026*Math.sin(Math.PI*v)];
   };
   surface(spine,silver,fastener,12,11);
  }
  // A lapped front replaces the raised string of bright buttons.
  // The cover is least proud at the fastening side and wide at the
  // sternum, where the folded cloth needs room to turn.
  const fly=(u,v)=>{
   const q=2*u-1,m=.502+.013*v-.011*Math.sin(Math.PI*v);
   const at=m+q*(.024+.012*Math.sin(Math.PI*v)),t=(at-.5)*2*Math.PI;
   const [x,y,z]=wrap(at,.164+.554*v+.028*q*v);
   const roll=.0031+.0030*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+.0009*q;
   return [x+roll*Math.sin(t),y,z+roll*Math.cos(t)];
  };
  surface(spine,facingWool,fly,24,31);
  sew(spine,thread,curve(v=>fly(.854,v),39),{pitch:.0069,length:.0028,width:.00055,lift:.00109});
  for(const v of [.223,.398,.573,.748]){
   const bar=(u,w)=>{
    const [x,y,z]=fly(.428+.36*u,v-.010+.028*w+.014*(u-.5));
    return [x,y,z+.0011+.0016*Math.sin(Math.PI*u)*Math.sin(Math.PI*w)];
   };
   surface(spine,lining,bar,13,10);
   const [x,y,z]=bar(.76,.56);ball(spine,silver,x,y,z+.0011,.0031,.0038,.00155);
  }
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.010,.011),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(twill,l,L,trousers,shin));
   for(const back of [false,true]){
    const base=follow(l.upper,s,back,back?.73:.85,trousers,'vent'),z=back?-1:1;
    const draft=fieldTail(L,b,l,s,back,wrap,.408,s<0?.542:.503);
    const tail=(u,v)=>{
     const q=2*u-1;
     const release=.14*v*v*Math.max(0,q*s);
     const [x,y,p]=draft(.5+(u-.5)*(1-.061*v-release),v);
     const bend=.0040*Math.cos(7.3*q+4.5*v)*Math.sin(Math.PI*u)*v*v;
     const cutback=.024+.081*Math.abs(q)*Math.max(0,q*s)+.013*q*s;
     return [x+s*.0079*v*v,y+cutback*v*v*L,p+z*(bend-.0066*Math.sin(Math.PI*v))];
    };
    // Complementary face directions on the same tessellated cut.
    // Both surfaces deform identically; lining cannot punch through.
    const woolFace=finish(back?0x536a78:0x354757,back?'linen':'wool');
    const silkBack=finish(0x40374b,'silk');
    woolFace.side=back?T.FrontSide:T.BackSide;
    silkBack.side=back?T.BackSide:T.FrontSide;
    if(woolFace.side===T.BackSide)woolFace.shadowSide=T.DoubleSide;
    if(silkBack.side===T.BackSide)silkBack.shadowSide=T.DoubleSide;
    surface(base,woolFace,tail,46,33);
    surface(base,silkBack,tail,46,33);
    const welt=(u,v)=>{
     const [x,y,p]=tail(u,.938+.062*v);
     return [x,y,p+z*(.0009+.0019*Math.sin(Math.PI*v))];
    };
    surface(base,lapis,welt,46,9);
    sew(base,thread,curve(t=>welt(t,.47),54),{pitch:.0078,length:.0026,width:.00058,lift:.00109});
    const roll=(u,v)=>{
     const [x,y,p]=tail(u,1);
     return [x,y-.0014*Math.sin(Math.PI*v),p+z*(.00135-.00355*v)];
    };
    surface(base,lapis,roll,46,7);
    for(const u of [.089,.91])sew(base,thread,line(tail,u),{pitch:.0077,length:.00223,width:.00054,lift:.00093});
    if(back)sew(base,thread,curve(v=>tail(.42+.13*v,.22+.62*v),37),{pitch:.0105,length:.0029,width:.00062,lift:.0010});
   }
  }
 }
 if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.foot,lining,[row(-.071,.049,.104,.052),row(-.063,.052,.108,.052),row(-.052,.052,.107,.052)]);
   const foot=(u,v)=>{
    const t=(u-.5)*Math.PI*2,c=Math.cos(t),f=Math.max(0,c);
    const rx=(.051-.014*v)*(.94+.06*f);
    return [rx*Math.sin(t)+side*.008*f**4*(1-.56*v),-.053+.075*v+.008*c*c*v,.052+(.108-.041*v)*c];
   };
   surface(l.foot,leather,foot,47,24);
   strip(l.foot,lining,edge(foot,.081),.00186);
   const laceBed=(u,v)=>{
    const [x,y,z]=foot(.51+(u-.5)*(.354-.128*v),.214+.688*v);
    return [x,y+.0026,z+.0029];
   };
   surface(l.foot,twill,laceBed,23,24);
   for(const u of [.10,.90])sew(l.foot,edgeGold,curve(v=>laceBed(u,v),28),{pitch:.0069,length:.0022,lift:.00115,width:.00056});
   for(const v of [.18,.41,.63,.85])strip(l.foot,lining,edge(laceBed,v),.00166);
   const spat=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.415+.167*v+.009*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const fold=.0035*Math.sin(7.7*t+16*v)*(1-v)**2;
    return [x+(rx+.009+fold)*Math.sin(t),y,z+(rz+.010+fold)*c];
   };
   surface(l.lower,lining,spat,44,26);
   strip(l.lower,blue,edge(spat,.950),.00205);
   const closure=(u,v)=>{
    const [x,y,z]=spat(.5+side*.115+(u-.5)*(.221-.052*v)-side*.046*v,.13+.745*v);
    return [x+side*.0019,y,z+.0038];
   };
   surface(l.lower,twill,closure,25,27);
   for(const u of [.091,.91])strip(l.lower,lining,line(closure,u),.00145);
   for(const v of [.22,.43,.65,.84]){
    const [x,y,z]=closure(.62,v);ball(l.lower,edgeGold,x,y,z+.0021,.0032,.0032,.0017);
   }
  }
 }
}

let courtSilk;
function courtBrocade(){
 if(!courtSilk){
  const w=120,h=252,data=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=(x+.5)/w,v=(y+.5)/h;
   const border=Math.min(u,1-u);
   const a=Math.abs((u*3.0+.5)%1-.5),b=Math.abs((v*10.0+.5)%1-.5);
   const diamond=Math.abs(a+b-.382),warp=.955+.036*Math.cos(x*Math.PI+y*.32);
   const silk=diamond<.021&&u>.19&&u<.81;
   const trim=border>.064&&border<.087;
   const col=trim?[146,109,112]:silk?[126,72,102]:[104,54,82];
   const j=(y*w+x)*4;
   for(let k=0;k<3;k++)data[j+k]=Math.round(col[k]*warp);
   data[j+3]=255;
  }
  courtSilk=new T.DataTexture(data,w,h,T.RGBAFormat,T.UnsignedByteType);
  courtSilk.colorSpace=T.SRGBColorSpace;
  courtSilk.magFilter=T.LinearFilter;courtSilk.minFilter=T.LinearMipmapLinearFilter;
  courtSilk.generateMipmaps=true;courtSilk.needsUpdate=true;
 }
 const m=finish(0xffffff,'silk');m.map=courtSilk;m.userData.surfaceUV=true;return m;
}

// Court duelist's doublet: shaped velvet and silver clasp work,
// contrasting with the field kit's blue-gray tournament fittings.
export function fitMirrorCourt(slot,{spine,b,L,arms,legs,kit,pattern,clothFrames},{surface,strip,ball,material,fit,loft,row,follow}){
 const courier=(b===BODIES.Liora||b.humanoitCourier===true)&&slot==='robe';
 const velvet=finish(courier?0x302c3a:0x362a43,'velvet'),facing=courtBrocade();
 const silk=finish(0x44354c,'silk'),silver=finish(0xb1aeb8,'forged'),dark=finish(0x2a2730,'hide');
 const thread=material(0xab97af,.92),nickel=material(0xaab6b6,.47,.57);
 const line=(n,f)=>Array.from({length:n},(_,j)=>f(j/(n-1)));
 const seam=(f,u,n=51)=>line(n,v=>f(u,v)),edge=(f,v,n=49)=>line(n,u=>f(u,v));
 const stitch=(p)=>sew(spine,thread,p,{pitch:.0075,length:.00235,width:.00048,lift:.0011});
 if(slot==='boots'){
  const ringhand=['mirror-duelist-robe-ringhand','mirror-duelist-robe-farstep'].includes(kit.robe);
  const ox=finish(ringhand?0x494843:0x49303e,'hide'),black=finish(ringhand?0x292b29:0x2b2029,'hide');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.foot,black,[row(-.071,.048,.102,.049),row(-.062,.051,.106,.049),row(-.054,.052,.105,.049)]);
   const cut=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,cs=Math.cos(t),sn=Math.sin(t),f=Math.max(0,cs);
    return [(.050-.014*v+d)*sn*(.946+.054*f)+side*.0072*f**4*(1-.60*v),
     -.054+.096*v+.0051*cs*cs*v,.051+(.105-.050*v+d)*cs];
   };
   surface(l.foot,ox,cut,52,34);
   const welt=(u,v)=>cut(u,.068+.085*v,.0017+.00138*Math.sin(Math.PI*v));
   surface(l.foot,black,welt,47,11);
   sew(l.foot,thread,edge(welt,.66),{pitch:.0083,length:.0028,width:.00057,lift:.00102});
   const kilt=(u,v)=>{
    const q=2*u-1,[x,y,z]=cut(.50+.203*q,.129+.399*v-.082*q*q*v,.0015);
    return [x,y+.0016+.00224*Math.sin(Math.PI*v),z+.00302*Math.cos(q*Math.PI*.5)];
   };
   surface(l.foot,black,kilt,41,29);
   const mark=(u,v)=>kilt(.27+.46*u,.567+.235*v);
   const markPath=[[.10,.49],[.50,.90],[.903,.49],[.50,.10],[.10,.49]];
   strip(l.foot,nickel,markPath.map(([u,v])=>mark(u,v)),.00093);
   const collar=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,cs=Math.cos(t),sn=Math.sin(t);
    const y=(-.417+.112*v+.007*cs*v*v)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const extra=.0085+d+.0019*Math.cos(7*t+v*3.5)*Math.sin(Math.PI*v);
    return [x+(rx+extra)*sn,y,z+(rz+extra)*cs];
   };
   surface(l.lower,ox,collar,49,27);
   clothFrames.push(fitAnkleGusset(l,ox,u=>cut(u,.939,-.0017),u=>collar(u,.19,-.0019)));
   const lap=(u,v)=>collar(u,.863+.129*v,.0013+.00147*Math.sin(Math.PI*v));
   surface(l.lower,black,lap,49,11);
   sew(l.lower,thread,edge(lap,.784),{pitch:.0079,length:.00261,width:.00050,lift:.00107});
  }
  return;
 }
 if(slot==='shoulders'){
  const aligned=kit.body==='mirror-duelist-body-1'||kit.robe==='mirror-duelist-robe-1';
  for(const a of arms){
   const lead=a.s<0;
   const cap=(u,v,d=0)=>{
    const q=2*u-1,t=q*(1.23-.198*v)+a.s*.095;
    const y=((lead?.028:.013)-(.060-(lead?0:.018))*v-.021*q*q+.010*q*a.s*v)*L;
    const run=Math.max(0,Math.min(.30,(.024-y/L)/.487));
    const cloth=aligned?sleevePanels(run,b,L,a,'fitted-linen'):null;
    const [rx,rz,z,x]=cloth?[cloth.ux,cloth.uz,cloth.uc,cloth.ux0]:ringAt(a.bicep,y);
    const rise=.0037+d+.00238*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const slope=cloth?crownSlope(run,Math.sin(t)*a.s,L,'fitted-linen'):0;
    return [x+(rx+rise)*Math.sin(t),y+slope,z+(rz+rise)*Math.cos(t)];
   };
   const mount=finish(0x56354b,'hide');
   surface(a.arm,mount,cap,47,29);
   sew(a.arm,thread,edge(cap,.906),{pitch:.0074,length:.00258,width:.00052,lift:.00115});
   const metal=(u,v)=>{
    const q=2*u-1,w=(lead?.398:.213)*Math.sin(.44+2.19*v)**.81;
    return cap(.501+q*w,.109+(.756-(lead?0:.1))*v-.043*q*q*v,
     .0017+(.0053-(lead?0:.0021))*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(a.arm,lead?silver:nickel,metal,38,28);
   const bevel=(u,v)=>metal(.082+.84*u,.797+.127*v);
   strip(a.arm,silk,edge(bevel,.81),.00109);
   for(const side of [-1,1]){
    const lineMark=(u,v)=>metal(.5+side*(.212-.107*v)+.011*(u-.5),.268+.588*v);
    strip(a.arm,dark,seam(lineMark,.45,34),.00074);
   }
   const [x,y,z]=metal(.504,.462);ball(a.arm,nickel,x,y,z+.00219,.0037,.0042,.0019);
  }
  return;
 }
 if(slot==='gloves'){
  const kid=finish(0x382e3e,'hide');
  for(const a of arms){
   const profile=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true});
   const cuff=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,[x,y,z]=profile(u,.166+.526*v+.021*Math.cos(t)*Math.sin(Math.PI*v));
    return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
   };
   surface(a.fore,kid,cuff,46,25);
   const cord=(u,v)=>cuff(u,.865+.115*v,.00123+.00159*Math.sin(Math.PI*v));
   surface(a.fore,silk,cord,48,11);
   sew(a.fore,thread,edge(cord,.84),{pitch:.0069,length:.00256,width:.00050,lift:.00107});
   const closure=(u,v)=>{
    const q=2*u-1;
    return cuff(.50+a.s*.147+q*.164*Math.sin(.45+2.17*v),.318+.469*v,
     .0015+.0030*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(a.fore,silver,closure,31,21);strip(a.fore,dark,edge(closure,.16),.00108);
   for(const u of [.239,.761]){
    const [x,y,z]=closure(u,.53);ball(a.fore,nickel,x,y,z+.0021,.0027,.0031,.00165);
   }
  }
  return;
 }
 if(slot==='pants'){
  const worsted=finish(0x343342,'wool'),stripe=finish(0x382439,'silk');
  const rise=(u,v,d=0)=>{
   const t=(u-.5)*2*Math.PI, sn=Math.sin(t),cs=Math.cos(t);
   const rho=1/Math.hypot(sn/(b.hip+.009-.012*v),cs/(.108*b.depth+.019-.008*v));
   return [(rho+d)*sn,(-.067+.100*v+.011*cs*(1-v))*L,.015+(rho+d)*cs];
  };
  surface(spine,worsted,rise,63,22);
  const waist=(u,v)=>rise(u,.814+.107*v,.00165+.00129*Math.sin(Math.PI*v));
  surface(spine,dark,waist,63,11);stitch(edge(waist,.81));
  for(const [i,l] of legs.entries()){
   const side=i?1:-1,thigh=fit(l.thigh,.007,.009),shin=fit(l.shin,.006,.008);
   clothFrames.push(fitTrouserLeg(worsted,l,L,thigh,shin));
   const welt=(u,v,d=0)=>{
    const q=2*u-1,t=side*(1.466-.123*v)+q*(.121-.023*v);
    const y=(-.275+.298*v-.013*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y),gap=.0037+d+.00139*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+gap)*Math.sin(t),y,z+(rz+gap)*Math.cos(t)];
   };
   surface(l.upper,stripe,welt,23,34);
   sew(l.upper,thread,seam(welt,.784),{pitch:.0093,length:.00263,width:.00053,lift:.00114});
   const pocket=(u,v)=>welt(.06+.882*u,.688+.051*v,.00124+.00125*Math.sin(Math.PI*v));
   surface(l.upper,dark,pocket,26,9);
   sew(l.upper,thread,edge(pocket,.798),{pitch:.0077,length:.0024,width:.00047,lift:.00105});
  }
  return;
 }
 const coat=slot==='robe';
 const courierWool=courier?finish(0x332e3c,'velvet'):null;
 const shell=fittedFieldShell(L,b,pattern,.208,{chestBridge:true});
 // Near the seat, clear the matching trousers without widening
 // the torso. Smoothly fade the skirt allowance into the fitted seam.
 const cut=(u,v)=>{
  const [x,y,z]=shell(u,v),t=(u-.5)*2*Math.PI;
  const sn=Math.sin(t),cs=Math.cos(t);
  const ease=.0099*(1-Math.min(1,v/.243))**1.65;
  const sh=courier?T.MathUtils.smoothstep(v,.67,.99)*Math.abs(sn)**3:0;
  const gather=courier?.0028*Math.sin(12*t+4.8*v)*Math.sin(Math.PI*v)**2:0;
  return [x+(ease+gather-.013*sh)*sn,y-.007*sh,z+(ease+gather)*cs];
 };
 const at=(u,v,d=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=cut(u,v);
  return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
 };
 for(const [start,end] of [[0,.25],[.25,.5],[.5,.75],[.75,1]])surface(spine,courier?courierWool:coat?finish(0x3e283d,'silk'):velvet,(u,v)=>cut(start+(end-start)*u,v),27,40);
 if(!courier)for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,velvet,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true,compression:coat}));
 const stand=(u,v)=>{
  const t=.462+(2*Math.PI-.924)*u,rear=Math.max(0,-Math.cos(t));
  const [x,y,z]=cut((.5+t/(2*Math.PI))%1,.990-.009*v);
  const seat=(.060+.132*rear)*v;
  return [x*(1-seat),y+(.006+(coat?.031:.024)*rear)*L*Math.sin(1.57*v),.015+(z-.015)*(1-seat)];
 };
 if(coat&&!courier){
  // A sewn inner facing closes the shoulder-to-neck join beneath the
  // old stand. Anchor to the measured coat instead of masking it with a pad.
  const collarFacing=(u,v)=>{
   const t=(u-.5)*2*Math.PI,cs=Math.cos(t),sn=Math.sin(t),fore=Math.max(0,cs);
   const [x,y,z]=at(u,.983-.029*fore**3,.0038);
   const n=b.feminine?.060:.067,bridge=Math.sin(Math.PI*v)**.86;
   const lerp=(a,b)=>a+(b-a)*v;
   return [lerp(x,n*sn)+sn*bridge*(.012+.007*Math.abs(sn)),
    lerp(y,(.373-.012*fore)*L)+(.004+.003*Math.abs(sn))*bridge,
    lerp(z,.014+n*cs)+cs*bridge*.012];
  };
  const faced=finish(courier?0x817063:0x3b293f,courier?'linen':'silk');
  surface(spine,faced,collarFacing,84,34);
  strip(spine,silk,edge(collarFacing,.984,86),.00144);
  stitch(edge(collarFacing,.908,88));
 }else if(!courier){surface(spine,silk,stand,60,20);stitch(edge(stand,.886,66));}
 if(courier){
  // The wool body and dyed wool sleeve share a close fit. Make this
  // asymmetrical doublet read as fabric rather than a flat chest insert.
  const braid=finish(0x82626a,'silk'),dusk=finish(0x4d3c49,'linen'),bone=finish(0xab8f77,'bronze');
  const diagonal=(u,v,d=0)=>{
   const q=2*u-1,c=.5+.125-.196*v+.013*Math.sin(Math.PI*v);
   const w=(.022+.021*Math.sin(Math.PI*v)**1.34)*(1-.29*v);
   const fold=(.0013+.0035*Math.sin(Math.PI*v))*(1-.64*q*q);
   return at(c+w*q,.127+.837*v+.023*q*v,.0026+fold+d);
  };
  surface(spine,dusk,diagonal,44,55).name='Dusk Courier / folded bias front';
  for(const u of [.035,.965])strip(spine,braid,seam((x,y)=>diagonal(x,y,.0021),u,67),.00084);
  stitch(seam((x,y)=>diagonal(x,y,.0012),.12,65));
  for(const v of [.28,.42,.57,.715]){
   const clasp=(u,k)=>{
    const a=2*Math.PI*u;
    return diagonal(.51+.20*k*Math.cos(a),v+.021*k*Math.sin(a),.0044+.0021*(1-k*k));
   };
   surface(spine,bone,clasp,26,9).name='Dusk Courier / hand-sewn bronze button';
  }
  // Bias-cut short stole: an opposed crescent originates at the right
  // collar, then tucks beneath the original crossing, rather than tracing
  // another button band. The edge is rolled back to show its underside.
  const doeskin=finish(0x68505c,'wool'),wrongSide=finish(0x7d6470,'silk');
  const underfold=(u,v,d=0)=>{
   const mid=.478+.115*v-.013*Math.sin(Math.PI*v);
   const span=.007+.039*v**.82+.015*Math.sin(Math.PI*v);
   const p=.644+.351*v-.006*(2*u-1)*v;
   return at(mid+(2*u-1)*span,p,.004+.0029*Math.sin(Math.PI*u)*v+d);
  };
  surface(spine,doeskin,underfold,32,32).name='Bell dispatch / folded half-collar';
  const selvedge=(u,v)=>underfold(.71+.23*u,v,.0015+.0013*Math.sin(Math.PI*u));
  surface(spine,wrongSide,selvedge,14,31);
  stitch(seam(selvedge,.62,49));
  // A split belt has one strong contour that descends from the far
  // hip to a single hanging buckle at the dispatch-pocket side.
  const keeper=finish(0x594838,'hide');
  const hipbelt=(u,v,d=0)=>{
   const a=(u-.5)*Math.PI*2;
   return at(u,.081+.057*v+.065*(1+Math.sin(a-.20))+.009*Math.sin(2*a),.006+.0016*Math.sin(Math.PI*v)+d);
  };
  surface(spine,keeper,hipbelt,75,9).name='Bell dispatch / load belt';
  strip(spine,braid,edge((u,v)=>hipbelt(u,v,.00075),.86,82),.0008);
  const bow=(u,v,d=0)=>{
   const a=u*Math.PI*2;
   return hipbelt(.405+.020*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.52,v*.12+.52+.40*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.52,d+.0028);
  };
  strip(spine,bone,edge(bow,.42,49),.00166);
  // A small turned neck band is recessed into the front, releasing the
  // angular shoulder silhouette of the previous undercollar.
  const rolled=(u,v)=>{
   const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t),front=Math.max(0,c);
   const [x,y,z]=at(u,.982-.033*front**2,.0004+.0034*v);
   return [x*(1-.21*v)+s*.0036*Math.sin(Math.PI*v),y+(.003+.008*v)*(1-.41*front),.015+(z-.015)*(1-.16*v)+c*.0029*Math.sin(Math.PI*v)];
  };
  surface(spine,courierWool,rolled,76,20).name='Dusk Courier / low turned neckband';
  stitch(edge(rolled,.824,67));
 }else{
 const lapel=(u,v)=>{
  const q=2*u-1,w=.038+.069*v**1.28,m=.49+.127*v-.032*Math.sin(Math.PI*v);
  const turn=.0056*Math.exp(-((q-.41)**2)/.16)*Math.sin(Math.PI*v);
  return at(m+q*w,.173+.790*v-.048*q*v,.004+.0037*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+turn);
 };
 surface(spine,facing,lapel,44,39);
 for(const u of [.092,.912])stitch(seam(lapel,u));
 const lining=(u,v)=>{
  const [x,y,z]=lapel(.034+.166*u,.11+.836*v);
  return [x-.0009*Math.sin(Math.PI*u),y,z+.00141+.00170*Math.sin(Math.PI*u)];
 };
 surface(spine,silk,lining,13,39);stitch(seam(lining,.72));
 for(const v of [.37,.524,.681]){
  const wire=(u,w)=>{
   const [x,y,z]=lapel(.246+.561*u,v+.024*(w-.5)+.021*Math.sin(Math.PI*u));
   return [x,y,z+.00203+.00248*Math.sin(Math.PI*w)*Math.sin(Math.PI*u)];
  };
  surface(spine,silver,wire,24,11);strip(spine,dark,edge(wire,.14,33),.00081);
  for(const u of [.113,.884]){
   const [x,y,z]=wire(u,.56);ball(spine,nickel,x,y,z+.00188,.0036,.0045,.0022);
  }
 }
 }
 for(const s of [-1,1]){
  const vent=(u,v)=>{
   const q=2*u-1,angle=(1+s*(.088+.081*v)+q*(.019+.021*v)+1)%1;
   const rise=.00265+.0023*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return at(angle,.081+.855*v+.032*q*q*v,rise);
  };
  surface(spine,silk,vent,13,39);
  stitch(seam(vent,s>0?.24:.76));
 }
 const waist=(u,v)=>at(u,.099+.051*v+.006*Math.sin(2*Math.PI*u),.0036+.0016*Math.sin(Math.PI*v));
 if(!courier){surface(spine,dark,waist,59,12);stitch(edge(waist,.894,64));}
 if(coat){
  const skirt=finish(courier?0x41323b:0x3d273e,'velvet'),twill=finish(0x343342,'wool'),braid=finish(courier?0x866055:0x684055,'silk');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1,thigh=fit(l.thigh,.007,.009),shin=fit(l.shin,.006,.008);
   clothFrames.push(fitTrouserLeg(twill,l,L,thigh,shin));
   for(const rear of [false,true]){
    // Split tail follows the moving thigh but stays sewn at the
    // waist. The long rear point is cut on a bias, not a flat plane.
    const draft=fieldTail(L,b,l,side,rear,cut,rear?.465:(courier?.307:.409),rear?(side<0?.612:.561):.455);
    const form=(u,v,d=0)=>{
     const q=2*u-1;
     const [x,y,z]=draft(.5+(u-.5)*(1-(rear?.090:.171)*v),v);
     const yBias=(.021+.039*q*q-.043*q*side+(courier&&!rear?(side<0?-.091:.060)*(.84-.20*q):0))*v*v*L;
     const n=(rear?-1:1),pleat=.0055*Math.sin(8.8*u+3.55*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     const clear=(rear?.005:.014)*Math.sin(Math.PI*v*.78)*Math.exp(-((q+.25*side)**2)/.43);
     return [x+.0064*side*v*v,y+yBias,z+n*(pleat+clear+d)];
    };
    const rig=follow(l.upper,side,rear,rear?.66:.76,thigh);
    surface(rig,skirt,form,51,37);
    if(courier&&!rear&&side<0){
     // The courier carries a sealed dispatch in the longer front quarter.
     // Soft bellows gusset closes on three sides instead of a rigid box
     // hung from the waistband. All layers follow the same thigh draft.
     const hide=finish(0x624638,'hide'),flapHide=finish(0x79584a,'hide'),
       welt=finish(0x4b362e,'hide'),pin=finish(0xb29572,'bronze');
     const pouch=(u,v,d=0)=>{
      const q=2*u-1;
      const cross=.25+.55*(.5+(u-.5)*(.87+.13*Math.sin(Math.PI*v)));
      const depth=.012*Math.sin(Math.PI*u)**.75*(.67+.33*Math.sin(Math.PI*v));
      return form(cross,.167+.348*v+.042*q-.028*q*q*v,.004+depth+d);
     };
     surface(rig,hide,pouch,44,26).name='Bell dispatch / gusseted pocket';
     const flap=(u,v,d=0)=>{
      const q=2*u-1;
      return pouch(.015+.97*u,.025+(.410-.24*Math.abs(q)**1.5)*v,.001+.0032*Math.sin(Math.PI*v)+d);
     };
     surface(rig,flapHide,flap,41,19).name='Bell dispatch / envelope flap';
     strip(rig,welt,edge((u,v)=>flap(u,v,.0009),1,41),.0013);
     for(const u of [.051,.949])sew(rig,thread,seam((x,v)=>pouch(x,v,.0012),u,41),{pitch:.0068,length:.0024,width:.00048,lift:.0006});
     const [px,py,pz]=flap(.53,.86,.0024);ball(rig,pin,px,py,pz,.0035,.0035,.0019);
    }
    if(courier&&rear){
     const boxPleat=(u,v)=>{
      const t=.035+.93*v,w=.032+.086*v;
      const mid=side<0?.34:.66;
      return form(mid+(u-.5)*w,t,.0017+.0042*Math.sin(Math.PI*u)*Math.sin(Math.PI*v*.84));
     };
     surface(rig,finish(0x44323d,'silk'),boxPleat,17,35).name='Bell dispatch / inverted back pleat';
    }
    const turned=(u,v)=>form(u,.924+.066*v,.00235+.00145*Math.sin(Math.PI*v));
    surface(rig,braid,turned,49,12);
    sew(rig,thread,edge(turned,.801,63),{pitch:.0079,length:.00263,width:.00054,lift:.00112});
    const binding=(u,v)=>form((side<0?.829:.171)+(u-.5)*.104,.146+.731*v,.00272+.00123*Math.sin(Math.PI*u));
    surface(rig,braid,binding,13,39);
    sew(rig,thread,seam(binding,.784),{pitch:.00815,length:.0025,width:.00053,lift:.00112});
   }
  }
 }

}
