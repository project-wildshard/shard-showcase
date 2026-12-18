// Glass Choir: front-and-back shell on current body's measured cut, not a uniform scale.
import {veyraReedcoat} from './veyra-reedcoat.mjs';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitTailoredSleeve,sleeveCuffPlan} from './tailored-sleeve.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {fitChoirShoulders,choirYokeSeam} from './choir-yoke.mjs';
export function glassChoir({spine,b,L,arms,legs,kit,pattern,neckPattern,clothFrames},{surface,strip,ball,fit,follow}){
 const black=finish(0x222332,'velvet'),lapel=finish(0x484554,'silk'),ivory=finish(0xcac5c1,'silk'),pearl=finish(0xbdb8a8,'pearl'),stocking=finish(0x34313c,'wool');
 const tailored=!b.feminine,nacre=b.bodyStudy==='nacre-fencer',activeYoke=tailored&&b.label?.startsWith('Orin ·');
 const tide=finish(0x365357,'silk'),thread=finish(0xb6ada0,'pearl'),facing=finish(0x493f49,'velvet');
 const pewter=finish(0x555d68,'silk'),binding=finish(0x919da1,'bronze');
 const base=fittedFieldShell(L,b,pattern,.04,{chestBridge:true});
 const at=(u,v,lift=0)=>{
  const a=(u-.5)*Math.PI*2,[x,y,z]=base(u,.362+.636*v),e=.002+lift;
  return [x+e*Math.sin(a),y,z+e*Math.cos(a)];};
 if(nacre)return veyraReedcoat({spine,b,L,arms,legs,kit,clothFrames,at,base},{surface,strip,ball,fit,follow});
 const shell=surface(spine,black,(u,v)=>at(u,v*(activeYoke?choirYokeSeam(u):1)),activeYoke?96:92,48);
 const curve=(fn,n=55)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
 if(!activeYoke)for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,black,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
 if(activeYoke){
  fitChoirShoulders({spine,L,arms,clothFrames,materials:{black,lapel,pewter,binding},at,neckPattern,shell},{surface,ball});
 }else{
 // Princess seams, each converging under its own notch in a double-layered gorget.
 // Keep ivory entirely above the dark waist so the waist-to-hip turnover reads at distance.
 if(!tailored)for(const side of [-1,1]){
  const dart=(u,v,lift=0)=>{
   const q=2*u-1,span=.012+.039*v*v;
   const ang=.5+side*(.13-.065*Math.sin(v*2.8)+q*span);
   return at(ang,.020+.966*v,.0012+lift+.0011*Math.sin(Math.PI*u));};
  surface(spine,lapel,(u,v)=>dart(u,v),22,42);
  strip(spine,ivory,curve(v=>dart(side<0?.08:.92,v,.0008)),.00089);
 }
 if(nacre){
  // A concert fencer's side-fastened doublet. Two interlocking tide-shaped
  // revers are cut individually, with narrow silk turnbacks and shell buttons.
  for(const sign of [-1,1]){
   const cut=(u,v,d=0)=>{
    const centre=.5+sign*(.118-.115*v+.016*Math.sin(Math.PI*v));
    const width=.016+.065*Math.sin(Math.PI*(.08+.80*v))**1.4;
    return at(centre+(2*u-1)*width,.105+.78*v,.0048+d+.002*Math.sin(Math.PI*u));};
   surface(spine,sign>0?tide:facing,(u,v)=>cut(u,v),39,46).name='Nacre / crossing watered silk';
   strip(spine,thread,curve(v=>cut(sign>0?.03:.97,v,.0010)),.00123);
  }
  for(let j=0;j<4;j++){
   const v=.18+j*.125,ang=.5-.116+.115*v;
   const q=at(ang,.105+.78*v,.0087);ball(spine,thread,...q,.0032,.004,.0028);
  }
 }
 const mantle=(u,v,lift=0)=>{
  const t=(u-.5)*Math.PI*2,c=Math.cos(t),s=Math.sin(t),rear=Math.max(0,-c);
  const front=Math.max(0,c), bottom=at(u,tailored?.976-.062*front**2:nacre?.938-.155*front**3:.934-.345*front**3,lift+(tailored?.0078:.0048));
  if(tailored){
   // Keep the fabric resting on the upper torso at the outer edge.
   // Let a narrow seam run up to the neck without free-standing tips.
   const rim=Math.abs(s)**1.65;
   bottom[0]*=1-.075*rim;
   bottom[1]+=.007*L*rim;
  }
  const r=(b.feminine?.057:.062)+.008*rear, top=nacre?[r*(.80+.16*Math.max(0,c))*s,(.398-.012*c)*L,.007+(r-.006*Math.max(0,c)-.011*rear)*c]:[r*s,(.398-.012*c)*L,.014+r*c];
  const panelEase=Math.sin(Math.PI*v)**.88*(tailored?.010+.003*front-.006*rear:nacre?.008+.005*front:.019+.012*front-.007*rear);
  return [bottom[0]*(1-v)+top[0]*v+panelEase*s, bottom[1]*(1-v)+top[1]*v+.011*Math.sin(Math.PI*v)*s*s, bottom[2]*(1-v)+top[2]*v+panelEase*c];};
 const collar=surface(spine,tailored?black:nacre?facing:ivory,(u,v)=>mantle(u,v),108,26);
 collar.name=tailored?'Glass Choir / tailored pewter facing':'Glass Choir / ivory mantle';
 if(tailored){
  const slate=finish(0x4d566e,'silk'),periwinkle=finish(0x7e8692,'bronze');
  const tabard=(u,v,d=0)=>{
   const a=.501+.014*Math.sin(v*2.6);
   const span=.041+.024*Math.sin(Math.PI*v)**1.4+.011*v;
   return at(a+(2*u-1)*span,.055+.824*v-.055*v*Math.abs(2*u-1),
    .0052+d+.0019*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,slate,tabard,44,50).name='Glass Choir / slate waistcoat';
  for(const side of [-1,1]){
   const placket=(u,v)=>{
    const x=(side>0?.91:.09)+(u-.5)*.064;
    return tabard(x,.04+.90*v,.00136);
   };
   surface(spine,lapel,placket,15,32).name='Glass Choir / blind placket '+side;
   strip(spine,binding,curve(v=>placket(side>0?.9:.1,v)),.0009);
  }
  for(let i=0;i<5;i++){
   const h=.16+i*.137;
   const clasp=(u,v,d=0)=>{
    const t=u*Math.PI*2;return tabard(.5+.097*v*Math.cos(t),h+.025*v*Math.sin(t),.0023+d+.0014*(1-v*v));
   };
   surface(spine,periwinkle,(u,v)=>clasp(u,v),26,8);
   surface(spine,black,(u,v)=>clasp(u,.64*v,.00115),26,8);
  }
 }
 if(nacre){
  const bias=(u,v)=>mantle(u,.04+.13*v,.00155);
  surface(spine,ivory,bias,95,8).name='Nacre / narrow silk facing';
  for(const s of [-1,1])for(let i=0;i<3;i++){
   const leaf=(u,v)=>mantle(.5+s*(.011+.043*v+.018*i+.006*(2*u-1)*Math.sin(Math.PI*v)),.21+.47*v-.042*i,.0024);
   surface(spine,thread,leaf,12,17);
  }
 }
 const neckband=(u,v)=>{const [x,y,z]=mantle(u,(tailored?.70:.79)+(tailored?.30:.21)*v,.0015);return [x*1.015,y,z*1.015];};
 surface(spine,tailored?pewter:lapel,neckband,80,16);
 if(tailored)strip(spine,binding,curve(u=>neckband(u,.94),110),.0010);
 if(!tailored)strip(spine,pearl,curve(u=>mantle(u,.063,.0009),110),.00085);
 // Half-mantle for the tailored cut. The shoulder seam determines the
 // top edge and the slanted hem changes the silhouette only from behind.
 if(tailored){
  const cloth=finish(0x414957,'wool'), hem=finish(0x697279,'silk');
  const drop=(u,v,lift=0)=>{
   const a=.783+.223*u,src=mantle(a,.115+.10*Math.cos(Math.PI*u),.006);
   const k=v*v*(3-2*v),left=(1-u)**1.44;
   const angle=a+(1.021+.070*(u-.5)-a)*k,t=(angle-.5)*Math.PI*2;
   const sn=Math.sin(t),c=Math.cos(t),y=src[1]-L*(.169+.132*left+.014*Math.sin(Math.PI*u))*v;
   let lo=0,hi=1.1;
   for(let i=0;i<12;i++){
    const vv=(lo+hi)*.5,h=.362+.636*vv;
    if((-.084+.393*h+.034*sn*sn*h**4)*L<y)lo=vv;else hi=vv;
   }
   const r=.011+.012*v+.010*Math.sin(Math.PI*v)+( .0018+.0067*v)*Math.sin((u*5.13-.19*v)*Math.PI*2)*Math.sin(Math.PI*u)**.55+lift;
   const [x,,z]=at(angle,(lo+hi)*.5,r);
   const join=Math.max(0,1-5*v)**2;
   const srcR=(src[0]*sn+(src[2]-.015)*c),cutR=x*sn+(z-.015)*c;
   const ease=Math.max(0,srcR-cutR)*join;
   return [x+sn*ease,y,z+c*ease];
  };
  const panel=surface(spine,cloth,(u,v)=>drop(u,v),62,44);panel.name='Glass Choir / bias-cut back mantle';
  const facing=surface(spine,hem,(u,v)=>drop(u,.924+.072*v,.00135),62,9);facing.name='Glass Choir / silk hem facing';
  for(const u of [.025,.976])strip(spine,binding,curve(v=>drop(u,v,.00065)),.00081);
  strip(spine,binding,curve(u=>drop(u,.97,.0021)),.00080);
 }
 // A tiny cloisonné pin at the sternum anchors the two collar points.
 const [cx,cy,cz]=mantle(.5,tailored?.66:.24,.0027);
 if(tailored){
  ball(spine,binding,cx,cy,cz+.002,.006,.006,.003);
  ball(spine,pewter,cx,cy,cz+.004,.0038,.0038,.002);
 }else{
  ball(spine,pearl,cx,cy,cz+.003,.010,.014,.004);
  ball(spine,lapel,cx,cy,cz+.006,.006,.009,.0026);
 }

 }
 // A continuous bias-cut overskirt spans both hip joints; a visible slot between
 // split tails alone would expose the avatar's hidden waist at walking extremes.
 const skirt=(u,v,lift=0)=>{
  const a=(u-.5)*2*Math.PI,c=Math.cos(a),sn=Math.sin(a),w=v*v*(3-2*v);
  const [xx,yy,zz]=at(u,.05,0);
  const flare=b.hip+.025+(nacre?.021:b.feminine?.043:.011)*v;
  const folds=(.0015+.0054*v*v)*Math.sin(17*a-.32*v)+.0022*v*Math.sin(8*a+.50);
  const mid=(nacre?-.155+.065*Math.max(0,c)**2-.028*sn:b.feminine?-.138:-.107+.062*Math.max(0,c)**1.8)*L+.013*Math.cos(2*a+.65)-(tailored?.007:.0165)*sn;
  const clearance=(tailored?.016:.020)*Math.sin(Math.PI*v)**.65,wHip=Math.sin(Math.PI*v)**.65;
  const xr=xx*(1-w)+(flare+folds)*sn*w+sn*(lift+clearance);
  const zr=zz*(1-w)+(.014+(.143+.029*v+folds)*c)*w+c*(lift+clearance);
  // The walking hip protrudes beyond the standing fitting rays at lateral/posterior angles.
  // Give this region ease without pushing out the waistline, front cloth or hem.
  return [xr+sn*(.017*wHip*(.38+.62*sn*sn)), yy*(1-v)+mid*v,zr+Math.min(c,0)*.024*wHip];};
 surface(spine,black,(u,v)=>skirt(u,v),126,37);
 surface(spine,lapel,(u,v)=>skirt(u,.845+.135*v,.0019),126,10);
 strip(spine,ivory,curve(u=>skirt(u,.878,.0028),145),.0009);
 if(nacre){
  // Inlaid fan stems and leaves follow the surface of the asymmetric
  // skirt, not a camera-facing overlay. A cutaway exposes the walking leg.
  for(const s of [-1,1]){
   const map=(a,v,d)=>skirt(.5+s*a,v,d);
   for(let k=0;k<4;k++){
    const stem=(t,d=0)=>map(.05+.032*k+.06*t-.025*t*t,.82-.43*t+.05*k,.0021+d);
    strip(spine,thread,curve(t=>stem(t),39),.00075);
    for(let j=0;j<3;j++){
     const leaf=(u,v)=>{const t=.20+.19*j+.175*v;
      return map(.05+.032*k+.06*t-.025*t*t+(.010+.005*j)*v+(u-.5)*.014*Math.sin(Math.PI*v),.82-.43*t+.05*k,.00285);};
     surface(spine,k%2?tide:lapel,leaf,9,17);
    }
   }
  }
 }
 const belt=(u,v)=>at(u,.012+.071*v,.0027+.0017*Math.sin(Math.PI*v));
 surface(spine,lapel,belt,86,14);
 if(tailored){
  const keeper=(u,v)=>at(.5+(u-.5)*.065,.036+.045*v,.0045+.0019*Math.sin(Math.PI*u));
  surface(spine,binding,keeper,22,14);
  surface(spine,black,(u,v)=>{const [x,y,z]=keeper(.10+.8*u,.22+.55*v);return [x,y,z+.0013];},20,12);
 }
 for(const [i,l] of legs.entries()){
  const s=i?1:-1,th=fit(l.thigh,.005,.006),sh=fit(l.shin,.002,.003);
  clothFrames.push(fitTrouserLeg(stocking,l,L,th,sh));
  for(const rear of [true]){
   const p=follow(l.upper,s,rear,rear?.40:.59,th),z=rear?-1:1;
   const source=fieldTail(L,b,l,s,rear,base,.22,.31);
   const drape=(u,v,lift=0)=>{
    const [x,y,depth]=source(u,v);const top=at(.5+Math.atan2(x+l.upper.position.x,depth-.015)/(2*Math.PI),.035);
    const V=Math.min(1,v/.31),k=V*V*(3-2*V);
    const flute=.007*Math.sin((u*4.8+.13*s*v)*Math.PI*2)*v**.8;
    return [(top[0]-l.upper.position.x)*(1-k)+x*k, (top[1]+.015*L-l.upper.position.y-v*.37*L)*(1-k)+(y+.022*Math.cos(u*Math.PI*2)*v*v)*k,top[2]*(1-k)+(depth+z*(flute+.004+lift))*k];};
   surface(p,black,(u,v)=>drape(u,v),64,39);
   surface(p,lapel,(u,v)=>drape(u,.865+.095*v,.0016),64,8);
   strip(p,ivory,curve(u=>drape(u,.94,.0028)),.0009);
  }
 }
}
