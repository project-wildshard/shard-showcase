import {hangStole} from './panel-hang.mjs';
import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitAnkleGusset,ringAt,wristPattern} from './garment-cuff.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';
import {sew} from './sewn-stitch.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';

export function fitIvory(slot,rig,draw){
 const {spine,b,L,trunk,arms,legs,pattern,clothFrames}=rig,{loft,row,fit,surface,strip,ball,material,follow}=draw;
 const slate=finish(0x32303b,'wool'),oxblood=finish(0x56373b,'hide'),ivory=finish(0xd8c2a1,'bone'),edge=finish(0x7e5b46,'hide'),gold=material(0xb29560,.47,.45);
 const dark=material(0x242027,.83);
 const curve=(fn,t,n=24)=>Array.from({length:n},(_,i)=>fn(i/(n-1),t));
 if(slot==='body'){
  const twill=fittedFieldShell(L,b,pattern,.22,{chestBridge:true}),dye=material(0xb09171,.88);
  const lowIvory=finish(0xbdab8b,'bone'),oiledClaret=finish(0x673d43,'hide'),charcoalTwill=finish(0x47424b,'wool');
  const raise=(u,v,d)=>{
   const t=(u-.5)*2*Math.PI,[x,y,z]=twill(u,v);
   return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
  };
  for(const [a,z] of [[0,.247],[.247,.50],[.50,.753],[.753,1]])surface(spine,slate,(u,v)=>twill(a+(z-a)*u,v),25,35);
  const collar=(u,v)=>{
   const a=.30+(2*Math.PI-.60)*u,back=Math.max(0,-Math.cos(a));
   const [x,y,z]=twill((.5+a/(2*Math.PI))%1,.991-.008*v);
   const d=(.056+.16*back)*v;
   return [x*(1-d),y+(.008+.026*back)*v*L,.015+(z-.015)*(1-d)];
  };
  surface(spine,oxblood,collar,51,18);
  sew(spine,dye,curve(collar,.875,55),{pitch:.0085,length:.0025,width:.00050,lift:.00118});
  // A small breastplate and articulated side pieces bear against the
  // underlying cloth, instead of a second body-sized outer cylinder.
  for(const side of [-1,1]){
   const plate=(u,v)=>{
    const w=.037+.096*Math.sin(Math.PI*v*.78);
    const roll=.0042*Math.exp(-((u-.35)**2)/.035)*Math.sin(Math.PI*v);
    const rise=.0037+.0065*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+roll;
    return raise(.50+side*(.014+w*u),.308+.538*v-.093*u*u*(1-.60*v),rise);
   };
   surface(spine,lowIvory,plate,38,39);
   for(const u of [.073,.92])strip(spine,edge,Array.from({length:38},(_,i)=>plate(u,i/37)),.00124);
   strip(spine,edge,curve(plate,.907,47),.00127);
   // Riveted leather carries the plates back over the shoulders;
   // each lower scale overlaps a seam laid flat beside the waist.
   const strap=(u,v)=>{
    const q=2*u-1,theta=.5+side*(.056+.051*v)+q*(.024-.007*v);
    return raise(theta,.764+.226*v+.015*q*side,.0049+.0037*Math.sin(Math.PI*u));
   };
   surface(spine,oxblood,strap,20,25);
   for(const u of [.13,.86])sew(spine,dye,Array.from({length:30},(_,j)=>strap(u,j/29)),{pitch:.0069,length:.0023,width:.00048,lift:.00091});
   const [sx,sy,sz]=strap(.58,.301);ball(spine,gold,sx,sy,sz+.0022,.0033,.0038,.0019);
   for(let j=0;j<2;j++){
    const lame=(u,v)=>{
     const q=2*u-1,m=.5+side*(.074+.019*v),w=.036+.010*Math.sin(Math.PI*v);
     const ease=.0028+.0042*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     return raise(m+q*w,.177+.063*j+.077*v+.024*q*side+.022*q*q,ease);
    };
    surface(spine,j===0?edge:lowIvory,lame,26,17);
    strip(spine,oxblood,curve(lame,.11,34),.00123);
   }
   if(side<0){
    const trace=(u,v)=>{
     const [x,y,z]=plate(.31+.379*u,.486+.204*v);
     return [x,y,z+.00156];
    };
    const crest=[[.50,.94],[.93,.60],[.79,.25],[.50,.09],[.21,.25],[.075,.60],[.50,.94]];
    strip(spine,edge,crest.map(q=>trace(...q)),.00144);
    strip(spine,gold,[[.26,.53],[.50,.69],[.74,.53],[.50,.34],[.26,.53]].map(q=>trace(...q)),.00121);
   }
   const [x,y,z]=plate(.69,.78);ball(spine,gold,x,y,z+.0019,.0039,.0043,.0019);
   const sideDart=(u,v)=>raise(.50+side*(.212+.013*Math.sin(Math.PI*v))+(u-.5)*.026,.182+.644*v,.0023);
   surface(spine,oxblood,sideDart,9,31);
   sew(spine,dye,Array.from({length:34},(_,i)=>sideDart(.72,i/33)),{pitch:.0088,length:.0028,width:.00046,lift:.00111});
  }
  // Rear straps are cut on the bias of the padded vest and cross
  // above the waist. The low insert stops friction from their ends.
  const pad=(u,v)=>{
   const q=2*u-1,t=(1+q*(.101+.083*v))%1;
   return raise(t,.192+.690*v+.053*q*q*v,.0022+.0041*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,charcoalTwill,pad,49,32);
  for(const side of [-1,1]){
   const clip=(u,v)=>{
    const q=2*u-1,t=(1+side*(.197-.369*v)+q*(.021+.007*Math.sin(Math.PI*v)))%1;
    // Only the over strap rises where the leather crosses. At its ends
    // both lengths seat back on the pad instead of floating above it.
    const bridge=side<0?.0045*Math.exp(-((v-.534)**2)/.014):0;
    const room=.0078+.00172*Math.sin(Math.PI*u)+bridge;
    return raise(t,.220+.730*v+.021*q*side*Math.sin(Math.PI*v),room);
   };
   surface(spine,oiledClaret,clip,23,52);
   for(const u of [.108,.888])sew(spine,dye,Array.from({length:53},(_,i)=>clip(u,i/52)),
    {pitch:.0079,length:.0026,width:.00052,lift:-.00086});
   for(const v of [.158,.802]){
    const [x,y,z]=clip(.58,v);
    ball(spine,gold,x,y,z-.00165,.00335,.00372,.00172);
   }
  }
  const fastening=(u,v)=>raise(.50+(u-.50)*(.027+.013*Math.sin(Math.PI*v)),.225+.641*v,.0048+.0031*Math.sin(Math.PI*u));
  surface(spine,oxblood,fastening,18,33);
  for(const v of [.21,.47,.747]){
   const link=(u,k)=>{
    const [x,y,z]=fastening(.14+.71*u,v-.018+.042*k+.013*(u-.5));
    return [x,y,z+.00115+.0022*Math.sin(Math.PI*u)*Math.sin(Math.PI*k)];
   };
   surface(spine,edge,link,13,10);
   const [x,y,z]=link(.67,.59);ball(spine,gold,x,y,z+.0017,.0038,.0045,.0019);
  }
  const belt=(u,v)=>raise(u,.065+.081*v,.0040+.0021*Math.sin(Math.PI*v));
  surface(spine,oxblood,belt,63,11);strip(spine,edge,curve(belt,.864,60),.00155);
 }else if(slot==='shoulders'){
  for(const a of arms){
   const sealSide=a.s<0;
   const lining=(u,v)=>{
    const q=2*u-1,t=q*(1.108+.093*v)+a.s*(.108-.023*v);
    const y=((sealSide?.023:.016)-.059*v-.016*q*q+.010*a.s*q*v)*L;
    const [rx,rz,z,x]=ringAt(a.bicep,y);
    const loft=.0029+(sealSide?.00265:.0020)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+loft)*Math.sin(t),y,z+(rz+loft)*Math.cos(t)];
   };
   surface(a.arm,oxblood,lining,39,24);
   strip(a.arm,edge,curve(lining,.919,43),.0016);
   const guard=(u,v)=>{
    const q=2*u-1,uAt=.51+q*(sealSide?.34:.245)*Math.sin(.51+1.90*v);
    const [x,y,z]=lining(uAt,.096+.759*v-.036*q*q*v);
    const t=(2*uAt-1)*(1.14+.06*v)+a.s*.09;
    const d=.00145+.00250*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
   };
   surface(a.arm,ivory,guard,33,23);
   strip(a.arm,gold,curve(guard,.90,33),.00149);
   if(sealSide){
    const seal=(u,v)=>{
     const theta=u*2*Math.PI,a=.31+.69*v;
     const [x,y,z]=guard(.53+.163*a*Math.cos(theta),.55+.172*a*Math.sin(theta));
     return [x,y,z+.00150+.00115*Math.sin(Math.PI*v)];
    };
    surface(a.arm,edge,seal,32,12);
    strip(a.arm,gold,curve(seal,.869,41),.00095);
    const [x,y,z]=guard(.53,.55);ball(a.arm,gold,x,y,z+.00284,.0048,.0050,.00141);
   }
  }
 }else if(slot==='pants'){
  const rise=(u,v,d=0)=>{
   const t=(u-.5)*2*Math.PI,s=Math.sin(t),c=Math.cos(t);
   const r=1/Math.hypot(s/(b.hip+.008-.010*v),c/(.105*b.depth+.018-.009*v));
   return [(r+d)*s,(-.062+.085*v+.009*c*(1-v))*L,.015+(r+d)*c];
  };
  surface(spine,slate,rise,61,22);
  const weltBand=(u,v)=>rise(u,.775+.167*v,.00112+.00151*Math.sin(Math.PI*v));
  surface(spine,oxblood,weltBand,59,11);
  strip(spine,edge,curve(weltBand,.86,60),.00119);
  for(const [i,l] of legs.entries()){
   const side=i?1:-1,trousers=fit(l.thigh,.009,.011),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(slate,l,L,trousers,shin,{face:finish(0xa5957e,'bone'),rim:oxblood}));
   const reinforcement=(u,v)=>{
    const q=2*u-1,t=side*(.72+.13*v)+q*(.39+.10*Math.sin(Math.PI*v));
    const y=(-.293+.295*v-.023*q*q)*L,[rx,rz,z,x]=ringAt(trousers,y),raise=.0032+.0046*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+raise)*Math.sin(t),y,z+(rz+raise)*Math.cos(t)];
   };
   surface(l.upper,oxblood,reinforcement,27,22);
   for(const u of [.10,.89])strip(l.upper,edge,Array.from({length:26},(_,j)=>reinforcement(u,j/25)),.0016);
   const plate=(u,v)=>{
    const q=2*u-1,[x,y,z]=reinforcement(.50+q*(.33+.08*Math.sin(Math.PI*v)),.23+.56*v);
    return [x,y,z+.0034+.0045*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(l.upper,ivory,plate,25,24);
   strip(l.upper,gold,curve(plate,.896,34),.00147);

  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.foot,dark,[row(-.071,.049,.106,.052),row(-.060,.052,.109,.052),row(-.051,.051,.108,.052)]);
   const leather=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.052-.015*v)*Math.sin(t)*(.934+.066*f)+side*.0079*f**5*(1-.54*v),-.053+.078*v+.008*c*c*v,.052+(.107-.045*v)*c];
   };
   surface(l.foot,oxblood,leather,49,27);
   strip(l.foot,edge,curve(leather,.078,49),.00193);
   const toe=(u,v)=>{
    const q=2*u-1,[x,y,z]=leather(.50+.196*q,.044+(.344-.10*q*q)*v);
    return [x,y+.0026+.0038*Math.sin(Math.PI*v),z+.0028*Math.cos(.51*Math.PI*q)];
   };
   surface(l.foot,ivory,toe,38,19);strip(l.foot,gold,curve(toe,.87,45),.00144);
   const gaiter=(u,v)=>{
    const a=(u-.5)*2*Math.PI,c=Math.cos(a),y=(-.414+.204*v+.007*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const d=.0091+.0027*Math.sin(8*a+15*v)*(1-v)**2;
    return [x+(rx+d)*Math.sin(a),y,z+(rz+d)*c];
   };
   surface(l.lower,oxblood,gaiter,44,28);
   strip(l.lower,edge,curve(gaiter,.935,50),.00158);
   const splint=(u,v)=>{
    const q=2*u-1,[x,y,z]=gaiter(.50+q*(.188-.029*v)*Math.sin(.50+1.81*v),.116+.735*v-.046*q*q*v);
    return [x,y,z+.0036+.0054*(1-q*q)*Math.sin(Math.PI*v)];
   };
   surface(l.lower,ivory,splint,34,24);
   for(const u of [.145,.84])strip(l.lower,edge,Array.from({length:29},(_,j)=>splint(u,j/28)),.00142);
   for(const v of [.20,.73]){
    const [x,y,z]=splint(.62,v);ball(l.lower,gold,x,y,z+.004,.0034,.0039,.00195);
   }
  }
 }else if(slot==='robe'){
  // Court coat: the open collar and embroidered silk stole carry the
  // rank marks. Metal hardware is confined to the clasp and cuff.
  const satin=finish(0xa68d68,'silk'),shadowWeft=finish(0x765343,'silk'),thread=material(0xd0ac79,.88);
  const cut=fittedFieldShell(L,b,pattern,.30,{chestBridge:true});
  const claret=finish(0x693b47,'velvet'),fawn=finish(0xa99072,'silk'),charcoal=finish(0x403640,'wool');
  const offset=(u,v,room)=>{
   const t=(u-.5)*2*Math.PI,[x,y,z]=cut(u,v);
   return [x+room*Math.sin(t),y,z+room*Math.cos(t)];
  };
  const track=(fn,u,n=34)=>Array.from({length:n},(_,i)=>fn(u,i/(n-1)));
  const embroidery=(parent,path)=>sew(parent,thread,path,{pitch:.0078,length:.00265,width:.00052,lift:.00117});
  for(const [a,z] of [[0,.25],[.25,.50],[.50,.77],[.77,1]])surface(spine,slate,(u,v)=>cut(a+(z-a)*u,v),25,33);
  const collar=(u,v)=>{
   const t=.287+(2*Math.PI-.574)*u,c=Math.cos(t),back=Math.max(0,-c);
   const [x,y,z]=cut((.5+t/(2*Math.PI))%1,.982-.005*v);
   const inset=(.104+.113*back)*v;
   const roll=(.010+.019*back)*Math.sin(Math.PI*v*.78),gorge=.003*Math.sin(Math.PI*u)*v;
   return [x*(1-inset),y+(roll-gorge)*L,.015+(z-.015)*(1-inset)];
  };
  surface(spine,claret,collar,55,19);
  const collarFacing=(u,v)=>{const [x,y,z]=collar(u,.84+.155*v);return [x,y+.00085,z];};
  surface(spine,shadowWeft,collarFacing,54,9);embroidery(spine,curve(collarFacing,.73,56));
  // Deep velvet side panels taper into the waist. The back opens as a
  // central pleat while the shoulder silk stays anchored at the neck.
  for(const side of [-1,1]){
   const rib=(u,v)=>{
    const q=2*u-1,center=.5+side*(.205+.063*v);
    const t=center+q*(.041+.061*Math.sin(Math.PI*v*.88));
    return offset(t,.151+.771*v+.030*q*side,.0025+.0038*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,claret,rib,31,35);
   for(const u of [.081,.912])embroidery(spine,track(rib,u,42));
  }
  const crest=(u,v)=>{
   const q=2*u-1,t=(1+q*(.149+.043*v))%1;
   const drop=.385-.096*q*q;
   const folds=.0047*Math.sin(11.2*q+v*4.6)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return offset(t,.972-drop*v,.0038+.0053*v*v+folds);
  };
  surface(spine,claret,crest,49,28);
  const rim=(u,v)=>{
   const q=2*u-1,theta=Math.PI+q*(.149+.043)*2*Math.PI;
   const [x,y,z]=crest(u,.895+.102*v);
   return [x+.0017*Math.sin(theta),y,z+.0017*Math.cos(theta)];
  };
  surface(spine,fawn,rim,49,10);
  embroidery(spine,curve(rim,.869,57));
  const stole=(u,v)=>{
   const q=2*u-1,centre=.532+.109*v+.027*Math.sin(Math.PI*v);
   const width=.021+.067*Math.sin(Math.PI*v)**.91+.019*v;
   const influence=Math.sin(Math.PI*v)**.72;
   const fall=.0045*Math.exp(-((q+.37-.24*v)**2)/.093)*influence;
   const tuck=-.00145*Math.exp(-((q-.17+.10*v)**2)/.051)*influence;
   const fold=.0019*Math.cos(12.1*q+4.4*v)*Math.sin(Math.PI*u)*influence;
   const ease=Math.max(.0036+.0026*influence,.0043+.0028*influence+fall+fold+tuck);
   return offset(centre+q*width,.102+.838*v-.058*q*v*(1-v),ease);
  };
  const courtSash=new T.Group();courtSash.name='tensioned court silk';spine.add(courtSash);
  surface(courtSash,satin,stole,42,39);
  const selvage=(u,v)=>{
   const [x,y,z]=stole(.067+.132*u,.107+.824*v);
   return [x,y,z+.0016+.0013*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(courtSash,shadowWeft,selvage,16,37);
  for(const u of [.097,.921])embroidery(courtSash,track(stole,u,49));
  // The two repeat motifs are embroidered into the broad fall, not
  // rigid bright medallions stuck on top. Narrow silk beside the
  // fastening folds under a real clasp.
  const icon=[[.17,.32],[.28,.65],[.50,.88],[.72,.65],[.83,.32],[.50,.10],[.17,.32]];
  const rankThread=material(0x795447,.91);
  const rank=(trace)=>sew(courtSash,rankThread,trace,{pitch:.0049,length:.0026,width:.00059,lift:.00103});
  for(const centre of [.39,.60]){
   const badge=(u,v)=>stole(.245+.60*u,centre+.154*(v-.50));
   rank(icon.map(([u,v])=>badge(u,v)));
   rank([[.28,.42],[.50,.70],[.72,.42],[.50,.26],[.28,.42]].map(([u,v])=>badge(u,v)));
  }
  const [,sill]=stole(.52,.055),[,claspHeight]=stole(.56,.845);
  clothFrames.push(hangStole(courtSash,sill,claspHeight,L));
  const [x,y,z]=stole(.56,.845);
  ball(spine,edge,x,y,z+.00177,.0070,.0080,.0029);
  ball(spine,gold,x,y,z+.0044,.0039,.0048,.0019);
  const bind=(u,v)=>offset(u,.061+.083*v,.0043+.0021*Math.sin(Math.PI*v));
  surface(spine,oxblood,bind,66,10);strip(spine,edge,curve(bind,.91,53),.0016);
  for(const [i,l] of legs.entries()){
   const side=i?1:-1,thigh=fit(l.thigh,.010,.011),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(slate,l,L,thigh,shin));
   for(const back of [false,true]){
    const base=fieldTail(L,b,l,side,back,cut,.404,.557);
    const z=back?-1:1;
    const panel=(u,v)=>{
     const q=2*u-1,[x,y,d]=base(.5+(u-.5)*(1-(back?.040:.093)*v),v);
     const turn=.0065*Math.exp(-((q-.27*side+.14*v)**2)/.102)*Math.sin(Math.PI*v);
     return [x+side*.008*v*v,y+(.018+.032*q*side)*v*v*L,d+z*turn];
    };
    const cloth=follow(l.upper,side,back,back?.72:.79,thigh);
    surface(cloth,back?charcoal:claret,panel,46,33);
    const piping=(u,v)=>{
     const [x,y,d]=panel(u,.916+.082*v);
     return [x,y,d+z*(.0017+.0009*Math.sin(Math.PI*v))];
    };
    surface(cloth,fawn,piping,46,9);
    embroidery(cloth,curve(piping,.87,58));
    if(back)embroidery(cloth,track(panel,side<0?.31:.69,40));
   }
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const tube=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true});
   const cuff=(u,v)=>tube(u,.107+.68*v);
   surface(a.fore,oxblood,cuff,38,21);
   for(const v of [.137,.922])strip(a.fore,edge,curve(cuff,v,45),.0016);
   const cabochon=(u,v)=>{
    const q=2*u-1,[x,y,z]=cuff(.51+q*(.164-.037*v)*Math.sin(.43+2.24*v),.126+.73*v);
    return [x,y,z+.0034+.0046*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,ivory,cabochon,25,24);
   for(const v of [.137,.862])strip(a.fore,edge,curve(cabochon,v,29),.00137);
   const [x,y,z]=cabochon(.52,.63);
   ball(a.fore,gold,x,y,z+.0027,.0043,.0052,.0026);
  }
 }
}


