import {finish} from './garment-finish.mjs';

// Layered lacquered steel over a rider's weatherproof textile on the
// Foundry rig. Curved panels and staggered seams are geometry.
export function fitStorm(slot,{spine,b,L,trunk,arms,legs,kit},{loft,row,fit,surface,strip,ball,material,follow}){
 const wool=finish(0x2e3c54,'linen'),steel=finish(0x8b99a9,'steel'),blade=finish(0x536f91,'steel');
 const ink=finish(0x303641,'hide'),azure=finish(0x41667c,'pearl'),metal=material(0xbaa16f,.47,.54);
 const edge=(f,v,n=28)=>Array.from({length:n},(_,j)=>f(j/(n-1),v));
 const line=(f,u,n=24)=>Array.from({length:n},(_,j)=>f(u,j/(n-1)));
 if(slot==='body'){
  loft(spine,wool,fit(trunk.slice(0,-1),.021,.022));
  const shirt=(u,v)=>{
   const q=2*u-1,t=q*1.60,r=b.waist+.039+.061*Math.sin(2.28*v);
   const channel=.006*Math.sin(t*13+v*2)*Math.sin(v*Math.PI);
   return [(r+channel)*Math.sin(t),(-.085+.426*v-.044*v**8*(1-q*q))*L,.021+(.152+.010*v+channel)*Math.cos(t)];
  };
  surface(spine,ink,shirt,48,29);
  for(const side of [-1,1])for(let j=0;j<7;j++){
   const plate=(u,v)=>{
    const q=2*u-1,k=.44-j*.013;
    const [x,y,z]=shirt(.50+side*(.045+k*v)+(u-.5)*.098*j/7,.13+.106*j+.112*u-.075*v+.013*Math.sin(Math.PI*v));
    const loft=.023+.008*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x,y+L*.005*q*v,z+loft];
   };
   surface(spine,j===5?azure:j%2===0?steel:blade,plate,13,23);
   strip(spine,blade,line(plate,.08),.00225);
   for(const v of [.24,.80]){
    const [x,y,z]=plate(.70,v);ball(spine,metal,x,y,z+.003,.0033,.0040,.0028);
   }
  }
  for(const u of [.455,.545])strip(spine,ink,line(shirt,u),.0053);
  for(const v of [.056,.948])strip(spine,blade,edge(shirt,v),.0045);
  const [x,y,z]=shirt(.50,.49);
  ball(spine,steel,x,y,z+.030,.017,.024,.008);
  strip(spine,azure,[[x-.009,y+.008,z+.042],[x+.003,y+.015,z+.043],[x-.003,y-.001,z+.043],[x+.010,y-.006,z+.042],[x,y-.017,z+.041]],.0021);
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const high=a.s<0?1:.62;
   const inner=(u,v)=>{
    const q=2*u-1,t=q*1.85,r=b.arm*1.46+.014+.016*Math.sin(Math.PI*v);
    return [a.s*.017+r*Math.sin(t),(.081-.139*v-.028*q*q)*L,.076*Math.cos(t)+.004];
   };
   surface(a.arm,ink,inner,32,18);
   for(let j=0;j<3;j++){
    const shell=(u,v)=>{
     const q=2*u-1,t=q*1.82,wide=b.arm*1.30+.023+.019*high-.006*j;
     const bow=.011*Math.sin(Math.PI*v)*Math.cos(t);
     return [a.s*(.008+.025*v*high)+(wide+bow)*Math.sin(t),(.104-.048*j-.052*v-.043*q*q+.044*high*v**2)*L,
      (.082+.009*j+bow)*Math.cos(t)+.007*j];
    };
    surface(a.arm,j===1?blade:steel,shell,34,18);
    strip(a.arm,j===0?steel:blade,edge(shell,.941),.0035);
    strip(a.arm,azure,line(shell,.56),.0019);
    for(const u of [.24,.76]){
     const [x,y,z]=shell(u,.48);ball(a.arm,metal,x,y,z+.005,.0048,.0052,.0030);
    }
   }
  }
 }
 if(slot==='pants'){
  loft(spine,ink,[row(-.067*L,b.hip+.029,.115),row(-.025*L,b.hip+.036,.122),row(.023*L,b.waist+.037,.109)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,wool,fit(l.thigh,.014,.015));
   loft(l.lower,wool,kit.boots==='storm-lancer-boots-0'?
    [row(-.399*L,.037,.044),row(-.322*L,.040,.049),row(-.249*L,.047,.054),row(-.194*L,.052,.061),row(.018*L,b.leg*.56,.063,.012)]:fit(l.shin,.009,.011));
   const pad=(u,v)=>{
    const q=2*u-1,t=s*.56+q*(.58+.19*v),r=b.leg*(.70+.33*v)+.024;
    return [r*Math.sin(t),(-.363+.373*v+.022*q*q)*L,.015+(.082+.039*v)*Math.cos(t)];
   };
   surface(l.upper,ink,pad,31,22);
   for(let j=0;j<4;j++){
    const gate=(u,v)=>{
     const [x,y,z]=pad(.09+.83*u,.12+.204*j+.197*v+.045*Math.sin(Math.PI*u));
     return [x,y,z+.011+.013*Math.sin(u*Math.PI)*Math.sin(v*Math.PI)];
    };
    surface(l.upper,j%2?blade:steel,gate,22,13);
    strip(l.upper,azure,edge(gate,.93),.0021);
    for(const u of [.21,.79]){
     const [x,y,z]=gate(u,.59);ball(l.upper,metal,x,y,z+.004,.004,.004,.0026);
    }
   }
   for(const u of [.052,.94])strip(l.upper,blade,line(pad,u),.0032);
   const patella=(u,v)=>{
    const q=2*u-1,t=q*1.27,r=.057+.012*Math.sin(Math.PI*v);
    return [r*Math.sin(t),(.035-.154*v-.019*q*q)*L,.014+(r+.016)*Math.cos(t)];
   };
   surface(l.lower,blade,patella,28,18);
   strip(l.lower,steel,edge(patella,.85),.0031);
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,wool,fit(a.forearm.slice(0,-1),.010,.011));
   const cuff=(u,v)=>{
    const q=2*u-1,t=q*1.60,r=b.arm*.56+.016+.019*v;
    return [r*Math.sin(t),(-.213+.151*v+.017*q*q*v)*L,.007+(.042+.023*v)*Math.cos(t)];
   };
   surface(a.fore,ink,cuff,30,23);
   for(let i=0;i<3;i++){
    const splint=(u,v)=>{
     const q=2*u-1,at=.245+.258*i+q*(.116-.055*v);
     const [x,y,z]=cuff(at,.12+.76*v);
     return [x,y,z+.009+.009*(1-q*q)*Math.sin(Math.PI*v)];
    };
    surface(a.fore,i===1?azure:steel,splint,14,19);
    strip(a.fore,blade,line(splint,.48),.0024);
   }
   for(const v of [.111,.892])strip(a.fore,ink,edge(cuff,v),.0035);
   const glove=(u,v)=>{
    const q=2*u-1;
    return [q*(.032-.012*v),(-.034-.049*v+.010*a.s*q)*L,.021+.009*(1-q*q)];
   };
   surface(a.hand,ink,glove,26,17);
   for(let j=0;j<4;j++){
    const q=.14+.235*j;
    const nail=(u,v)=>{
     const [x,y,z]=glove(q+(u-.5)*.193,.29+.56*v);
     return [x,y,z+.004+.005*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
    };
    surface(a.hand,steel,nail,13,14);
   }
  }
 }
 if(slot==='robe'){
  loft(spine,wool,fit(trunk.slice(0,-1),.023,.023));
  const wrap=(u,v)=>{
   const a=(u-.5)*Math.PI*2,r=b.waist+.037+.053*Math.sin(v*2.25),fold=.007*Math.sin(10*a+5*v)*Math.sin(v*Math.PI);
   return [(r+fold)*Math.sin(a),(-.086+.425*v-.043*Math.max(0,Math.cos(a))*v**5)*L,.018+(.154+fold)*Math.cos(a)];
  };
  surface(spine,wool,wrap,59,28);
  for(const s of [-1,1]){
   const lapel=(u,v)=>{
    const [x,y,z]=wrap(.50+s*(.04+.198*v)+(u-.5)*(.055+.053*v),.22+.75*v);
    return [x,y,z+.009+.013*Math.sin(Math.PI*u)];
   };
   surface(spine,ink,lapel,20,23);
   strip(spine,azure,line(lapel,s>0?.25:.75),.0028);
   for(const v of [.18,.57,.82]){
    const [x,y,z]=lapel(.54,v);ball(spine,metal,x,y,z+.005,.0067,.0067,.0038);
   }
  }
  const collar=(u,v)=>{
   const a=(u-.5)*Math.PI*2,c=Math.cos(a);
   return [(.064+.062*v)*Math.sin(a),(.384-.072*v-.053*Math.max(0,c)*v)*L,.014+(.054+.063*v)*c];
  };
  surface(spine,ink,collar,49,19);
  strip(spine,blade,edge(collar,.071),.0037);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,wool,fit(l.thigh,.013,.016));
   loft(l.lower,wool,kit.boots==='storm-lancer-boots-0'?
    [row(-.399*L,.037,.044),row(-.317*L,.042,.049),row(-.249*L,.046,.054),row(-.193*L,.051,.061),row(.016*L,b.leg*.57,.064,.011)]:fit(l.shin,.008,.010));
   for(const back of [false,true]){
    const shell=follow(l.upper,s,back),z=back?-1:1;
    const tail=(u,v)=>{
     const q=2*u-1,t=s*.70+q*(.87+.23*v),wind=.009*Math.sin(13*t+7*v)*Math.sin(Math.PI*v);
     const hem=(back?.555:.394)+.079*(1-q*q)+.054*s*q;
     return [(.124+.072*v+wind)*Math.sin(t)+s*.032*v,(.056-hem*v)*L,z*(.150+.063*v+wind)*Math.cos(t)];
    };
    surface(shell,back?ink:wool,tail,44,28);
    for(const v of [.132,.887,.973])strip(shell,v>.95?blade:azure,edge(tail,v),v>.95?.0043:.0027);
    for(const u of [.083,.91])strip(shell,ink,line(tail,u),.0039);
    for(let j=0;j<5;j++){
     const [x,y,z0]=tail(.15+.177*j,.85+.027*Math.sin(j*1.7));
     strip(shell,steel,[[x-.005,y+.007,z0+z*.004],[x+.005,y-.006,z0+z*.004]],.0023);
    }
   }
  }
 }
 if(slot==='boots'){
  for(const l of legs){
   loft(l.foot,ink,[row(-.071,.053,.110,.052),row(-.061,.055,.112,.050),row(-.049,.054,.108,.049)]);
   loft(l.foot,wool,[row(-.054,.053,.107,.050),row(-.025,.051,.097,.049),row(.013,.043,.076,.029),row(.045,.039,.051,.010)]);
   loft(l.lower,ink,[row(-.399*L,.043,.054,.004),row(-.328*L,.049,.059,.007),row(-.253*L,.056,.068,.009),row(-.200*L,.062,.072,.009)]);
   const shin=(u,v)=>{
    const t=(2*u-1)*1.55,r=.052+.019*v;
    return [r*Math.sin(t),(-.385+.199*v+.021*v*v*Math.cos(t))*L,
     .010+(.057+.023*v)*Math.cos(t)+.006*v*Math.max(0,Math.cos(t))**6];
   };
   surface(l.lower,blade,shin,30,21);
   for(const u of [.11,.50,.91])strip(l.lower,u===.50?azure:steel,line(shin,u),u===.50?.0033:.0025);
   for(const v of [.11,.86])strip(l.lower,ink,edge(shin,v),.0032);
   for(let j=0;j<3;j++){
    const toe=(u,v)=>{
     const q=2*u-1,t=q*1.29,run=.038*j+.036*v,r=.053-.005*j;
     return [r*Math.sin(t),(-.035+.014*j+.016*v+.005*(1-q*q)),.059+(.101-run)*Math.cos(t)];
    };
    surface(l.foot,j===1?blade:steel,toe,27,13);
    strip(l.foot,ink,edge(toe,.94),.0025);
   }
   const heel=(u,v)=>{
    const t=(2*u-1)*.99,r=.040+.007*v;
    return [r*Math.sin(t),-.016-.032*v,-(.050+.020*v)*Math.cos(t)];
   };
   surface(l.foot,steel,heel,21,15);
   strip(l.foot,metal,edge(heel,.82),.0033);
  }
 }
}
