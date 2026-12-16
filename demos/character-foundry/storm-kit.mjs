import {finish} from './garment-finish.mjs';

// Layered lacquered steel over a rider's weatherproof textile on the
// Foundry rig. Curved panels and staggered seams are geometry.
export function fitStorm(slot,{spine,b,L,trunk,arms,legs},{loft,row,fit,surface,strip,ball,material}){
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