let hingedFiligree;
function tribunalWeave(){
 if(!hingedFiligree){
  const w=180,h=256,rgba=new Uint8Array(w*h*4);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const u=(i+.5)/w,v=(j+.5)/h,side=Math.min(u,1-u),band=(v*8.0)%1,q=Math.abs(u-.5);
   const vine=.064+.058*Math.sin(Math.PI*2*band),vein=Math.abs(q-vine)<.007;
   const blade=(q-vine)*Math.sign(Math.cos(2*Math.PI*band));
   const filament=blade>.002&&blade<(.071+.027*Math.cos(7*band))&&Math.abs(band-.43-blade*.99)<.11+.026*blade;
   const frame=side>.070&&side<.082||side>.093&&side<.105;
   const tendril=(vein||filament)&&side>.30;
   const values=tendril?[169,125,122]:frame?[151,111,111]:[105,64,80];
   const grain=.934+.047*Math.cos(i*1.54)+.019*Math.cos(j*1.75);
   const at=(j*w+i)*4;for(let c=0;c<3;c++)rgba[at+c]=Math.round(values[c]*grain);rgba[at+3]=255;
  }
  hingedFiligree=new T.DataTexture(rgba,w,h);
  hingedFiligree.colorSpace=T.SRGBColorSpace;hingedFiligree.generateMipmaps=true;
  hingedFiligree.minFilter=T.LinearMipmapLinearFilter;hingedFiligree.magFilter=T.LinearFilter;hingedFiligree.needsUpdate=true;
 }
 const material=finish(0xffffff,'silk');material.map=hingedFiligree;material.userData.surfaceUV=true;return material;
}

