import * as T from 'three';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitAnkleGusset,ringAt} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {hangRainYoke} from './panel-hang.mjs';
import {sew} from './sewn-stitch.mjs';
import {finish} from './garment-finish.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';

export function fitCinder(slot,{spine,b,L,trunk,arms,legs,kit,pattern,clothFrames},{loft,row,fit,surface,strip,ball,material,follow}){
 const wool=finish(0x442e3b,'wool'),velvet=finish(0x693344,'velvet'),char=finish(0x2a272d,'hide');
 const piping=finish(0x54404a,'linen'),thread=material(0xa58273,.86);
 const iron=finish(0x555862,'forged'),glaze=finish(0x9a5244,'pearl'),brass=material(0xb38962,.48,.48);
 const curve=(f,n=26)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v)=>curve(u=>f(u,v)),line=(f,u)=>curve(v=>f(u,v));
 const ownSleeve=kit.robe==='cinder-witch-robe-0'||kit.robe==='cinder-witch-robe-1'||kit.body==='cinder-witch-body-1';
 const shell=fittedFieldShell(L,b,pattern,.38,{chestBridge:true});
 if(slot==='body'){
  for(const [a,z] of [[0,.245],[.245,.50],[.50,.755],[.755,1]])surface(spine,wool,(u,v)=>shell(a+(z-a)*u,v),21,33);
  // Two fitted bodice fronts meet in a real overlap. The seam is
  // narrow above the sternum; beneath it the cut draws into the waist.
  const facing=(u,v)=>{
   const q=2*u-1,m=.505+.012*v-.021*Math.sin(Math.PI*v);
   const gather=.0031*Math.sin(12*q+4.2*v)*Math.exp(-((v-.24)**2)/.013)*Math.sin(Math.PI*u);
   const [x,y,z]=shell(m+q*(.142-.019*Math.sin(Math.PI*v)+.014*v),.069+.887*v+.018*q*v);
   return [x,y,z+.0029+.0044*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+gather];
  };
  surface(spine,velvet,facing,41,34);
  for(const u of [.065,.931]){
   strip(spine,piping,line(facing,u),.00127);
   sew(spine,thread,curve(v=>facing(u+.042*(.5-u),.08+.837*v),41),{pitch:.0077,length:.0027,width:.00054,lift:.00103});
  }
  const center=(u,v)=>{
   const [x,y,z]=facing(.468+.092*u+.018*v,.111+.746*v);
   return [x,y,z+.0018+.0013*Math.sin(Math.PI*u)];
  };
  surface(spine,char,center,18,40);
  sew(spine,thread,line(center,.883),{pitch:.0072,length:.0024,width:.00051,lift:.00081});
  // Sewn leather loops emerge from bar tacks on each front. Each loop
  // meets a small flat toggle, not a graphic that crosses empty space.
  for(let i=0;i<4;i++){
   const v=.244+i*.127,go=(u,v,d=.0020)=>{const [x,y,z]=facing(u,v);return[x,y,z+d];};
   const loop=(t)=>go(.50+.181*Math.cos(t),v+.034*Math.sin(t),.002+Math.pow(Math.sin(t),2)*.0019);
   strip(spine,char,curve(t=>loop(t*2*Math.PI),27),.00106);
   const [x,y,z]=go(.655,v,.0031);ball(spine,brass,x,y,z,.0040,.0028,.0017);
   for(const u of [.318,.671]){
    const tack=(t)=>go(u+.023*(t-.5),v+.030*(t-.5)-.008,.0018);
    strip(spine,thread,curve(tack,7),.00066);
   }
  }
  const collar=(u,v)=>{
   const t=.31+(2*Math.PI-.62)*u,c=Math.cos(t),rear=Math.max(0,-c),tip=Math.abs(2*u-1)**10;
   const [x,y,z]=shell((.5+t/(2*Math.PI))%1,.993-.017*v);
   const take=(.069+.132*rear)*(1-.52*tip)*v;
   return [x*(1-take),y+(.009+.020*rear)*Math.sin(Math.PI*v*.61)*L-.006*tip*v*L,.015+(z-.015)*(1-take)];
  };
  surface(spine,char,collar,60,17);
  sew(spine,thread,curve(u=>collar(u,.810),61),{pitch:.0068,length:.0025,width:.00057,lift:.00112});
  for(const u of [.028,.972])strip(spine,piping,line(collar,u),.00136);
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const lead=a.s<0;
   const cap=(u,v)=>{
    const q=2*u-1,t=q*(1.180+.141*v)+a.s*(.116-.277*v);
    const y=((lead?.025:.015)-(lead?.071:.054)*v-.018*q*q+.012*q*a.s*v)*L;
    const run=Math.max(0,Math.min(.31,(.024-y/L)/.487));
    const sl=ownSleeve?sleevePanels(run,b,L,a,'fitted-linen'):null;
    const [rx,rz,z,x]=sl?[sl.ux,sl.uz,sl.uc,sl.ux0]:ringAt(a.bicep,y);
    const lift=(sl?.0024:.0042)+.0026*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const drop=sl?crownSlope(run,Math.sin(t)*a.s,L,true):0;
    return [x+(rx+lift)*Math.sin(t),y+drop,z+(rz+lift)*Math.cos(t)];
   };
   surface(a.arm,lead?char:wool,cap,38,24);
   strip(a.arm,wool,edge(cap,.927),.00146);
   const count=lead?5:3;
   for(let i=0;i<count;i++){
    const blade=(u,v)=>{
     const q=2*u-1,arch=Math.sin(Math.PI*v),stem=(i+.62)/count;
     const splay=a.s*(.045+.018*(i%2))*v*v;
     const [x,y,z]=cap(stem+q*(.53/count-.028*v)*arch**.63+splay,.091+.741*v);
     return [x,y-(lead?.0065:.0042)*v**3,z+.0016+.0028*arch*(1-q*q)];
    };
    surface(a.arm,i%2?char:velvet,blade,18,22);
    strip(a.arm,glaze,line(blade,.58),.00113);
   }
  }
 }
 if(slot==='pants'){
  // Flat velvet trouser rise, swept into the bodice. The seam is
  // laid into the cloth rather than drawn as a rigid hip cylinder.
  const rise=(u,v)=>{
   const t=(u-.5)*Math.PI*2,c=Math.cos(t),s=Math.sin(t);
   const y=(-.080+.106*v+.015*Math.abs(c)*(1-v)**2)*L;
   const r=1/Math.hypot(s/(b.hip+.006+.006*v),c/(.105*b.depth+.014-.006*v));
   const dart=.0017*Math.sin(11*t+v*3.2)*Math.sin(Math.PI*v);
   return [(r+dart)*s,y,.013+(r+dart)*c];
  };
  surface(spine,wool,rise,64,23);
  for(const side of [-1,1]){
   const gusset=(u,v)=>{
    const t=.5+side*(.144+.065*v)+(u-.5)*(.044-.015*v);
    const a=(t-.5)*2*Math.PI,[x,y,z]=rise(t,.118+.727*v);
    const w=.0016+.00091*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+w*Math.sin(a),y,z+w*Math.cos(a)];
   };
   surface(spine,velvet,gusset,21,24);
   sew(spine,thread,line(gusset,side>0?.19:.81),{pitch:.0079,length:.00255,width:.00053,lift:.00097});
  }
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.010,.011);
   const shin=kit.boots==='cinder-witch-boots-0'?
    [row(-.399*L,.034,.042),row(-.308*L,.039,.047),row(-.213*L,.049,.054),row(.013*L,b.leg*.57,.056,.011)]:fit(l.shin,.009,.010);
   clothFrames.push(fitTrouserLeg(wool,l,L,trousers,shin));
   const panel=(u,v)=>{
    const q=2*u-1,t=s*(.92-.15*v)+q*(.46+.19*v);
    const y=(-.332+.348*v+.019*q*q)*L,[rx,rz,z,x]=ringAt(trousers,y);
    const ease=.0042*Math.exp(-((q-.25*s+.16*v)**2)/.057)*Math.sin(Math.PI*v);
    return [x+(rx+.003+ease)*Math.sin(t),y,z+(rz+.004+ease)*Math.cos(t)];
   };
   surface(l.upper,velvet,panel,34,22);
   for(const u of [.06,.94])strip(l.upper,char,line(panel,u),.0017);
   strip(l.upper,glaze,curve(v=>panel(.5-.2*Math.sin(v*Math.PI),v)),.0032);
   for(const v of [.122,.33,.55]){
    const [x,y,z]=panel(.81,v);ball(l.upper,brass,x,y,z+.007,.005,.005,.0028);
   }
   const lower=(u,v)=>{
    const t=(2*u-1)*1.18,bulge=.008*Math.sin(Math.PI*v);
    return [(.047+.014*v+bulge)*Math.sin(t),(-.084+.112*v)*L,.015+(.050+.022*v+bulge)*Math.cos(t)];
   };
   surface(l.lower,char,lower,24,16);
   strip(l.lower,velvet,edge(lower,.14),.0035);
  }
 }
 if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.foot,char,[row(-.071,.049,.104,.052),row(-.063,.052,.108,.052),row(-.052,.052,.107,.052)]);
   const foot=(u,v)=>{
    const t=(u-.5)*Math.PI*2,c=Math.cos(t),f=Math.max(0,c);
    const rx=(.051-.014*v)*(.94+.06*f);
    return [rx*Math.sin(t)+side*.008*f**4*(1-.56*v),-.053+.075*v+.008*c*c*v,.052+(.108-.041*v)*c];
   };
   surface(l.foot,char,foot,47,24);
   strip(l.foot,char,edge(foot,.081),.00186);
   const laceBed=(u,v)=>{
    const [x,y,z]=foot(.51+(u-.5)*(.354-.128*v),.214+.688*v);
    return [x,y+.0026,z+.0029];
   };
   surface(l.foot,velvet,laceBed,23,24);
   for(const u of [.10,.90])sew(l.foot,brass,curve(v=>laceBed(u,v),28),{pitch:.0069,length:.0022,lift:.00115,width:.00056});
   for(const v of [.18,.41,.63,.85])strip(l.foot,char,edge(laceBed,v),.00166);
   const spat=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.415+.191*v+.009*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const fold=.0035*Math.sin(7.7*t+16*v)*(1-v)**2;
    return [x+(rx+.009+fold)*Math.sin(t),y,z+(rz+.010+fold)*c];
   };
   surface(l.lower,char,spat,44,26);
   clothFrames.push(fitAnkleGusset(l,char,u=>foot(u,.962),u=>spat(u,.181)));
   strip(l.lower,glaze,edge(spat,.950),.00205);
   const closure=(u,v)=>{
    const [x,y,z]=spat(.5+side*.115+(u-.5)*(.221-.052*v)-side*.046*v,.13+.745*v);
    return [x+side*.0019,y,z+.0038];
   };
   surface(l.lower,wool,closure,25,27);
   for(const u of [.091,.91])strip(l.lower,char,line(closure,u),.00145);
   for(const v of [.22,.43,.65,.84]){
    const [x,y,z]=closure(.62,v);ball(l.lower,brass,x,y,z+.0021,.0032,.0032,.0017);
   }
  }
 }
 if(slot==='robe'){
  const coat=fittedFieldShell(L,b,pattern,.34,{chestBridge:true});
  const bodice=finish(0x402733,'velvet'),garnet=finish(0x723b43,'wool');
  const lap=finish(0x7f4b47,'silk'),ash=finish(0x372831,'wool');
  const at=(u,v,d=0)=>{
   const t=(u-.5)*2*Math.PI,[x,y,z]=coat(u,v);
   return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
  };
  surface(spine,bodice,coat,60,36);
  for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,bodice,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
  const collar=(u,v)=>{
   const t=.42+(2*Math.PI-.84)*u,c=Math.cos(t),back=Math.max(0,-c);
   const [x,y,z]=coat((.5+t/(2*Math.PI))%1,.991-.017*v);
   const roll=Math.sin(Math.PI*v),draw=(.067+.127*back)*v;
   return [x*(1-draw)+.003*Math.sin(t)*roll,y+(.008+.023*back)*v*L+.0037*roll,.015+(z-.015)*(1-draw)+.003*c*roll];
  };
  surface(spine,char,collar,58,18);
  const stitch=(parent,path)=>sew(parent,brass,path,{pitch:.0069,length:.00245,lift:.00115,width:.00061});
  stitch(spine,curve(u=>collar(u,.884),54));
  for(const s of [-1,1]){
   const lapel=(u,v)=>{
    const q=2*u-1,t=.5+s*(.019+.126*v)+q*(.010+.064*Math.sin(Math.PI*v*.8)**1.1);
    const roll=.0035+.0067*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return at(t,.295+.694*v+.025*q*s*v,roll);
   };
   surface(spine,lap,lapel,30,36);
   stitch(spine,curve(v=>lapel(s<0?.86:.14,v),41));
   if(s>0){
    const [x,y,z]=lapel(.52,.151);
    ball(spine,brass,x,y,z+.0027,.0052,.0052,.0021);
   }
  }
  // Woven sash has a curved upper edge following the natural waist
  // and two tension folds converging into its off-centre clasp.
  const sash=(u,v)=>{
   const t=(u-.5)*2*Math.PI,front=Math.cos(t),draw=Math.sin(t+.63);
   const y=.096+(.096+.019*front)*v+.023*draw*(.35+.65*v);
   const pinch=(.0029+.0015*Math.cos(15.9*v+1.54*draw))*Math.sin(Math.PI*v);
   return at(u,y,.00325+pinch);
  };
  surface(spine,garnet,sash,62,18);
  for(const k of [.115,.873])stitch(spine,curve(u=>sash(u,k),62));
  // A pair of dark darts breaks the back panel where it is drawn in.
  for(const s of [-1,1]){
   const dart=(u,v)=>{
    const t=.5+s*(.408-.014*v)+(u-.5)*(.019+.036*v*Math.sin(Math.PI*v));
    return at(t,.264+.465*v,.0017+.0028*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,ash,dart,14,32);
   stitch(spine,curve(v=>dart(.68,v),32));
  }
  const [fx,fy,fz]=sash(.56,.55);
  ball(spine,glaze,fx,fy,fz+.0033,.0086,.0068,.0028);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.010,.011),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(wool,l,L,trousers,shin));
   for(const back of [false,true]){
    const pivot=follow(l.upper,s,back,back?.73:.81,trousers),z=back?-1:1;
    const cut=fieldTail(L,b,l,s,back,coat,.482,.514);
    const sweep=(u,v)=>{
     const q=2*u-1;
     const [x,y,z0]=cut(.5+(u-.5)*(1-.039*v),v);
     // Release the cloth only where the thigh actually moves under it.
     // The waist seam and the outer bias taper stay close.
     const cling=Math.sin(Math.PI*v)*.0066;
     const flare=(back?.0090:.0056)*v**3;
     const ease=(back?.006:.015)*Math.exp(-((q+.35*s)**2)/.35)*Math.exp(-((v-.70)**2)/.079);
     return [x+s*.0125*v*v,y+(.022+.051*q*q)*v*v*L,
      z0+z*(flare-cling+ease+.0044*Math.sin(7*q+4*v)*Math.sin(Math.PI*u)*v)];
    };
    surface(pivot,back?garnet:bodice,sweep,48,32);
    // The turned facing follows the diagonal overlap and hangs from
    // the same joint as the coat. Embroidery sits on the facing panel.
    const facing=(u,v)=>{
     const q=2*u-1,opening=s>0?.425:.545;
     const drift=s*(-.051+.049*v+.020*Math.sin(Math.PI*v));
     const spread=(s>0?.054:.044)+(s>0?.145:.118)*v**1.40;
     const uu=opening+drift+spread*q;
     const [x,y,z0]=sweep(uu,.194+.712*v+.023*q*s*v);
     const pleat=.0063*Math.exp(-((q-.19*s)**2)/.102)*Math.sin(Math.PI*v*.92)+.0026*Math.sin(Math.PI*u);
     return [x+.0011*q*v,y,z0+z*(.0026+pleat)];
    };
    const satin=finish(back?0x56313d:s>0?0x8a4249:0x71394c,back?'wool':'silk');
    surface(pivot,satin,facing,38,37);
    for(const u of [.059,.931])stitch(pivot,curve(v=>facing(u,v),56));
    if(!back)stitch(pivot,curve(u=>facing(u,.930),42));
    if(!back&&s>0){
     const rim=(u,v)=>{const [x,y,z]=facing(.079+.028*Math.sin(Math.PI*v)+.026*u,v);return [x,y,z+.0007+Math.sin(Math.PI*u)*.0011];};
     surface(pivot,finish(0x754d4a,'linen'),rim,7,34);
    }
    const bind=(u,v)=>{
     const [x,y,z0]=sweep(u,.947+.049*v);
     return [x,y,z0+z*(.0015+.0011*Math.sin(Math.PI*v))];
    };
    surface(pivot,char,bind,52,9);
    stitch(pivot,curve(u=>bind(u,.68),57));
    for(const u of [.11,.901])stitch(pivot,curve(v=>sweep(u,v),43));
   }
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   const wrist=(u,v,lift=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t);
    const y=(-.218+.064*v+.009*c*Math.sin(v*Math.PI*.61))*L;
    const [rx,rz,z,x]=ringAt(a.forearm,y);
    const fold=.0013*Math.sin(7*t-9*v)*Math.sin(Math.PI*v)*Math.max(0,c);
    const ease=(ownSleeve?.0069:.0051)+fold+.0011*(1-v)**2+lift;
    return [x+(rx+ease)*Math.sin(t),y,z+(rz+ease)*c];
   };
   surface(a.fore,char,(u,v)=>wrist(u,v),41,26);
   for(const v of [.12,.891])sew(a.fore,brass,edge(wrist,v),{pitch:.0077,length:.00212,width:.00053,lift:.00083});
   const fold=(u,v)=>wrist((u+.084*a.s*v+1)%1,.766+.166*v,.0012+.0016*Math.sin(Math.PI*v));
   surface(a.fore,piping,fold,40,12);
   const strap=(u,v)=>wrist(u,.419+.204*v+.026*Math.sin((u-.5)*Math.PI*2)*a.s,.0016+.0009*Math.sin(Math.PI*v));
   surface(a.fore,wool,strap,41,12);
   const enamel=(u,v)=>{
    const q=2*u-1,w=(.086+.043*Math.sin(Math.PI*v))*Math.sin(Math.PI*v*.92)**.58;
    return wrist(.50+q*w,.244+.510*v,.0024+.0024*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(a.fore,glaze,enamel,28,20);
   for(const u of [.121,.879])strip(a.fore,brass,line(enamel,u),.00122);
   const [x,y,z]=enamel(.5,.48);ball(a.fore,iron,x,y,z+.00172,.0030,.0048,.00166);
   // The fitted skin shader supplies the articulating glove; no floating hand overlay.
  }
 }
}

