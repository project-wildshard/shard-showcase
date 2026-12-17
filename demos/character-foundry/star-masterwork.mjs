import * as T from 'three';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {wrappedJacket} from './pattern-fit.mjs';
import {ringAt,wristPattern} from './garment-cuff.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';
import {sew} from './sewn-stitch.mjs';
import {finish} from './garment-finish.mjs';

// The Observatory Masterwork uses individually laid embroidered seams
// and strong fabric planes, not a field mesh with replacement colors.
export function fitObservatory(slot,{spine,b,L,trunk,arms,legs,kit,pattern,clothFrames},{surface,loft,row,fit,strip,ball,material,follow}){
 const velvet=finish(0x3e334e,'velvet'),silk=finish(0x745780,'silk'),ink=finish(0x2c2836,'hide');
 const braid=finish(0xb4a289,'linen'),silver=material(0xc1bbb1,.47,.33),agate=finish(0x738793,'pearl');
 const sig=(f,v,n=32)=>Array.from({length:n},(_,i)=>f(i/(n-1),v));
 const ray=(f,u,n=27)=>Array.from({length:n},(_,i)=>f(u,i/(n-1)));
 const oldGold=material(0xa18663,.82),paleThread=material(0xc6a781,.81);
 oldGold.side=paleThread.side=T.DoubleSide;
 const edgeSew=(parent,path)=>sew(parent,oldGold,path,{pitch:.0078,length:.0024,width:.00058,lift:.00085});
 function embroider(parent,fn,side,baseV){
  const guide=(u,v,lift=.0008)=>{
   const [x,y,z]=fn(u,baseV+v);
   return [x,y,z+lift*side];
  };
  // A constellation is sewn into the silk. Connectors are sampled
  // along the draped surface, not a straight rigid wire between studs.
  const link=(from,to)=>{
   const path=Array.from({length:13},(_,i)=>{
    const t=i/12;return guide(from[0]+(to[0]-from[0])*t,from[1]+(to[1]-from[1])*t);
   });
   sew(parent,oldGold,path,{pitch:.0048,length:.0037,width:.00052,lift:.0002});
  };
  const stars=[[.14,.09],[.33,.16],[.47,.12],[.71,.20],[.86,.15],[.50,.25],[.65,.29]];
  for(const [a,b] of [[0,1],[1,2],[2,3],[3,4],[1,5],[5,6]])link(stars[a],stars[b]);
  const batches=[{pos:[],idx:[]},{pos:[],idx:[]}];
  for(const [i,[u,v]] of stars.entries()){
   const span=i===1||i===6?.039:.026;
   for(let n=-2;n<=2;n++){
    const h=.019*(1-.26*Math.abs(n));
    const points=[guide(u+span*n*.22,v-h),guide(u+span*n*.29,v,.00145),guide(u+span*n*.22,v+h)];
    const {pos,idx}=batches[n===0?1:0], j=pos.length/3;
    const dx=points[2][0]-points[0][0],dy=points[2][1]-points[0][1],length=Math.max(.0001,Math.hypot(dx,dy));
    const width=n===0?.00076:.00056;
    const ax=-dy*width/length,ay=dx*width/length;
    for(const [x,y,z] of points)pos.push(x+ax,y+ay,z,x-ax,y-ay,z);
    idx.push(j,j+1,j+2,j+1,j+3,j+2,j+2,j+3,j+4,j+3,j+5,j+4);
   }
  }
  for(const [i,{pos,idx}] of batches.entries()){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setIndex(idx);
   g.computeVertexNormals();
   const thread=new T.Mesh(g,i?paleThread:oldGold);
   thread.name='batched satin-stitch stars';thread.receiveShadow=true;parent.add(thread);
  }
 }
 // A small astrolabe clasp references the wearer’s craft. Radial
 // marks and a crossed metal arm sit on a leather-backed silk pad.
 const astrolabe=(parent,map,u0,v0,ru,rv)=>{
  const pt=(angle,r=1,lift=.0030)=>{
   const [x,y,z]=map(u0+ru*r*Math.cos(angle),v0+rv*r*Math.sin(angle));
   return [x,y,z+lift];
  };
  const disk=(u,v)=>pt(u*2*Math.PI,.02+.98*v,.0024);
  surface(parent,ink,disk,35,10);
  for(const [r,w] of [[1,.00158],[.69,.00104]]){
   strip(parent,silver,Array.from({length:42},(_,i)=>pt(i/41*2*Math.PI,r)),w);
  }
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6;
   strip(parent,braid,[pt(a,.77),pt(a,.91)],i%3===0?.00125:.00085);
  }
  strip(parent,silver,[pt(.67+Math.PI,.62,.0044),pt(.67,.64,.0044)],.0013);
  strip(parent,silver,[pt(2.27+Math.PI,.47,.0044),pt(2.27,.49,.0044)],.00105);
  const [x,y,z]=pt(0,0,.0047);
  ball(parent,agate,x,y,z,.0034,.0034,.0019);
 };
 const cut=(t,y)=>{
  const w=Math.max(0,Math.min(1,(.098*L-y)/(.134*L))),c=Math.cos(t);
  const hip=1/Math.hypot(Math.sin(t)/(b.hip+.011),c/(.111*b.depth+.013+.007*Math.max(0,-c)));
  const r=pattern(t,y);
  return Math.max(r,r*(1-w)+hip*w);
 };
 const wrap=(u,v)=>wrappedJacket((u-.5)*Math.PI*2,v,L,cut,.23);
 const ownSleeve=kit.body==='star-archivist-body-1'||kit.robe==='star-archivist-robe-1';
 if(slot==='body'||slot==='robe')for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,velvet,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
 if(slot==='body'){
  for(const [a,z] of [[0,.27],[.27,.50],[.50,.74],[.74,1]]){
   surface(spine,velvet,(u,v)=>wrap(a+(z-a)*u,v),22,37);
  }
  const inset=(u,v)=>{
   const x0=.495-.111*v+(u-.5)*(.27-.11*v);
   const [x,y,z]=wrap(x0,.111+.849*v+.024*Math.sin(Math.PI*u));
   return [x,y,z+.0037+.0058*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(spine,silk,inset,38,32);
  for(const u of [.062,.942])edgeSew(spine,ray(inset,u,40));
  embroider(spine,inset,1,.13);
  astrolabe(spine,inset,.51,.687,.196,.087);
  const fold=(u,v)=>{
   const [x,y,z]=inset(.814+.113*u,.19+.709*v);
   return [x,y,z+.0027+.0019*Math.sin(Math.PI*u)];
  };
  surface(spine,ink,fold,17,30);
  strip(spine,braid,ray(fold,.31,29),.00167);
  for(const v of [.21,.40,.61,.80]){
   const [x,y,z]=fold(.70,v);ball(spine,agate,x,y,z+.0022,.0046,.0057,.0025);
  }
  const collar=(u,v)=>{
   const t=(u-.5)*2*Math.PI,c=Math.cos(t),[x,y,z]=wrap(u,.996-.024*v);
   const back=Math.max(0,-c),edge=Math.sin(Math.PI*v*.76);
   return [x*(1-.197*v),y+(.020+.017*back)*L*edge,.015+(z-.015)*(1-.217*v)];
  };
  surface(spine,ink,collar,58,19);
  strip(spine,braid,sig(collar,.62,57),.00185);
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const lead=a.s>0;
   const crescent=(u,v)=>{
    const q=2*u-1,t=q*(1.31-.19*v)+a.s*(.148-.206*v);
    const tail=(lead?.072:.061)+.027*Math.sin(u*Math.PI)*(.63+.37*q*a.s);
    const y=((lead?.024:.018)-tail*v-.020*q*q+.010*q*a.s)*L;
    const run=Math.max(0,Math.min(.43,(.024-y/L)/.487));
    const [rx,rz,z,x]=ownSleeve?((p)=>[p.ux,p.uz,p.uc,p.ux0])(sleevePanels(run,b,L,a,'fitted-linen')):ringAt(a.bicep,y);
    const lift=(ownSleeve?.0021:.0041)+.00255*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const slope=ownSleeve?crownSlope(run,Math.sin(t)*a.s,L,true):0;
    return [x+(rx+lift)*Math.sin(t),y+slope,z+(rz+lift)*Math.cos(t)];
   };
   // The crescent is bias-cut silk on a velvet facing, with only the
   // center on the upper arm. A softer edge replaces the rolled block.
   surface(a.arm,velvet,crescent,40,25);
   const sash=(u,v)=>{
    const [x,y,z]=crescent(.065+.87*u,.083+.807*v);
    return [x,y,z+.0018+.0017*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.arm,silk,sash,35,22);
   edgeSew(a.arm,sig(sash,.94,49));
   for(const u of [.044,.951])strip(a.arm,ink,ray(sash,u,28),.00135);
   if(lead)embroider(a.arm,sash,1,.27);
   else strip(a.arm,braid,sig(sash,.72,36),.0013);
  }
 }
 if(slot==='pants'){
  loft(spine,ink,[row(-.065*L,b.hip+.030,.115),row(-.024*L,b.hip+.038,.123),row(.024*L,b.waist+.031,.106)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.010,.012);
   const shin=kit.boots==='star-archivist-boots-1'?
    [row(-.399*L,.039,.044),row(-.317*L,.044,.050),row(-.253*L,.049,.055),row(-.202*L,.053,.060),row(.011*L,b.leg*.57,.063,.012)]:fit(l.shin,.010,.011);
   clothFrames.push(fitTrouserLeg(velvet,l,L,trousers,shin));
   const pleat=(u,v)=>{
    const q=2*u-1,t=s*(.97-.21*v)+q*(.47+.17*v),y=(-.330+.348*v+.017*q*q)*L;
    const [rx,rz,z,x]=ringAt(trousers,y);
    const crease=.0038*Math.exp(-((q-.24*s+.12*v)**2)/.039)*Math.sin(Math.PI*v);
    return [x+(rx+.003+crease)*Math.sin(t),y,z+(rz+.004+crease)*Math.cos(t)];
   };
   surface(l.upper,silk,pleat,36,28);
   for(const u of [.12,.894])strip(l.upper,ink,ray(pleat,u),.00175);
   embroider(l.upper,pleat,1,.51);
   const knee=(u,v)=>{
    const t=(2*u-1)*1.09,y=(.031-.135*v-.017*Math.sin(t)**2)*L;
    const [rx,rz,z,x]=ringAt(shin,y),ease=.0031+.0041*Math.sin(u*Math.PI)*Math.sin(v*Math.PI);
    return [x+(rx+ease)*Math.sin(t),y,z+(rz+ease)*Math.cos(t)];
   };
   surface(l.lower,ink,knee,28,20);
   strip(l.lower,braid,sig(knee,.857),.0022);
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   const longSleeve=kit.body==='star-archivist-body-1'||kit.robe==='star-archivist-robe-1'
    ||kit.body==='frost-shepherd-body-1'||kit.robe==='frost-shepherd-robe-1';
   const cuff=wristPattern(a.forearm,L,a.s,{longSleeve,desert:true});
   surface(a.fore,ink,cuff,34,23);
   for(const v of [.125,.915])strip(a.fore,braid,sig(cuff,v,33),.0017);
   const swatch=(u,v)=>{
    const [x,y,z]=cuff(.5+(u-.5)*(.36-.072*v),.16+.714*v);
    return [x,y,z+.0028+.0022*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,silk,swatch,25,23);
   embroider(a.fore,swatch,1,.24);
   const hand=(u,v)=>{
    const q=2*u-1;
    return [q*(.033-.009*v),(-.032-.053*v+.009*a.s*q)*L,.022+.007*(1-q*q)];
   };
   surface(a.hand,ink,hand,25,19);
   strip(a.hand,velvet,sig(hand,.85),.0027);
   for(const u of [.32,.67])strip(a.hand,braid,ray(hand,u),.00175);
  }
 }
 if(slot==='robe'){
  const shell=(u,v)=>wrappedJacket((u-.5)*2*Math.PI,v,L,cut,.35);
  const smoked=finish(0x443c61,'velvet'),glaze=finish(0x887695,'silk'),nightWeft=finish(0x554869,'silk');
  const radial=(u,v,d=0)=>{
   const a=(u-.5)*2*Math.PI,[x,y,z]=shell(u,v);
   return [x+d*Math.sin(a),y,z+d*Math.cos(a)];
  };
  surface(spine,smoked,shell,64,35);
  // The deep rear yoke takes the waist darts symmetrically. Embroidery
  // follows the cloth on the shoulder blades, not a floating logo.
  const yoke=(u,v)=>{
   const q=2*u-1,t=(1+q*(.207-.045*v))%1;
   const slack=.0021*Math.sin(Math.PI*u)*Math.cos(9*q+v*4.8)*Math.sin(Math.PI*v);
   return radial(t,.976-(.346-.111*q*q)*v,.0021+.0025*v*v+slack);
  };
  surface(spine,nightWeft,yoke,52,31);
  const edgeYoke=(u,v)=>{
   const a=(2*u-1)*(.207-.045)*2*Math.PI + Math.PI,[x,y,z]=yoke(u,.892+.104*v);
   return [x+.00168*Math.sin(a),y,z+.00168*Math.cos(a)];
  };
  surface(spine,glaze,edgeYoke,52,9);
  edgeSew(spine,sig(edgeYoke,.812,57));
  embroider(spine,(u,v)=>yoke(.13+.74*u,v),-1,.34);
  for(const side of [-1,1]){
   const dart=(u,v)=>{
    const q=2*u-1,t=(1+side*(.083+.071*v)+q*(.017+.007*v))%1;
    return radial(t,.142+.566*v+.024*q*side,.0025+.0039*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,velvet,dart,17,32);
   edgeSew(spine,ray(dart,.71,42));
  }
  for(const side of [-1,1]){
   const lapel=(u,v,lift=0)=>{
    const q=2*u-1,m=.50+side*(.035+.144*v-.025*Math.sin(Math.PI*v));
    const width=(.024+.041*Math.sin(Math.PI*v*.92)**1.1)*(1-.20*v);
    const roll=Math.exp(-((q+.39*side)**2)/.076);
    const fold=.0019+.0029*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+.00315*roll*Math.sin(Math.PI*v)**.70;
    return radial(m+q*width,.23+.737*v+.043*q*side*v,fold+lift);
   };
   surface(spine,side>0?silk:nightWeft,(u,v)=>lapel(u,v),31,34);
   const edgeFacing=(u,v)=>lapel((side>0?.12:.767)+.112*u,.082+.888*v,.00138+.00115*Math.sin(Math.PI*u));
   surface(spine,side>0?smoked:glaze,edgeFacing,10,37);
   edgeSew(spine,ray(edgeFacing,.81,42));
   edgeSew(spine,ray(lapel,side>0?.90:.10,44));
   embroider(spine,lapel,1,.38);
   if(side>0)astrolabe(spine,lapel,.53,.815,.294,.088);
   else {
    const [x,y,z]=lapel(.54,.818);ball(spine,silver,x,y,z+.0033,.0044,.0048,.0021);
   }
  }
  // Split standing collar: the back carries the nape while the
  // ends turn out into the lapels rather than bridging the throat.
  const stand=(u,v)=>{
   const t=.525+u*(2*Math.PI-1.05),c=Math.cos(t),rear=Math.max(0,-c),tip=Math.abs(2*u-1)**7;
   const [x,y,z]=shell((.5+t/(2*Math.PI))%1,.994-.020*v);
   const height=(.007+.033*rear-.003*tip)*L*Math.sin(Math.PI*v*.62);
   const pinch=(.073+.147*rear)*v;
   return [x*(1-pinch),y+height,.015+(z-.015)*(1-pinch)];
  };
  surface(spine,ink,stand,61,23);
  const collarLining=(u,v)=>{
   const [x,y,z]=stand(.012+.975*u,.789+.203*v);
   const roll=.00114+.00143*Math.sin(Math.PI*v);
   return [x,y+roll,z];
  };
  surface(spine,smoked,collarLining,58,11);
  edgeSew(spine,sig(collarLining,.81,63));
  // Each split folds into the visible chest seam; leave an open
  // gap instead of joining either side with a round metal cord.
  for(const side of [-1,1]){
   const toe=(u,v)=>{
    const t=.50+side*(.052+.128*v)+(u-.50)*.018;
    return radial(t,.941+.039*v,.00210+.00138*Math.sin(Math.PI*u));
   };
   surface(spine,smoked,toe,11,31);
   edgeSew(spine,ray(toe,side<0?.714:.281,39));
  }
  for(const u of [.039,.958])edgeSew(spine,ray(stand,u,34));
  for(const v of [.101,.941])edgeSew(spine,sig(shell,v,58));
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.010,.012);
   const shin=kit.boots==='star-archivist-boots-1'?
    [row(-.399*L,.037,.044),row(-.316*L,.043,.050),row(-.248*L,.047,.055),row(-.202*L,.052,.060),row(.018*L,b.leg*.57,.064,.012)]:fit(l.shin,.010,.011);
   clothFrames.push(fitTrouserLeg(velvet,l,L,trousers,shin));
   for(const back of [false,true]){
    const parent=follow(l.upper,s,back,back?.71:.83,trousers,back?'vent':'silk'),dir=back?-1:1;
    const drape=(u,v)=>{
     const q=2*u-1,t=s*.79+q*(.72+.183*v);
     const lay=Math.exp(-((q-.29*s+.15*v)**2)/.073)*Math.sin(Math.PI*v*.90);
     const tuck=Math.exp(-((q+.31*s-.07*v)**2)/.054)*Math.sin(Math.PI*v*.87);
     const knee=.0060*Math.exp(-((q+.18*s)**2)/.186)*Math.exp(-((v-.78)**2)/.077);
     const fold=.0071*lay-.0032*tuck+knee;
     const hem=(back?.543:.429)+.049*q*s+.067*Math.cos(1.43*q);
     const x=(b.hip*.72+.024+.021*v+fold)*Math.sin(t)+s*.010*v*v;
     const y=(.018-hem*v)*L,z=dir*(.141+.028*v+fold)*Math.cos(t);
     const theta=Math.atan2(x+l.upper.position.x,z-.015),[tx,ty,tz]=shell(.5+theta/(2*Math.PI),.122);
     const a=Math.min(1,v/.215),w=a*a*(3-2*a);
     return [w*x+(1-w)*(tx-l.upper.position.x-.009*Math.sin(theta)),
      w*y+(1-w)*(ty+.015*L-l.upper.position.y-v*.49*L),
      w*z+(1-w)*(tz-.009*Math.cos(theta))];
    };
    surface(parent,back?smoked:velvet,drape,48,34);
    const facing=(u,v)=>{
     const inset=.009+.982*u,k=.922+.074*v;
     const [x,y,z]=drape(inset,k);
     const [xl,yl,zl]=drape(inset-.002,k),[xr,yr,zr]=drape(inset+.002,k);
     const [xa,ya,za]=drape(inset,k-.002),[xb,yb,zb]=drape(inset,k+.002);
     const dx=xr-xl,dy=yr-yl,dz=zr-zl,ax=xb-xa,ay=yb-ya,az=zb-za;
     const nx=dy*az-dz*ay,ny=dz*ax-dx*az,nz=dx*ay-dy*ax;
     const lift=dir*Math.sign(nz)*(.00225+.0010*Math.sin(Math.PI*v))/Math.max(1e-9,Math.hypot(nx,ny,nz));
     return [x+lift*nx,y+lift*ny,z+lift*nz];
    };
    surface(parent,back?nightWeft:glaze,facing,48,10);
    strip(parent,silk,sig(facing,.861,51),.00123);
    edgeSew(parent,sig(facing,.215,55));
    for(const u of [.085,.918])strip(parent,ink,ray(drape,u,31),.00185);
    if(!back)embroider(parent,drape,dir,.53);
   }
  }
 }
 if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.foot,ink,[row(-.071,.049,.105,.052),row(-.063,.052,.108,.052),row(-.052,.052,.108,.052)]);
   const shoe=(u,v)=>{
    const t=(u-.5)*Math.PI*2,c=Math.cos(t),front=Math.max(0,c);
    const r=(.051-.013*v)*(.95+.05*front);
    return [r*Math.sin(t)+side*.0075*front**3*(1-v*.6),-.053+.074*v+.008*front**2*v,.051+(.107-.037*v)*c];
   };
   surface(l.foot,ink,shoe,48,23);
   strip(l.foot,velvet,sig(shoe,.078,46),.0020);
   const tongue=(u,v)=>{
    const [x,y,z]=shoe(.5+(u-.5)*(.354-.134*v),.217+.673*v);
    return [x,y+.0024,z+.0026];
   };
   surface(l.foot,silk,tongue,23,24);
   for(const u of [.087,.918])strip(l.foot,braid,ray(tongue,u,24),.00165);
   for(const v of [.15,.37,.58,.80])strip(l.foot,velvet,sig(tongue,v,21),.00185);
   const gaiter=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.416+.179*v+.01*v**3*c)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const crease=.0029*Math.sin(8*t+16*v)*(1-v)**2*Math.max(0,c);
    return [x+(rx+.0084+crease)*Math.sin(t),y,z+(rz+.010+crease)*c];
   };
   surface(l.lower,velvet,gaiter,46,26);
   strip(l.lower,ink,sig(gaiter,.937,45),.0026);
   const instrument=(u,v)=>{
    const [x,y,z]=gaiter(.49+side*.105+(u-.5)*(.202-.052*v),.137+.75*v);
    return [x+side*.0024,y,z+.0033+.0019*Math.sin(Math.PI*u)];
   };
   surface(l.lower,silk,instrument,25,26);
   for(const u of [.08,.91])strip(l.lower,braid,ray(instrument,u,25),.00135);
   embroider(l.lower,instrument,1,.29);
  }
 }
}