export function fitTribunal(slot,{spine,b,L,arms,legs,kit,pattern,clothFrames},{loft,row,fit,surface,strip,ball,material,follow}){
 const flax=finish(0x9c9386,'linen'),bleach=finish(0xa99e89,'wool'),ox=finish(0x693d4a,'velvet');
 const binding=finish(0x514043,'hide'),bronze=finish(0xad9167,'bronze'),pale=finish(0xab927d,'bone');
 const silk=finish(0x744c54,'silk'),thread=material(0xc4ad8e,.81,.12);
 const curve=(p,n=39)=>Array.from({length:n},(_,i)=>p(i/(n-1)));
 const line=(p,u,n)=>curve(v=>p(u,v),n),edge=(p,v,n)=>curve(u=>p(u,v),n);
 const stitch=(p,path)=>sew(p,thread,path,{pitch:.008,length:.00255,width:.00057,lift:.00115});
 const coat=fittedFieldShell(L,b,pattern,.247,{chestBridge:true});
 const atop=(u,v,lift=0)=>{const t=(u-.5)*2*Math.PI,[x,y,z]=coat(u,v);return[x+lift*Math.sin(t),y,z+lift*Math.cos(t)];};
 const trouser=l=>fit(l.thigh,.008,.010);
 const shin=l=>kit.boots==='ivory-arbiter-boots-1'?
  [row(-.406*L,.031,.039),row(-.317*L,.039,.045),row(-.236*L,.049,.054),row(.011*L,b.leg*.60,.059,.014)]:fit(l.shin,.007,.009);
 if(slot==='pants'){
  const hip=(u,v)=>{
   const t=(u-.5)*2*Math.PI,s=Math.sin(t),c=Math.cos(t);
   const r=1/Math.hypot(s/(b.hip+.010-.006*v),c/(.109*b.depth+.014-.006*v));
   return [r*s,(-.105+.144*v+.017*c*(1-v)**2)*L,.014+r*c];
  };
  surface(spine,bleach,hip,55,26);stitch(spine,edge(hip,.891,59));
  for(const [i,l] of legs.entries()){
   const th=trouser(l);clothFrames.push(fitTrouserLeg(bleach,l,L,th,shin(l)));
   const seam=(u,v)=>{
    const t=(i?1:-1)*(1.46+.14*v)+.17*(u-.50),y=(-.39+.406*v)*L,[rx,rz,z,x]=ringAt(th,y);
    const lift=.0024+.00121*Math.sin(Math.PI*u);
    return [x+(rx+lift)*Math.sin(t),y,z+(rz+lift)*Math.cos(t)];
   };
   surface(l.upper,silk,seam,11,35);stitch(l.upper,line(seam,.47,48));
  }
  return;
 }
 if(slot==='shoulders'){
  const own=kit.robe==='ivory-arbiter-robe-1'||kit.body==='ivory-arbiter-body-1';
  for(const a of arms){
   const cap=(u,v,lift=0)=>{
    const q=2*u-1,t=(1.19-.52*v)*q+a.s*(.721-.43*v),run=.011+.157*v+.020*q*q;
    const y=(.024-.487*run)*L,[rx,rz,z,x]=ringAt(a.bicep,y);
    const sl=sleevePanels(run,b,L,a,'fitted-linen'),h=lift+.0051+.0031*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+((own?sl.ux:rx)+h)*Math.sin(t),y+crownSlope(run,Math.sin(t)*a.s,L,own),
     z+((own?sl.uz:rz)+h)*Math.cos(t)];
   };
   surface(a.arm,ox,cap,35,25);
   const inset=(u,v)=>cap(.11+.78*u,.121+.706*v,.0011+.0019*Math.sin(Math.PI*u));
   surface(a.arm,pale,inset,25,21);stitch(a.arm,edge(inset,.863));
   for(const u of [.128,.885])stitch(a.arm,line(inset,u,33));
  }
  return;
 }
 if(slot==='gloves'){
  for(const a of arms){
   const cuff=(u,v,lift=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.213+.053*v+.009*c*v*v)*L;
    const [rx,rz,z,x]=ringAt(a.forearm,y),s=.0071+lift+.0013*Math.sin(8*t+6*v)*Math.sin(Math.PI*v);
    return [x+(rx+s)*Math.sin(t),y,z+(rz+s)*c];
   };
   surface(a.fore,binding,(u,v)=>cuff(u,v),43,24);
   const tape=(u,v)=>cuff((u+.075*a.s*v+1)%1,.718+.257*v,.00146+.00141*Math.sin(Math.PI*v));
   surface(a.fore,silk,tape,47,12);stitch(a.fore,edge(tape,.82,53));
   for(const n of [0,1,2]){
    const seam=v=>cuff(.39+.104*n+.019*Math.sin(Math.PI*v),.115+.571*v,.00129);
    strip(a.fore,pale,curve(seam,28),.00081);
   }
  }
  return;
 }
 if(slot==='boots'){
  const soft=finish(0x4e4444,'hide'),sole=finish(0x2d2a2b,'hide');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   const foot=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),toe=Math.max(0,c);
    return [(.051-.014*v)*Math.sin(t)*(1-.115*Math.max(0,-c))+side*.0065*toe**3*(1-v),
     -.055+.082*v+.006*c*c*v,.052+(.103-.059*v)*c-.019*v*v];
   };
   loft(l.foot,sole,[row(-.070,.049,.102,.050),row(-.062,.053,.105,.050),row(-.054,.052,.104,.050)]);
   surface(l.foot,soft,foot,51,30);
   strip(l.foot,binding,edge(foot,.118,53),.00164);stitch(l.foot,edge(foot,.144,58));
   const shaft=(u,v,lift=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.418+.203*v+.015*c*v**3)*L,[rx,rz,z,x]=ringAt(l.shin,y);
    const hill=.0081+lift+.00169*Math.sin(8*t-11*v)*Math.sin(Math.PI*v)*(1-v);
    return [x+(rx+hill)*Math.sin(t),y,z+(rz+hill)*c];
   };
   surface(l.lower,soft,(u,v)=>shaft(u,v),50,29);
   clothFrames.push(fitAnkleGusset(l,soft,u=>foot(u,.952),u=>shaft(u,.124)));
   const cuff=(u,v)=>shaft(u,.849+.143*v,.00211+.00186*Math.sin(Math.PI*v));
   surface(l.lower,binding,cuff,49,12);stitch(l.lower,edge(cuff,.844,51));
   const facing=(u,v)=>shaft(.501+(u-.5)*(.266-.071*v),.16+.597*v,.00164);
   surface(l.lower,silk,facing,23,26);
   for(const u of [.084,.923])stitch(l.lower,line(facing,u,40));
   for(const v of [.23,.429,.629,.829]){
    const [x,y,z]=facing(.65,v);ball(l.lower,bronze,x,y,z+.0027,.0037,.0034,.0018);
   }
  }
  return;
 }
 const robe=slot==='robe';
 surface(spine,flax,coat,64,40);
 for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,flax,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true,compression:true}));
 const bib=(u,v,d=0)=>{
  const q=2*u-1,width=(robe?.149:.110)+.032*Math.sin(Math.PI*v)-.046*v;
  return atop(.5+.029*v+q*width,.121+.804*v+.024*q*v,.0046+d+.0032*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
 };
 surface(spine,robe?tribunalWeave():bleach,(u,v)=>bib(u,v),46,37);
 for(const u of [.065,.935])stitch(spine,line(bib,u,54));
 for(const side of [-1,1]){
  const k=side<0?.21:.78;
  const rail=(u,v)=>bib(k+.027*u+.035*Math.sin(Math.PI*v),.151+.796*v,.00146);
  surface(spine,robe?bleach:ox,rail,10,34);stitch(spine,line(rail,.689,38));
 }
 const collar=(u,v)=>{
  const t=.38+(2*Math.PI-.76)*u,rear=Math.max(0,-Math.cos(t));
  const [x,y,z]=coat((.5+t/(2*Math.PI))%1,.996-.018*v),roll=Math.sin(Math.PI*v*.62);
  const draw=(.079+.145*rear)*v;
  return [x*(1-draw),y+(.012+.027*rear)*L*roll,.017+(z-.017)*(1-draw)];
 };
 surface(spine,ox,collar,55,22);stitch(spine,edge(collar,.852,63));
 const rolled=(u,v)=>{
  const a=.38+u*(2*Math.PI-.76),[x,y,z]=collar(.033+.934*u,.549+.432*v),r=.00139+.00295*Math.sin(Math.PI*v);
  return [x+r*Math.sin(a),y+.0011*Math.sin(Math.PI*v),z+r*Math.cos(a)];
 };
 surface(spine,silk,rolled,52,13);stitch(spine,edge(rolled,.857,58));

 for(const v of [.30,.44,.58,.72]){
  const [x,y,z]=bib(.58,v,.00224);
  ball(spine,bronze,x,y,z+.00145,.0039,.0046,.0019);
 }
 const belt=(u,v)=>atop(u,.052+.078*v+.014*Math.cos((u-.5)*2*Math.PI),.00293+.00224*Math.sin(Math.PI*v));
 surface(spine,binding,belt,60,12);stitch(spine,edge(belt,.825,61));
 if(!robe)return;
 for(const [i,l] of legs.entries()){
  const s=i?1:-1,th=trouser(l);
  clothFrames.push(fitTrouserLeg(bleach,l,L,th,shin(l)));
  for(const rear of [true,false]){
   const z=rear?-1:1,hinge=follow(l.upper,s,rear,rear?.65:.79,th);
   const cut=fieldTail(L,b,l,s,rear,coat,rear?.551:.491,rear?.597:.540);
   const drape=(u,v,d=0)=>{
    const q=2*u-1,[x,y,p]=cut(.5+(u-.5)*(1-.042*v),v);
    const folds=(.0068*Math.sin(20.1*u-2.7*v)+.0027*Math.sin(33.4*u+5*v))*Math.sin(Math.PI*u)*Math.sin(Math.PI*v*.83);
    return [x+.008*s*v*v,y+(.018+.033*q*q)*L*v*v,p+z*(folds+.014*Math.sin(Math.PI*v*.88)+d)];
   };
   surface(hinge,rear?finish(0x898475,'linen'):bleach,(u,v)=>drape(u,v),54,39);
   const vent=(u,v)=>drape((s<0?.843:.158)+(u-.5)*(.065+.08*v),.128+.807*v,.00235+.00104*Math.sin(Math.PI*u));
   surface(hinge,ox,vent,22,41);stitch(hinge,line(vent,s<0?.81:.19,49));
   if(!rear&&s>0){
    const pleatFacing=(u,v)=>drape(.087+.235*u+.031*Math.sin(Math.PI*v),.151+.794*v,.00191+.0023*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
    surface(hinge,tribunalWeave(),pleatFacing,28,39);stitch(hinge,line(pleatFacing,.871,47));
   }
   const hem=(u,v)=>drape(u,.943+.054*v,.00242);
   surface(hinge,silk,hem,49,9);stitch(hinge,edge(hem,.812,54));
  }
 }
}