let ashSilk;
function leafBrocade(){
 if(!ashSilk){
  const w=144,h=288,data=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=(x+.5)/w,v=(y+.5)/h,border=Math.min(u,1-u);
   const row=(v*7.5)%1,a=(u+.054*Math.sin(2*Math.PI*row))%1;
   const dx=Math.abs(a-.5),ridge=.173*Math.sin(Math.PI*row)**.94;
   const vein=border>.176&&Math.abs(dx-ridge)<.012;
   const rib=border>.177&&dx<.0047&&row>.105&&row<.93;
   const rim=(border>.052&&border<.071)||(border>.104&&border<.118);
   const yarn=.936+.048*Math.sin(1.53*x+2.04*y);
   const c=rim?[162,118,91]:vein||rib?[181,119,100]:[125,55,63],i=(y*w+x)*4;
   for(let k=0;k<3;k++)data[i+k]=Math.round(c[k]*yarn);
   data[i+3]=255;
  }
  ashSilk=new T.DataTexture(data,w,h,T.RGBAFormat,T.UnsignedByteType);
  ashSilk.colorSpace=T.SRGBColorSpace;ashSilk.magFilter=T.LinearFilter;
  ashSilk.minFilter=T.LinearMipmapLinearFilter;ashSilk.generateMipmaps=true;ashSilk.needsUpdate=true;
 }
 const m=finish(0xffffff,'silk');m.map=ashSilk;m.userData.surfaceUV=true;return m;
}

