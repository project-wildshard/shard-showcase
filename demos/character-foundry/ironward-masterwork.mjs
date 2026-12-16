import {finish} from './garment-finish.mjs';

// The bastion masterwork uses a fitted, bevelled rib cage with three
// articulated waist bands. Engraving follows the curved panel in its
// local coordinates rather than floating on the wearer.
export function fitBastion(slot,{spine,b,L,trunk,arms,legs,kit},{loft,row,fit,surface,strip,ball,material,follow}){
 const steel=finish(0x565e65,'steel'),iron=finish(0x353e45,'steel'),edge=finish(0x937b56,'steel');
 const oxblood=finish(0x54392f,'linen'),suede=finish(0x3e3630,'hide');
 const brass=material(0xc39b66,.49,.56),dark=material(0x262728,.84);
 const along=(f,v,n=42)=>Array.from({length:n},(_,i)=>f(i/(n-1),v));
 const across=(f,u,n=24)=>Array.from({length:n},(_,i)=>f(u,i/(n-1)));
 if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,suede,fit(a.forearm.slice(0,-1),.010,.013));
   const scallop=(u,v)=>{
    const q=2*u-1,t=q*1.73,r=b.arm*.59+.016+.023*v;
    return [r*Math.sin(t),(-.228+.162*v+.013*q*q*(1-v))*L,.006+(.044+.025*v)*Math.cos(t)];
   };
   surface(a.fore,steel,scallop,28,23);
   for(const v of [.070,.906])strip(a.fore,edge,along(scallop,v,33),.00315);
   for(const u of [.15,.50,.85])strip(a.fore,iron,across(scallop,u),.0030);
   const raised=(u,v)=>{
    const [x,y,z]=scallop(.50+(u-.5)*(.45-.18*v),.18+.63*v);
    return [x,y,z+.008+.009*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,iron,raised,19,20);
   strip(a.fore,brass,across(raised,.51),.00255);
   const glove=(u,v)=>{
    const q=2*u-1;
    return [q*(.033-.009*v),(-.033-.053*v+.009*a.s*q)*L,.021+.009*Math.sin(Math.PI*u)];
   };
   surface(a.hand,suede,glove,26,16);
   for(let i=0;i<4;i++)for(let j=0;j<2;j++){
    const knuckle=(u,v)=>{
     const [x,y,z]=glove(.14+.24*i+(u-.5)*.19,.20+.36*j+.305*v);
     return [x,y,z+.003+.006*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
    };
    surface(a.hand,j?iron:steel,knuckle,10,11);
    strip(a.hand,edge,along(knuckle,.91,15),.00165);
   }
  }
  return;
 }
 if(slot==='boots'){
  for(const l of legs){
   loft(l.foot,suede,[row(-.071,.052,.112,.053),row(-.062,.055,.114,.054),row(-.049,.054,.110,.053)]);
   loft(l.foot,oxblood,[row(-.054,.053,.109,.053),row(-.029,.051,.101,.051),row(.010,.044,.078,.031),row(.044,.039,.049,.007)]);
   loft(l.lower,suede,[row(-.399*L,.044,.052,.002),row(-.337*L,.047,.057,.004),row(-.256*L,.056,.067,.006),row(-.205*L,.061,.073,.007)]);
   const greave=(u,v)=>{
    const q=2*u-1,t=q*1.61,r=.052+.018*v;
    const crest=.011*Math.max(0,1-Math.abs(q)*3.9)*Math.sin(Math.PI*v);
    return [r*Math.sin(t),(-.386+.197*v+.033*v*v*Math.cos(t))*L,.005+(.057+.024*v+crest)*Math.cos(t)];
   };
   surface(l.lower,steel,greave,34,25);
   for(const u of [.075,.927])strip(l.lower,iron,across(greave,u),.0041);
   strip(l.lower,edge,across(greave,.50),.0031);
   for(const v of [.13,.871])strip(l.lower,edge,along(greave,v,36),.0032);
   for(let j=0;j<4;j++){
    const plate=(u,v)=>{
     const q=2*u-1,t=q*1.29,sup=.006*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     const r=.054-.004*j;
     return [r*Math.sin(t),-.039+.012*j+.018*v+.011*Math.cos(t)+sup,
      .052+(.110-.019*j-.031*v)*Math.cos(t)];
    };
    surface(l.foot,j%2?iron:steel,plate,33,15);
    strip(l.foot,edge,along(plate,.91,37),.0021);
   }
  }
  return;
 }
 if(slot==='robe'){
  loft(spine,oxblood,fit(trunk.slice(0,-1),.024,.024));
  const top=(u,v)=>{
   const a=(u-.5)*Math.PI*2,r=b.waist+.038+.050*Math.sin(2.22*v);
   const flap=.008*Math.sin(13*a+5*v)*Math.sin(Math.PI*v),front=Math.max(0,Math.cos(a));
   return [(r+flap)*Math.sin(a),(-.092+.427*v-.058*front**3*v**4)*L,
    .015+(.149+.010*v+flap)*Math.cos(a)];
  };
  surface(spine,oxblood,top,60,29);
  for(const s of [-1,1]){
   const lapel=(u,v)=>{
    const [x,y,z]=top(.50+s*(.034+.177*v)+(u-.5)*(.051+.069*v),.24+.75*v);
    return [x,y,z+.009+.011*Math.sin(u*Math.PI)];
   };
   surface(spine,suede,lapel,22,24);
   strip(spine,edge,across(lapel,s<0?.77:.23),.0027);
   const [x,y,z]=lapel(.52,.79);ball(spine,brass,x,y,z+.007,.0071,.0091,.0041);
  }
  const roll=(u,v)=>{
   const a=(u-.5)*Math.PI*2,c=Math.cos(a);
   return [(.065+.062*v)*Math.sin(a),(.380-.066*v-.053*Math.max(0,c)*v)*L,.013+(.055+.061*v)*c];
  };
  surface(spine,suede,roll,51,19);
  strip(spine,edge,along(roll,.087),.00305);
  for(const v of [.05,.132,.946])strip(spine,suede,along(top,v,52),.0041);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,oxblood,fit(l.thigh,.014,.015));
   loft(l.lower,oxblood,kit.boots?.startsWith('ironward-boots')?
    [row(-.399*L,.039,.044),row(-.290*L,.044,.052),row(-.207*L,.051,.059),row(.019*L,b.leg*.57,.064,.011)]:fit(l.shin,.010,.010));
   for(const back of [false,true]){
    const panel=follow(l.upper,s,back),z=back?-1:1;
    const skirt=(u,v)=>{
     const q=2*u-1,t=s*.71+q*(.89+.21*v),ruffle=.009*Math.sin(12*t+5*v)*Math.sin(v*Math.PI);
     const slit=.070*Math.sin(Math.PI*u)*v**6;
     return [(.128+.065*v+ruffle)*Math.sin(t)+s*.015*v,(.066-(back?.545:.424)*v+slit+.037*q*s*v)*L,
      z*(.148+.062*v+ruffle)*Math.cos(t)];
    };
    surface(panel,back?suede:oxblood,skirt,46,29);
    for(const v of [.112,.874,.972])strip(panel,v>.94?edge:suede,along(skirt,v),v>.94?.0028:.0039);
    for(const u of [.09,.91])strip(panel,suede,across(skirt,u),.0035);
    if(!back){
     const crest=(u,v)=>{
      const [x,y,z0]=skirt(.40+(u-.5)*(.27-.10*v),.44+.25*v);
      return [x,y,z0+.006];
     };
     strip(panel,edge,along(crest,.78),.0022);
     for(const u of [.22,.51,.78])strip(panel,edge,across(crest,u),.00185);
    }
   }
  }
  return;
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const lining=(u,v)=>{
    const t=(2*u-1)*1.79;
    const r=b.arm*1.44+.029+.012*Math.sin(v*Math.PI);
    return [a.s*.016+r*Math.sin(t),(.083-.171*v-.023*Math.sin(t)**2)*L,(.085+.012*v)*Math.cos(t)];
   };
   surface(a.arm,suede,lining,38,24);
   for(let n=0;n<4;n++){
    const cap=(u,v)=>{
     const q=2*u-1,t=q*1.76-.018*n,r=b.arm*1.38+.037-.006*n+.013*Math.sin(v*Math.PI);
     const bevel=.013*Math.cos(q*Math.PI*.49)*Math.sin(Math.PI*v);
     return [a.s*(.014+.026*v)+(r+bevel)*Math.sin(t),(.100-.047*n-.052*v-.031*q*q+.019*Math.cos(q*Math.PI*.5))*L,
      (.091+.002*n+bevel)*Math.cos(t)];
    };
    surface(a.arm,n===2?iron:steel,cap,34,21);
    strip(a.arm,edge,along(cap,.86,32),.0030);
    // Roll the plate back toward the padding: no paper-thin silhouette.
    surface(a.arm,iron,(u,v)=>{const [x,y,z]=cap(u,1);return [x*(1-.048*v),y+.005*v,z*(1-.096*v)];},35,7);
    for(const u of [.23,.77]){
     const [x,y,z]=cap(u,.61);ball(a.arm,brass,x,y,z+.005,.0046,.0052,.0030);
    }
   }
   const escutcheon=(u,v)=>{
    const [x,y,z]=lining(.47+(u-.5)*(.46-.14*v),.24+.49*v);
    return [x,y+.019,z+.041+.008*Math.sin(Math.PI*u)];
   };
   surface(a.arm,iron,escutcheon,26,20);
   strip(a.arm,edge,along(escutcheon,.88,28),.0022);
   for(const u of [.16,.84])strip(a.arm,brass,across(escutcheon,u),.0023);
  }
  return;
 }
 if(slot==='pants'){
  loft(spine,oxblood,[row(-.062*L,b.hip+.031,.120),row(-.029*L,b.hip+.037,.126),row(.024*L,b.waist+.039,.113)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,suede,fit(l.thigh,.014,.016));
   loft(l.lower,oxblood,kit.boots?.startsWith('ironward-boots')?
    [row(-.397*L,.035,.043),row(-.282*L,.047,.051),row(-.188*L,.050,.055),row(.016*L,b.leg*.58,.061,.011)]:fit(l.shin,.012,.012));
   const cuisse=(u,v)=>{
    const q=2*u-1,t=s*.37+q*(.89+.076*v),r=b.leg*(.72+.320*v)+.031;
    const ridge=.011*Math.cos(q*Math.PI*.5)*Math.sin(Math.PI*v);
    return [(r+ridge)*Math.sin(t),(-.345+.370*v+.041*q*q+(narrow(t)*.022))*L,
     .019+(.085+.045*v+ridge)*Math.cos(t)];
   };
   surface(l.upper,steel,cuisse,37,25);
   for(const u of [.074,.917])strip(l.upper,edge,across(cuisse,u),.0045);
   for(const v of [.076,.879])strip(l.upper,iron,along(cuisse,v,34),.0050);
   const flank=(u,v)=>{
    const q=2*u-1,t=s*(.79+.12*v)+q*.47,r=b.leg*(.78+.285*v)+.036;
    return [r*Math.sin(t),(-.275+.312*v+.033*q*q)*L,.009+(.106+.027*v)*Math.cos(t)];
   };
   surface(l.upper,iron,flank,28,19);
   for(const v of [.173,.756]){
    const [x,y,z]=flank(.50,v);ball(l.upper,brass,x,y,z+.006,.0060,.0054,.0036);
   }
   const cup=(u,v)=>{
    const q=2*u-1,t=q*1.45,r=.061+.020*Math.sin(Math.PI*v);
    return [r*Math.sin(t),(.049-.156*v-.027*q*q)*L,.012+(r+.025*Math.sin(Math.PI*v)+.012)*Math.cos(t)];
   };
   surface(l.lower,steel,cup,31,24);
   for(const v of [.094,.899])strip(l.lower,edge,along(cup,v,36),.0038);
   strip(l.lower,iron,across(cup,.50),.0048);
  }
  return;
 }
 function narrow(t){return Math.sin(t)**2;}
 loft(spine,suede,fit(trunk.slice(0,-1),.017,.023));
 const breast=(u,v)=>{
  const q=2*u-1,t=q*1.40,d=Math.abs(q);
  const side=b.waist+.031+.056*Math.sin(v*1.94);
  const crest=(1-d)**5*.021*Math.sin(Math.PI*v)**.5,rib=.0045*Math.cos(7.5*t+v*3)*Math.sin(Math.PI*v)**.78;
  const top=.340-.051*Math.exp(-((q/.27)**2))-.030*d**3;
  const bottom=.024+.033*d*d-.014*Math.cos(3*q);
  return [(side+rib)*Math.sin(t),(bottom+(top-bottom)*v)*L,.024+(.141+.024*Math.sin(v*2.45)+rib)*Math.cos(t)+crest];
 };
 surface(spine,steel,breast,54,29);
 for(const end of [0,1])surface(spine,iron,(u,v)=>{
  const [x,y,z]=breast(u,end);return [x*(1-.012*v),y+(end===0?.009:-.009)*v,z-.026*v];
 },54,8);
 for(const v of [.020,.966])strip(spine,edge,along(breast,v),.0039);
 for(const u of [.022,.979])strip(spine,iron,across(breast,u),.0064);
 for(const side of [-1,1]){
  const shell=(u,v)=>{
   const t=side*(.97+.23*v)+(2*u-1)*.46,r=b.waist+.050+.031*Math.sin(v*Math.PI*.80);
   return [r*Math.sin(t),(.021+.273*v+.027*Math.cos(t))*L,.012+(.116+.020*v)*Math.cos(t)];
  };
  surface(spine,iron,shell,34,23);
  for(const v of [.082,.907])strip(spine,edge,along(shell,v,28),.00245);
  for(const x of [.15,.35,.64,.83]){
   const [a,y,z]=shell(x,.76);ball(spine,brass,a,y,z+.006,.0056,.0056,.0039);
  }
 }
 for(let band=0;band<3;band++){
  const laminate=(u,v)=>{
   const q=2*u-1,t=q*1.57,r=b.waist+.039+.004*band+.009*v;
   const scallop=.012*(1-Math.cos(5.3*t))*(1-v)**2;
   return [r*Math.sin(t),(-.086+.037*band+.031*v+scallop)*L,.016+(.117+.009*band+.009*Math.sin(v*Math.PI))*Math.cos(t)];
  };
  surface(spine,band===1?iron:steel,laminate,48,15);
  strip(spine,edge,along(laminate,.091),.0032);
  for(const u of [.154,.744]){
   const [x,y,z]=laminate(u,.55);ball(spine,brass,x,y,z+.005,.0046,.0047,.0036);
  }
 }
 const badge=(u,v)=>{
  const q=2*u-1;
  const [x,y,z]=breast(.5+q*.155,.40+.24*v-.057*Math.abs(q)*(1-v));
  return [x,y,z+.007+.008*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
 };
 surface(spine,iron,badge,31,18);
 for(const v of [.07,.937])strip(spine,edge,along(badge,v),.00225);
 for(const u of [.078,.923])strip(spine,edge,across(badge,u),.00225);
 const ornament=(path)=>strip(spine,brass,path.map(([u,v])=>{const [x,y,z]=badge(u,v);return [x,y,z+.004];}),.0026);
 ornament([[.19,.25],[.26,.53],[.37,.43],[.50,.79],[.63,.43],[.74,.53],[.81,.25],[.19,.25]]);
 ornament([[.36,.25],[.42,.40],[.50,.36],[.58,.40],[.64,.25]]);
 loft(spine,oxblood,[row(.276*L,.122,.087,.015),row(.332*L,.089,.072,.012),row(.376*L,.066,.056,.011)]);
 loft(spine,edge,[row(.366*L,.072,.061,.011),row(.374*L,.069,.059,.011)]);
 for(const a of arms){
  const cut=fit(a.bicep.slice(0,-1),.013,.013);
  cut[0]=row(-.212*L,b.arm*.90,.051);
  cut[1]=row(-.195*L,b.arm*.95,.055);
  loft(a.arm,oxblood,cut);
  for(const side of [-1,1])strip(a.arm,dark,[[side*.033,-.202*L,.046],[side*.042,-.13*L,.069],[side*.037,-.044*L,.068]],.0020);
  loft(a.arm,suede,[row(-.221*L,b.arm*.91,.053),row(-.204*L,b.arm*.98,.057)]);
 }
}