export function fitAshRegent(slot,{spine,b,L,arms,legs,kit,pattern,clothFrames},{surface,strip,ball,material,loft,row,fit,follow}){
 const velvet=finish(0x462a35,'velvet'),damson=finish(0x643644,'wool'),coal=finish(0x372b32,'hide');
 const soft=finish(0x9f6e5b,'silk'),thread=material(0xbaa38c,.91),brass=material(0xa68a6a,.58,.41);
 const curve=(n,f)=>Array.from({length:n},(_,j)=>f(j/(n-1)));
 const edge=(f,v,n=49)=>curve(n,u=>f(u,v)),line=(f,u,n=48)=>curve(n,v=>f(u,v));
 const sewEdge=(p,path)=>sew(p,thread,path,{pitch:.0079,length:.00255,width:.00053,lift:.00109});
 if(slot==='shoulders'){
  // Cut the point over the sleeve crown; carry the hem with the arm.
  const brocade=leafBrocade(),lined=kit.body==='cinder-witch-body-1'||kit.robe==='cinder-witch-robe-0'||kit.robe==='cinder-witch-robe-1';
  for(const a of arms){
   const leaf=(u,v,raise=0)=>{
    const q=2*u-1,w=.59+.86*Math.sin(Math.PI*(.16+.69*v))-.49*v**3;
    const t=a.s*(.76+.66*v)+q*w,run=.011+.208*v+.021*q*q+.015*a.s*q;
    const armY=(.024-.487*run)*L;
    const [rx,rz,zc,xc]=ringAt(a.bicep,armY);
    const sl=sleevePanels(run,b,L,a,'fitted-linen');
    const relief=(lined?.0061:.0105)+raise+.0031*(1-q*q)*Math.sin(Math.PI*v);
    const x=lined?sl.ux:rx,z=lined?sl.uz:rz;
    return [xc+(x+relief)*Math.sin(t),armY+crownSlope(run,Math.sin(t)*a.s,L,true),zc+(z+relief)*Math.cos(t)];
   };
   surface(a.arm,coal,leaf,34,30);
   const upper=(u,v)=>leaf(.121+.758*u,.108+.774*v,.0016);
   surface(a.arm,brocade,upper,28,29);
   for(const u of [.065,.932])sewEdge(a.arm,line(upper,u,29));
   for(const v of [.16,.31]){
    const [x,y,z]=leaf(.384,v,.0028);
    ball(a.arm,brass,x,y,z+Math.sign(z)*.0016,.004,.0037,.002);
   }
  }
  return;
 }
 if(slot==='pants'){
  const trouser=finish(0x352d36,'wool'),braid=finish(0x876359,'linen');
  const rise=(u,v)=>{
   const t=(u-.5)*2*Math.PI,s=Math.sin(t),c=Math.cos(t);
   const y=(-.106+.143*v+.015*c*(1-v)**2)*L;
   const shape=1/Math.hypot(s/(b.hip+.013-.008*v),c/(.108*b.depth+.014-.008*v));
   return [shape*s,y,.014+shape*c];
  };
  surface(spine,trouser,rise,53,26);
  sewEdge(spine,edge(rise,.924,56));
  for(const l of legs){
   const main=fit(l.thigh,.007,.008), lower=kit.boots==='cinder-witch-boots-1'?
    [row(-.409*L,.030,.033),row(-.300*L,.037,.042),row(-.239*L,.043,.048),row(-.149*L,.049,.053),row(.011*L,b.leg*.59,.060,.013)]:fit(l.shin,.006,.007);
   clothFrames.push(fitTrouserLeg(trouser,l,L,main,lower));
   const side=l===legs[0]?-1:1;
   const outer=(u,v)=>{
    const angle=side*(1.392+.075*Math.sin(3.3*v))+(2*u-1)*(.088+.022*Math.sin(Math.PI*v));
    const y=(-.381+.393*v)*L,[rx,rz,z,x]=ringAt(main,y);
    return [x+(rx+.0033)*Math.sin(angle),y,z+(rz+.0033)*Math.cos(angle)];
   };
   surface(l.upper,damson,outer,8,34);
   strip(l.upper,braid,line(outer,.455,41),.00087);
   sewEdge(l.upper,line(outer,.801,42));
  }
  return;
 }
 if(slot==='gloves'){
  const piping=finish(0x765257,'silk'),grip=finish(0x37292c,'hide');
  for(const a of arms){
   const cuff=(u,v,lift=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),tip=Math.max(0,c);
    const y=(-.209+.061*v+.015*tip*v**2)*L;
    const [rx,rz,z,x]=ringAt(a.forearm,y);
    const roll=.0035*Math.sin(Math.PI*v)*Math.sin(5*t-7*v)*tip;
    const ease=.0075+roll+lift;
    return [x+(rx+ease)*Math.sin(t),y,z+(rz+ease)*c];
   };
   surface(a.fore,coal,(u,v)=>cuff(u,v),43,21);
   for(const v of [.090,.923])sewEdge(a.fore,edge(cuff,v,47));
   const closing=(u,v)=>cuff(.5+a.s*(.07-.102*v)+(u-.5)*(.172-.035*v),.21+.61*v,.0014);
   surface(a.fore,piping,closing,15,23);
   for(const u of [.091,.913])sewEdge(a.fore,line(closing,u,31));
   for(const v of [.18,.44,.70]){
    const [x,y,z]=closing(.61,v);ball(a.fore,brass,x,y,z+.00225,.0031,.0029,.0018);
   }
   const tab=(u,v)=>cuff(.05+(u-.5)*.238,.313+.486*v,.00117);
   surface(a.fore,grip,tab,17,19);
  }
  return;
 }
 if(slot==='boots'){
  const sole=finish(0x30292a,'hide'),leather=finish(0x4c3240,'hide'),suede=finish(0x5b3c43,'velvet');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   const last=(u,v)=>{
    const t=(u-.5)*Math.PI*2,c=Math.cos(t),toe=Math.max(0,c),s=Math.sin(t);
    const px=(.045+.005*toe-.011*v)*(.96+.042*toe);
    return [(px*s)+side*.007*toe**3*(1-v*.51),-.059+.084*v-.007*v*c+.004*toe**6,.046+(.101-.054*v)*c];
   };
   const soleWall=(u,v)=>{const [x,y,z]=last(u,0);return [x*(1+.032*Math.sin(Math.PI*v)),y-.010*v,.046+(z-.046)*(1+.014*Math.sin(Math.PI*v))];};
   surface(l.foot,sole,soleWall,44,8);
   surface(l.foot,leather,last,48,27);
   strip(l.foot,sole,edge(last,.094),.00106);
   const toePanel=(u,v)=>last(.5+(u-.5)*(.643-.342*v),.115+.48*v);
   sewEdge(l.foot,edge(toePanel,.46,51));
   const shaft=(u,v)=>{
    const t=(u-.5)*Math.PI*2,c=Math.cos(t),y=(-.420+.173*v+.008*c*v**4)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),relief=.0079+.0028*Math.sin(8*t-9*v)*Math.sin(Math.PI*v)*(1-v);
    return [x+(rx+relief)*Math.sin(t),y,z+(rz+relief)*c];
   };
   clothFrames.push(fitAnkleGusset(l,leather,u=>last(u,.96),u=>shaft(u,.15)));
   surface(l.lower,leather,shaft,48,27);
   const tongue=(u,v)=>{
    const [x,y,z]=shaft(.499+.020*side*v+(u-.5)*(.322-.071*v),.057+.861*v);
    return [x,y,z+.00187+.0024*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(l.lower,suede,tongue,23,27);
   for(const u of [.093,.904])sewEdge(l.lower,line(tongue,u,38));
   for(let n=0;n<5;n++){
    const y=.149+.14*n;
    const lace=(u)=>{const [x,p,z]=tongue(.17+.66*u,y+.059*u*(n%2?-1:1));return [x,p,z+.00175+.00149*Math.sin(Math.PI*u)];};
    strip(l.lower,sole,curve(18,lace),.00113);
   }
   sewEdge(l.lower,edge(shaft,.929,52));
  }
  return;
 }
 if(slot==='robe'){
  // Bodice under the revers and trousers inside the coat. Each split
  // tail is anchored to one waist quadrant so the centre vent can open.
  const ctx={spine,b,L,arms,legs,kit,pattern,clothFrames},fn={surface,strip,ball,material,loft,row,fit,follow};
  fitAshRegent('body',ctx,fn);fitAshRegent('pants',ctx,fn);
  const coat=fittedFieldShell(L,b,pattern,.226,{chestBridge:true});
  const faced=finish(0x572c43,'velvet'),lining=finish(0x582b39,'silk'),brocade=leafBrocade();
  const at=(u,v,depth=0)=>{
   const t=(u-.5)*2*Math.PI,[x,y,z]=coat(u,v);
   return [x+depth*Math.sin(t),y,z+depth*Math.cos(t)];
  };
  const back=(u,v)=>{
   const t=(.099+.213*v)+u*(.803-.424*v),fold=.005*Math.sin(9.4*u+1.7*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return at((t+.5)%1,.001+.989*v,.0053+fold+.0027*Math.sin(Math.PI*u));
  };
  surface(spine,faced,back,46,41);
  for(const s of [-1,1]){
   const lapel=(u,v)=>{
    const q=2*u-1,fold=Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const t=.504+s*(.155*v+.070)+q*(.014+.030*Math.sin(Math.PI*v*.78));
    return at(t,.393+.598*v-.044*s*q*v,.00441+.0051*fold);
   };
   surface(spine,brocade,lapel,23,35);
   sewEdge(spine,line(lapel,s<0?.073:.927,38));
  }
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.008,.009);
   for(const rear of [true,false]){
    const z=rear?-1:1,pivot=follow(l.upper,s,rear,rear?.73:.81,thigh);
    const cut=fieldTail(L,b,l,s,rear,coat,rear?.502:.385,rear?.53:.48);
    const tail=(u,v,depth=0)=>{
     const q=2*u-1,t=.5+(u-.5)*(rear?.96:.87)-.041*s*v*v;
     const [x,y,pz]=cut(t,v),pull=.0061*Math.sin(8.5*u+2.6*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     const vent=(rear?.062:.049)*Math.max(0,s*q)*v**2;
     return [x+s*(.003+.012*v*v),y+L*(vent+.024*q*q*v*v),pz+z*(depth+.0051+pull+.011*v*v+.008*Math.sin(Math.PI*v))];
    };
    surface(pivot,rear?faced:velvet,(u,v)=>tail(u,v),47,34);
    const returnEdge=(u,v)=>tail(u,.893+.103*v,-.0014);
    surface(pivot,lining,returnEdge,42,12);
    const seam=(u,v)=>tail((s<0?.92:.061)+(u-.5)*.035,.104+.861*v,.00121);
    surface(pivot,coal,seam,8,39);
    sewEdge(pivot,line(seam,.48,48));sewEdge(pivot,edge(returnEdge,.862,55));
   }
  }
  return;
 }
 const cut=fittedFieldShell(L,b,pattern,.226,{chestBridge:true});
 const shell=(u,v,d=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=cut(u,v),rear=Math.max(0,-Math.cos(t));
  const d0=d+(.0066+.0107*rear)*Math.pow(1-Math.min(1,v/.230),1.49);
  return [x+d0*Math.sin(t),y,z+d0*Math.cos(t)];
 };
 for(const [a,z] of [[0,.241],[.241,.5],[.5,.759],[.759,1]])surface(spine,velvet,(u,v)=>shell(a+(z-a)*u,v),27,38);
 for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,velvet,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
 const corset=(u,v,d=0)=>{
  const q=2*u-1,m=.503+.022*v+.012*Math.sin(Math.PI*v),w=.131-.053*v+.039*Math.sin(Math.PI*v*.89);
  const fold=.0034*Math.exp(-((q+.28-.17*v)**2)/.121)*Math.sin(Math.PI*v);
  return shell(m+q*w,.117+.742*v+.036*q*q*v,.00331+.00429*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+fold+d);
 };
 surface(spine,leafBrocade(),(u,v)=>corset(u,v),46,41);
 for(const side of [-1,1]){
  const dart=(u,v)=>corset((side<0?.046:.851)+.103*u,.067+.866*v,.00174+.00121*Math.sin(Math.PI*u));
  surface(spine,damson,dart,13,34);
  sewEdge(spine,line(dart,side<0?.743:.257));
 }
 for(const v of [.268,.454,.637]){
  const cross=(u,k)=>corset(.337+.315*u,v-.018+.031*k+(u-.5)*.021,
   .00213+.00175*Math.sin(Math.PI*k)*Math.sin(Math.PI*u));
  surface(spine,coal,cross,29,11);sewEdge(spine,edge(cross,.78,41));
  for(const u of [.131,.867]){
   const [x,y,z]=cross(u,.54);ball(spine,brass,x,y,z+.00216,.0035,.0039,.0018);
  }
 }
 const collar=(u,v)=>{
  const t=.654+u*(2*Math.PI-1.308),back=Math.max(0,-Math.cos(t)),[x,y,z]=shell((.5+t/(2*Math.PI))%1,.992-.012*v);
  const fold=(.054+.139*back)*v;
  return [x*(1-fold),y+(.008+.028*back)*Math.sin(1.57*v)*L,.015+(z-.015)*(1-fold)];
 };
 surface(spine,coal,collar,62,21);sewEdge(spine,edge(collar,.893,65));
 const sash=(u,v)=>shell(u,.069+.064*v+.008*Math.sin((u-.5)*Math.PI*2),.00411+.00151*Math.sin(Math.PI*v));
 surface(spine,damson,sash,63,13);sewEdge(spine,edge(sash,.82,67));
 const tie=(u,v)=>{
  const q=2*u-1,[x,y,z]=sash(.599+q*.052*Math.sin(.48+1.99*v),.092+.79*v);
  return [x,y,z+.00202+.0035*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
 };
 surface(spine,soft,tie,29,18);sewEdge(spine,edge(tie,.81,40));
}

const courtTexture=new Map();
function courtEmbroidery(ember){
 if(!courtTexture.has(ember)){
  const W=224,H=256,rgb=new Uint8Array(W*H*4);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const u=(x+.5)/W,v=(y+.5)/H,row=(v*5.6)%1;
   const gate=Math.abs(u-.50),cent=.50+.081*Math.sin(v*21.6);
   const stem=(u-cent)-.071*Math.sin(row*6.283);
  const wire=Math.abs(stem)<.006;
   const side=stem<0?-1:1,leaf=stem*side;
   const bias=(row-(side<0?.345:.647))*1.75;
   const taper=.027*Math.max(0,1-Math.abs(leaf-.083)/.080);
   const petal=leaf>.012&&leaf<.155&&(Math.abs(bias-leaf*1.15)<taper||Math.abs(bias-leaf*.43)<taper*.55);
   const filigree=(wire||petal)&&gate<.280;
   const edge=gate>.399&&gate<.411||gate>.367&&gate<.374;
   const flat=ember?[111,52,59]:[52,105,94],high=ember?[202,155,111]:[171,157,109];
   const dye=(filigree||edge)?high:flat;
   const fiber=.957+.019*Math.sin(x*2.92+y*1.65)+.024*Math.sin(y*3.21-x*1.905);
   const i=(y*W+x)*4;
   for(let c=0;c<3;c++)rgb[i+c]=Math.round(dye[c]*fiber);
   rgb[i+3]=255;
  }
  const tex=new T.DataTexture(rgb,W,H,T.RGBAFormat,T.UnsignedByteType);
  tex.colorSpace=T.SRGBColorSpace;tex.minFilter=T.LinearMipmapLinearFilter;
  tex.magFilter=T.LinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;courtTexture.set(ember,tex);
 }
 const m=finish(0xffffff,'silk');m.roughness=.64;m.map=courtTexture.get(ember);m.userData.surfaceUV=true;
 return m;
}
export function fitSilkPortrait(ember,{spine,b,L,arms,legs,kit,pattern,clothFrames,ravene=false},{surface,strip,ball,material,loft,row,fit,follow}){
 const base=finish(ravene?0x292830:ember?0x6a3442:0x335758,'velvet'),lining=finish(ravene?0x544554:ember?0xa27a61:0x779588,'silk');
 const ribbon=finish(ravene?0x343b48:ember?0x854552:0x779068,'silk'),pants=finish(ravene?0x2d3037:ember?0x4d303d:0x314d49,'linen');
 const thread=material(0xccae7e,.75,.26),medal=finish(ember?0xba8c62:0xada278,'bronze');
 const embroider=courtEmbroidery(ember),step=(f,n=43)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const line=(f,u,n)=>step(v=>f(u,v),n),edge=(f,v,n)=>step(u=>f(u,v),n);
 const stitch=(p,path)=>sew(p,thread,path,{pitch:.0072,length:.00241,width:.00058,lift:.00114});
 const cut=fittedFieldShell(L,b,pattern,.148,{chestBridge:true});
 const layer=(u,v,d=0)=>{
  const t=(u-.5)*Math.PI*2,front=Math.max(0,Math.cos(t));
  const notch=(ravene?.14:ember?.079:.038)*front**5*(v**7);
  const [x,y,z]=cut(u,v-notch);
  const rise=d+(ravene?.0035:.0077)*(1-Math.min(1,v/.218))**1.45;
  return [x+rise*Math.sin(t),y,z+rise*Math.cos(t)];
 };
 surface(spine,base,(u,v)=>layer(u,v),67,43);
 for(const a of arms){
  if(!ravene)clothFrames.push(fitTailoredSleeve(spine,ember?finish(0x794c4e,'silk'):lining,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true,compression:true}));
  const cuff=(u,v)=>{
   const t=(u-.5)*Math.PI*2,c=Math.cos(t),y=(-.205+.033*v+.008*c*v*v)*L;
   const [rx,rz,z,x]=ringAt(a.forearm,y),d=ravene?.0034+.0015*Math.sin(Math.PI*v):.0055+.0021*Math.sin(Math.PI*v);
   return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
  };
  surface(a.fore,ribbon,cuff,44,13);stitch(a.fore,edge(cuff,.832,55));
  if(ravene){
   const facing=finish(0x51414d,'silk'),snap=finish(0xa8946c,'bronze');
   const vent=(u,v)=>{
    const [x,y,z]=cuff(.56+.033*u-.018*v,.18+.70*v);
    return[x,y,z+.0017+.0011*Math.sin(Math.PI*u)];
   };
   surface(a.fore,facing,vent,8,16);
   const [x,y,z]=vent(.50,.57);ball(a.fore,snap,x,y,z+.0015,.0026,.0028,.0012);
  }
 }
 const bodice=(u,v,d=0)=>{
  const q=2*u-1,w=ravene?.083+.045*v*v:(ember?.151:.138)-.053*v+.036*Math.sin(Math.PI*v);
  const m=ravene?.53-.093*v+.057*Math.sin(Math.PI*v):(ember?.463:.62)+(ember?.185:-.121)*v+.019*Math.sin(Math.PI*v);
  return layer(m+q*w,.109+.827*v+.029*q*v,.00489+d+.00369*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
 };
 const frontInset=surface(spine,ravene?finish(0x41303e,'silk'):embroider,(u,v)=>bodice(u,v),51,43);
 if(ravene){
  frontInset.name='Black Tides / curved silk inset';
  const bound=(u,v)=>bodice(.38+.24*u,.056+.897*v,.00116);
  surface(spine,ribbon,bound,24,34);
  for(const u of [.071,.939])stitch(spine,line(bound,u,63));
  // Two graded collar patterns, not a painted line on the shell.
  // The dark roll broadens behind the collarbone and the warm facing
  // stops short of the arm seam. Keep the centre-front closure exposed.
  const linen=finish(0xc2b6a6,'linen'),charcoal=finish(0x23232b,'velvet');
  const collarBound=(u,v,side,d=0)=>{
   const lift=Math.sin(Math.PI*u)*Math.sin(Math.PI*v*.87);
   const tangent=.025+.112*v-.024*Math.sin(Math.PI*v);
   const width=(.010+.034*Math.sin(Math.PI*v)**.87)*(1-.39*v);
   return layer(.5+side*(tangent+width*(u-.5)),.655+.321*v+.014*lift,
     .0038+d+.0064*lift);
  };
  for(const side of [-1,1]){
   surface(spine,charcoal,(u,v)=>collarBound(u,v,side),31,46).name='Black Tides / rolled velvet collar';
   const inset=(u,v,d=0)=>collarBound(.10+.56*u,.039+.918*v,side,.00145+d);
   surface(spine,linen,inset,22,45).name='Black Tides / folded linen facing';
   stitch(spine,line((u,v)=>inset(u,v,.0007),.12,58));
  }
  const wine=finish(0x68394b,'silk'),bone=finish(0xbca894,'bronze'),shadow=finish(0x261d2b,'velvet');
  const braid=(u,v,d=0)=>{
   const w=.026+.052*Math.sin(Math.PI*v)**1.7,a=.884-.55*v+.071*Math.sin(2*Math.PI*v);
   return bodice(a+(u-.5)*w,.222+.753*v,.0025+d+.0008*Math.sin(Math.PI*u));
  };
  const trim=surface(spine,wine,braid,19,45);trim.name='Black Tides / garnet diagonal binding';
  for(const u of [.06,.94])strip(spine,bone,step(v=>braid(u,v,.0005)),.00074);
  for(const v of [.23,.37,.51,.65,.79]){
   const buckle=(u,k,d=0)=>{
    const a=u*2*Math.PI,sq=Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.61;
    const sy=Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.61;
    return braid(.50+.93*k*sq,v+.031*k*sy,.0021+d+.0012*(1-k*k));
   };
   surface(spine,bone,(u,k)=>buckle(u,k),28,10);
   surface(spine,shadow,(u,k)=>buckle(u,.73*k,.00085),28,10);
   surface(spine,wine,(u,k)=>buckle(u,.51*k,.00159),25,10);
  }
 }
 for(const u of [.057,.943])stitch(spine,line(bodice,u,55));
 const rolled=(u,v)=>{
  const t=.63+(2*Math.PI-1.26)*u,rear=Math.max(0,-Math.cos(t)),[x,y,z]=layer((.5+t/(2*Math.PI))%1,.994-.025*v);
  const fold=(.030+.075*rear)*v,relief=.00255+.00221*Math.sin(Math.PI*v);
  return [x*(1-fold)+relief*Math.sin(t),y+(.0061+.014*rear)*L*Math.sin(Math.PI*v*.66),.015+(z-.015)*(1-fold)+relief*Math.cos(t)];
 };
 surface(spine,ribbon,rolled,65,18);stitch(spine,edge(rolled,.770,69));
 const obi=(u,v)=>{
  const t=(u-.5)*2*Math.PI,front=Math.cos(t);
  const fold=ravene?.0048+.00188*Math.sin(Math.PI*v)+.00072*Math.sin(13*v-1.12*t)*Math.sin(Math.PI*v):.0038+.00282*Math.sin(Math.PI*v)+.00192*Math.sin(8*v+1.35*t)*Math.sin(Math.PI*v);
  const fit=ravene?.128+.064*v+.011*front+.012*Math.sin(t-.37)*v:.095+.121*v+.019*front+.028*Math.sin(t)*v;
  return layer(u,fit,fold);
 };
 surface(spine,ribbon,obi,64,19);
 for(const v of [.094,.853])stitch(spine,edge(obi,v,67));
 if(ravene){
   // This cutaway is cut as one curved piece off the live waist pattern.
   // The closure starts under the belt and is supported until it ends at
   // the thighs; the rear panels overlap under its routed facing.
   const frontLapel=(u,v,d=0)=>{
    const t=-1.55+3.10*u,c=Math.cos(t),hem=(.066-.028*c+.009*Math.sin(t))*L;
    const [x,y,z]=layer(.5+t/(2*Math.PI),.140-.076*v,.0038+d);
    const flare=(.0025+.0105*v*v)*(1-.50*c);
    return [x+flare*Math.sin(t),y-hem*v,z+flare*c];
   };
   surface(spine,base,(u,v)=>frontLapel(u,v),73,25).name='Black Tides / sewn cutaway peplum';
   const facing=(u,v)=>frontLapel(u,.93+.062*v,.00084);
   surface(spine,ribbon,facing,68,13);
   stitch(spine,edge(facing,.58,61));
 }
 const side=ember?.66:.33;
 const clasp=obi(side,.61);ball(spine,medal,...clasp,ravene?.016:.012,ravene?.0115:.011,.0044);
 if(ravene){
  const iron=finish(0x4d4654,'forged'),onyx=finish(0x252029,'pearl');
  const [x,y,z]=clasp;
  ball(spine,iron,x,y,z+.0018,.0123,.0079,.0035);
  ball(spine,onyx,x,y,z+.0044,.0076,.0049,.0024);
  for(const sign of [-1,1]){
   const keeper=(u,v)=>{
    const [x,y,z]=obi(side+sign*(.024+.006*u),.18+.64*v);
    const a=(side-.5)*2*Math.PI;
    return[x+.00125*Math.sin(a),y,z+.00125*Math.cos(a)];
   };
   surface(spine,lining,keeper,7,14);
   stitch(spine,line(keeper,.5,21));
  }
 }
 const lace=(u,v,d=0)=>{
  const q=2*u-1,[x,y,z]=obi(side+(q*.085+.028*v)*(1-.31*v),.79-.44*v);
  const k=.0091+.023*v+.019*Math.sin(Math.PI*u)*v;
  return [x+(ember?.47:-.47)*k,y-.103*v*L+.013*q*q*v,z+.0037+k*(.38+.21*(1-q*q))+d];
 };
 if(!ravene){
  surface(spine,lining,(u,v)=>lace(u,v),32,28);
  stitch(spine,line(lace,.914,41));
 }
 // Rear chiffon is fixed at the shoulder, not at the neck. The hem
 // swings freely but the rest surface and embroidery stay attached.
 const shawl=new T.Group();spine.add(shawl);
 const fall=(u,v,d=0)=>{
  const q=2*u-1;
  if(ravene){
   const t=Math.PI-.14+(.91+.084*v)*q+.043*Math.sin(Math.PI*v);
   const weave=Math.sin((2.42*q+.41*v)*Math.PI);
   // Shoulder-mounted but no longer a shapeless wrap. Fold rays run
   // down from the pins, deepening with the release towards the hem.
   const drop=(.156+.268*(1-Math.abs(q)**1.67)-.070*q)*v;
   const bend=.0054+.0122*v*v+.0084*(.19+.81*v)*weave*Math.sin(Math.PI*v*.77);
   return layer((.5+t/(2*Math.PI))%1,.964-drop+.023*v*v*weave,d+bend);
  }
  const t=Math.PI+(ember?.33:-.23)+(1.05+.21*v)*q,angle=(.5+t/(2*Math.PI))%1;
  const drop=(.17+.419*(1-q*q)+.11*q*(ember?1:-1))*v;
  const relief=.0041+.0081*v*v+.0058*Math.sin(9.37*q+4.62*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
  return layer(angle,.966-drop,d+relief);
 };
 surface(shawl,lining,(u,v)=>fall(u,v),63,43).name=ravene?'Black Tides / gathered mantle':'Portrait shawl';
 const lip=(u,v)=>fall(.034+.931*u,.917+.076*v,.00202);
 surface(shawl,ravene?ribbon:embroider,lip,58,13);
 stitch(shawl,edge(lip,.836,73));
 if(ravene){
  const band=finish(0x8d6b57,'silk'),antique=finish(0x88745d,'bronze');
  for(const side of [-1,1]){
   const facing=(u,v)=>fall(side<0?.013+.041*u:.945+.041*u,.10+.886*v,.00164);
   surface(shawl,base,facing,13,41);
   stitch(shawl,line(facing,side<0?.18:.82,53));
   const t=side<0?.094:.904,pin=fall(t,.081,.0052);
   ball(spine,antique,...pin,.0090,.0085,.0033);
   ball(spine,band,pin[0],pin[1]-.0008,pin[2]-.002,.0032,.0035,.0028);
  }
 }
 clothFrames.push(hangRainYoke(shawl,fall(.5,0)[1],.204*L,.89));
 for(const [i,l] of legs.entries()){
  const s=i?1:-1,th=fit(l.thigh,.0066,.0084),shin=fit(l.shin,.0062,.0081);
  const under=ravene&&kit.boots==='cinder-witch-boots-1'?{...l,boot:'ravene-fitted-boot'}:l;
  clothFrames.push(fitTrouserLeg(pants,under,L,th,shin));
  for(const rear of [true,false]){
   // A cutaway riding coat has joined front quarters and a central rear vent.
   // The fitted peplum above carries the closure; no detached front flaps.
   if(ravene&&!rear)continue;
   const z=rear?-1:1,rig=follow(l.upper,s,rear,rear?.64:.77,th);
   const sk=fieldTail(L,b,l,s,rear,layer,rear?(ravene?.590:ember?.551:.623):(i?(ember?.411:.552):(ember?.309:.454)),rear?(ravene?.617:ember?.574:.657):(ravene?.429:ember?.504:.581));
   const panel=(u,v,d=0)=>{
    const q=2*u-1,[x,y,sz]=sk(.5+(u-.5)*(.99-.094*v),v);
    const ease=(ember?.0048:.0068)*Math.sin((ember?14.2:21.6)*u+2.8*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const root=ravene&&!rear?Math.sin(Math.PI*Math.min(1,v/.4)*.5):1;
    if(ravene){
     const cutaway=(rear?.026:.162)*Math.sin(.5*Math.PI*v)*L;
     const frontSweep=rear?0:.031*s*v*v*L;
     return [x+frontSweep+s*.0067*v*v,y+cutaway+(.012+.028*q*q)*L*v*v,
      sz+z*(d+.0035*root+.55*ease+(rear?.009:.004)*Math.sin(Math.PI*v)+.003*v*v)];
    }
    return [x+s*.0136*v*v,y+(.028+(ember?.048:.050)*q*q+(ember?.082:.039)*s*q)*L*v*v,
      sz+z*(d+.0052*root+ease+(rear?.0104:.0186)*Math.sin(Math.PI*v)+.0084*v*v)];
   };
   surface(rig,rear?base:lining,(u,v)=>panel(u,v),53,38);
   const band=(u,v)=>panel(.046+.907*u,.920+.071*v,.00254+.00114*Math.sin(Math.PI*v));
   surface(rig,embroider,band,52,12);stitch(rig,edge(band,.847,58));
   if(!rear&&i===1){
    const pleat=(u,v)=>panel(.281+.174*u+.043*Math.sin(Math.PI*v),.136+.796*v,.00217+.00221*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
    surface(rig,embroider,pleat,26,37);stitch(rig,line(pleat,.876,50));
   }
   if(ravene&&!rear&&i===0){
    const plum=finish(0x3b374d,'silk'),copper=finish(0xba8b70,'bronze');
    const godet=(u,v,d=0)=>panel(.50+.129*v+(u-.5)*(.14+.41*v),.093+.897*v,.003+d+.0017*Math.sin(Math.PI*u));
    const insert=surface(rig,plum,godet,31,39);insert.name='Black Tides / plum satin godet';
    for(const u of [.04,.96])strip(rig,copper,line((u,v)=>godet(u,v,.0006),u,49),.00074);
    for(let f=0;f<4;f++){
     const rib=(u,v)=>godet(.43+(f-1.5)*(.027+.118*v)+(u-.5)*.012,.54+.43*v,.0012);
     surface(rig,copper,rib,3,16);
    }
   }
  }
 }
}
