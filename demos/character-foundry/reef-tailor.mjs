import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitAnkleGusset,ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';
import {hangRainYoke,hangRibbon,tabardMotion} from './panel-hang.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';

export const REEF_TAILORED=Object.freeze(['body','pants','robe','gloves','shoulders','boots']);
const shellColors=[0x8aada6,0x9bb8af,0xacc3b8,0x739791].map(c=>new T.Color(c));
let shellTile;
function scaleTile(){
 if(shellTile)return shellTile;
 const p=[],f=[],q=14,r=12;
 for(let j=0;j<=r;j++)for(let i=0;i<=q;i++){
  const u=2*i/q-1,v=j/r,w=.66+.33*Math.sin(Math.PI*v)**.83;
  const y=-.54+v-.13*(1-u*u)*(1-v)**2;
  const ridge=.126*Math.max(0,1-u*u)*Math.sin(Math.PI*v)**.76;
  const grain=.016*Math.cos(10*u+3*v)*Math.sin(v*Math.PI);
  p.push(u*.5*w,y,ridge+grain+.024*v);
 }
 for(let j=0;j<r;j++)for(let i=0;i<q;i++){const a=j*(q+1)+i,b=a+q+1;f.push(a,a+1,b,b,a+1,b+1);}
 shellTile=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(f);
 shellTile.computeVertexNormals();return shellTile;
}
function tileField(parent,shape,cols,rows,w,h,offset){
 const m=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.62,metalness:.09,clearcoat:.16,clearcoatRoughness:.63,
  side:T.DoubleSide,iridescence:.095,iridescenceIOR:1.37,iridescenceThicknessMinimum:122,iridescenceThicknessMaximum:246});
 const padded=new T.InstancedMesh(scaleTile(),m,cols*rows),tmp=new T.Object3D();
 const q=new T.Vector3(),x=new T.Vector3(),y=new T.Vector3(),z=new T.Vector3(),basis=new T.Matrix4();
 let index=0;
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const u=(i+.27+(j%2?.43:0))/cols,v=(j+.48)/rows;
  q.fromArray(shape(u,v));x.fromArray(shape(u+.003,v)).sub(q).normalize();y.fromArray(shape(u,v+.003)).sub(q).normalize();z.crossVectors(x,y).normalize();
  if(z.z<0)z.negate();x.crossVectors(y,z).normalize();basis.makeBasis(x,y,z);
  tmp.position.copy(q).addScaledVector(z,offset);
  tmp.quaternion.setFromRotationMatrix(basis);
  const tint=(i*19+j*13)%shellColors.length,variation=.94+.10*Math.sin(i*9.21+j*4.19);
  const taper=.90+.10*Math.sin(Math.PI*v);
  tmp.scale.set(w*variation*taper,h*(1+.06*Math.sin(j*7+i*10)),w*.40);tmp.updateMatrix();padded.setMatrixAt(index,tmp.matrix);padded.setColorAt(index++,shellColors[tint]);
 }
 padded.computeBoundingSphere();padded.castShadow=true;parent.add(padded);return padded;
}
// The stripe belongs to the same cloth surface that deforms. Keeping
// a separate overlapping stripe mesh causes breaks on sharp folds.
let sarongWeave;
function wovenSarong(){
 if(!sarongWeave){
  const w=64,h=256,pixels=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const v=(y+.5)/h,u=(x+.5)/w,vein=.92+.06*Math.sin(1.76*y+1.61*x);
   const base=v>.883&&v<.957?[160,156,116]:v>.806&&v<.828?[68,124,117]:[108,155,142];
   const hem=v>.971||u<.028||u>.967;
   const pick=hem&&((x+y)%11)<5?.86:1;
   const i=(y*w+x)*4;
   for(let j=0;j<3;j++)pixels[i+j]=Math.round(base[j]*vein*pick);
   pixels[i+3]=255;
  }
  sarongWeave=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.UnsignedByteType);
  sarongWeave.colorSpace=T.SRGBColorSpace;sarongWeave.magFilter=T.LinearFilter;
  sarongWeave.minFilter=T.LinearMipmapLinearFilter;sarongWeave.generateMipmaps=true;sarongWeave.needsUpdate=true;
 }
 const m=finish(0xffffff,'linen');m.map=sarongWeave;m.userData.surfaceUV=true;
 return m;
}
export function fitReefCoast(slot,{spine,b,L,arms,legs,kit,pattern,clothFrames},{loft,row,fit,surface,strip,ball,material,follow}){
 const cotton=finish(0x3e5d61,'linen'),moss=finish(0x436e63,'waxed'),nacre=finish(0xacc8c4,'pearl');
 const teal=finish(0x548d85,'silk'),deepTeal=finish(0x34675f,'silk'),wet=finish(0x34524d,'hide'),dark=finish(0x273c3c,'hide'),copper=material(0xb69d76,.56,.24);
 const thread=material(0xacb5a0,.90);
 const saltLinen=finish(0x939a82,'linen'),fadedTeal=finish(0x6c9b8e,'linen'),tideInk=finish(0x314d59,'waxed');
 const track=(f,n=38)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const line=(f,u,n)=>track(v=>f(u,v),n),edge=(f,v,n)=>track(u=>f(u,v),n);
 const stitch=(p,trace,dense=false)=>sew(p,thread,trace,{pitch:dense?.0044:.0082,length:dense?.00272:.00283,width:dense?.00072:.00055,lift:.0011});
 const clothSleeve=kit.robe==='reef-weaver-robe-0';
 const cut=fittedFieldShell(L,b,pattern,.29,{chestBridge:true});
 const outside=(u,v,gap=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=cut(u,v);
  return [x+gap*Math.sin(t),y,z+gap*Math.cos(t)];
 };
 const belt=(u,v)=>outside(u,.060+.093*v+.006*Math.sin((u-.5)*2*Math.PI),.0038+.0031*Math.sin(Math.PI*v));
 if(slot==='body'||slot==='robe'){
  const robe=slot==='robe';
  if(robe)for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,finish(0x426864,'linen'),b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
  for(const [a,z] of [[0,.218],[.218,.50],[.50,.777],[.777,1]])surface(spine,robe?moss:cotton,(u,v)=>cut(a+(z-a)*u,v),26,35);
  // The shell tiles sit in one shaped inset instead of covering the
  // wearer in a second stiff torso. A robe swaps them for embroidery.
  const facing=(u,v)=>{
   const q=2*u-1,m=(robe?.502:.527)+.028*v-.096*Math.sin(Math.PI*v*.9);
   const w=(robe?.053:.066)+.049*Math.sin(Math.PI*v);
   const dart=.0025*Math.sin(8.7*q+4.1*v)*Math.sin(Math.PI*u)*Math.exp(-((v-.29)**2)/.022);
   return outside(m+q*w,.131+.829*v+.049*q*v,.0031+.0049*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+dart);
  };
  surface(spine,robe?saltLinen:teal,facing,37,35);
  for(const u of [.081,.924])stitch(spine,line(facing,u,43));
  if(!robe){
   const inset=(u,v)=>facing(.207+.576*u,.319+.465*v);
   tileField(spine,inset,6,6,.0137,.0160,.00221);
   for(const u of [.103,.897])stitch(spine,line(inset,u,31));
  }else{
   // One held point at the right waist fans into broad bias folds.
   // The color break is a second cut of cloth, not sprayed noise.
   const fall=(u,v)=>{
    const q=2*u-1,m=.618-.213*v+.061*Math.sin(Math.PI*v),span=.037+.082*Math.sin(Math.PI*v*.88);
    const turn=.0059*Math.exp(-((q-.21+.26*v)**2)/.131)*Math.sin(Math.PI*v);
    const fold=.0032*Math.cos(9.6*q+3.5*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)**1.2;
    const take=Math.min(1,v/.25),draw=take*take*(3-2*take);
    return outside(m+q*span,.106+.84*v+.041*q*v*(1-v),.0027+.0046*draw+.0041*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+turn+fold);
   };
   surface(spine,fadedTeal,fall,42,36);
   const selvage=(u,v)=>{
    const [x,y,z]=fall(.043+.092*u+.017*Math.sin(Math.PI*v),.118+.818*v);
    return [x,y,z+.0017+.0015*Math.sin(Math.PI*u)];
   };
   surface(spine,teal,selvage,14,37);
   for(const u of [.052,.945])stitch(spine,line(fall,u,49));
   for(const u of [.235,.375,.553]){
    const wave=v=>fall(u+.058*Math.sin(Math.PI*v),.142+.494*v);
    stitch(spine,track(wave,46));
   }

  }
  // The side darts continue into the lining in a split underarm,
  // so the fitted panel can hang without fattening the shoulder.
  for(const side of [-1,1]){
   const dart=(u,v)=>{
    const q=2*u-1,center=.5+side*(.211+.039*v);
    return outside(center+q*(.042-.014*v),.185+.612*v+.044*q*side,.0026+.0035*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,robe?cotton:moss,dart,22,29);
   for(const u of [.084,.916])stitch(spine,line(dart,u,39));
  }
  const collar=(u,v)=>{
   const t=.254+(2*Math.PI-.508)*u,back=Math.max(0,-Math.cos(t));
   const [x,y,z]=cut((.5+t/(2*Math.PI))%1,.990-.008*v),r=(.054+.157*back)*v;
   return [x*(1-r),y+(.009+.015*back)*v*L,.015+(z-.015)*(1-r)];
  };
  surface(spine,wet,collar,52,17);stitch(spine,edge(collar,.881,52));
  if(!robe){surface(spine,wet,belt,62,12);strip(spine,dark,edge(belt,.924,55),.00161);}
  const [bx,by,bz]=belt(.532,.56);ball(spine,nacre,bx,by,bz+.0030,.0085,.0065,.0028);
  if(robe){
   // A broad woven binding pins the wrap under the clasp instead
   // of letting front and rear panels look like separate hanging pads.
   const binding=(u,v)=>{
    const t=(u-.5)*2*Math.PI;
    return outside(u,.032+(.142-.032*Math.cos(t))*v+.021*Math.sin(t+.38)*v,
     .0062+.0031*Math.sin(Math.PI*v)*(.80+.20*Math.cos(13*t+v*5)));
   };
   surface(spine,tideInk,binding,58,16);
   for(const v of [.095,.897])stitch(spine,edge(binding,v,62));
   const [x,y,z]=binding(.595,.58);
   ball(spine,nacre,x,y,z+.0026,.0066,.0058,.0024);
  }
  if(robe){
   // A single woven front skirt is tucked beneath the hip clasp.
   // The diagonal leaves the leading knee free rather than hanging
   // a square flap off each leg.
   const sarong=new T.Group();sarong.name='asymmetric bias-cut shore wrap';spine.add(sarong);
   const drape=(u,v)=>{
    const q=2*u-1,a=.506+.171*q-.045*v*v;
    const [x,y,z]=outside(a,.088+.023*q,.0043);
    const fall=(.308+.064*(1-q*q)+.105*q)*L*v;
    const fold=.0081*Math.cos(13.1*q+2.65*v)*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
    return [x+.016*(q-.4)*v*v,y-fall+.023*q*q*v**2*L,
     z+.0083*v+.0221*v*v*(.49+.51*(1-q*q))+fold];
   };
   surface(sarong,wovenSarong(),drape,63,46);
   const drapeMotion=hangRibbon(sarong,drape(.5,0),.427*L,0,(phase,walk)=>{
    const motion=tabardMotion(phase,walk,legs[0].upper.rotation.x,legs[1].upper.rotation.x);
    return {roll:motion.roll*.63,pitch:.009+motion.pitch*.62};
   });
   // Sample the actual fitted thigh rings in each posed leg's local
   // space. Lift only the cloth the leading thigh touches, rather than
   // setting a permanent gap along the whole hem.
   const envelopes=legs.map(l=>({l,rings:fit(l.thigh,.009,.012),toLeg:new T.Matrix4()}));
   const point=new T.Vector3(),source=new T.Vector3(),pinnedY=drape(.5,0)[1];
   let previous='';
   clothFrames.push((phase,walk)=>{
    const stamp=Math.round(phase*800)+':'+walk;
    if(stamp===previous)return;previous=stamp;
    drapeMotion(phase,walk);sarong.updateWorldMatrix(true,false);
    for(const {l,toLeg} of envelopes){
     l.upper.updateWorldMatrix(true,false);
     toLeg.copy(l.upper.matrixWorld).invert().multiply(sarong.matrixWorld);
    }
    for(const mesh of sarong.children){
     const g=mesh.geometry,p=g?.attributes.position;if(!p?.count)continue;
     for(let i=0;i<p.count;i++){
      const j=i*3;source.fromArray(p.array,j);
      const free=T.MathUtils.smoothstep((pinnedY-source.y)/L,.028,.111);
      if(free<.01)continue;
      let push=0;
      for(const {rings,toLeg} of envelopes){
       point.copy(source).applyMatrix4(toLeg);
       if(point.y<rings[0][0]-.032*L||point.y>rings.at(-1)[0]+.010*L)continue;
       const [rx,rz,z,x]=ringAt(rings,point.y),side=(point.x-x)/(rx+.0114);
       if(Math.abs(side)>=1)continue;
       const front=z+(rz+.0083)*Math.sqrt(Math.max(0,1-side*side));
       const clear=Math.max(0,(front-point.z)/Math.max(.64,toLeg.elements[10]));
       push=Math.max(push,Math.min(.121,clear)*free*(1-T.MathUtils.smoothstep(Math.abs(side),.91,1)));
      }
      p.array[j+2]+=push;
     }
     p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
    }
   });
  }
  if(robe)for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.009,.012),shin=fit(l.shin,.008,.011);
   clothFrames.push(fitTrouserLeg(cotton,l,L,thigh,shin));
   for(const back of [true]){
    const panel=fieldTail(L,b,l,s,back,cut,s<0?.449:.479,.490);
    const skirt=(u,v)=>{
     const [x,y,z]=panel(.5+(u-.5)*(1-(back?.039:.11)*v),v);
     const q=2*u-1;
     const curl=.0058*Math.sin(14.4*u+6.8*v)*Math.sin(Math.PI*v*.85)*Math.sin(Math.PI*u);
     const scallop=(.018+.041*Math.sin(2.0*Math.PI*u+.23*s)**2+.032*q*s)*v*v;
     return [x+.0093*s*v*v,y+scallop*L,z+(back?-1:1)*curl];
    };
    const parent=follow(l.upper,s,back,back?.69:.76,thigh,'silk');
    const sign=back?-1:1;
    surface(parent,back?tideInk:s>0?saltLinen:fadedTeal,skirt,49,34);
    // The woven stripes follow each pleat and show in the back from
    // gameplay distance. Their edges follow a curved hem, not a decal.
    for(const [a,b,m] of [[.723,.784,fadedTeal],[.815,.924,back?saltLinen:tideInk]]){
     const seam=(u,v)=>{
      const [x,y,z]=skirt(.013+.974*u,a+(b-a)*v+.023*Math.sin(Math.PI*u));
      return [x,y,z+sign*(.0017+.0010*Math.sin(Math.PI*v))];
     };
     surface(parent,m,seam,49,10);stitch(parent,edge(seam,.83,56));
    }
    for(const v of [.883,.970])stitch(parent,edge(skirt,v,58));
    stitch(parent,line(skirt,s<0?.12:.881,39));
   }
  }
 }else if(slot==='shoulders'){
  for(const a of arms){
   const lead=a.s>0;
   const pad=(u,v)=>{
    const q=2*u-1,t=q*(1.24-.117*v)+a.s*(.151-.204*v);
    const y=((lead?.023:.016)-(.076+.012*Number(lead))*v-.018*q*q+.013*a.s*q*v)*L;
    const nd=Math.max(0,Math.min(.33,(.024-y/L)/.487));
    const sl=clothSleeve?sleevePanels(nd,b,L,a,'fitted-linen'):null;
    const [rx,rz,z,x]=sl?[sl.ux,sl.uz,sl.uc,sl.ux0]:ringAt(a.bicep,y);
    const d=(sl?.0022:.0041)+.0025*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const slope=sl?crownSlope(nd,Math.sin(t)*a.s,L,true):0;
    return [x+(rx+d)*Math.sin(t),y+slope,z+(rz+d)*Math.cos(t)];
   };
   surface(a.arm,lead?wet:deepTeal,pad,41,26);
   stitch(a.arm,edge(pad,.909,51));
   if(lead){
    const fin=(u,v)=>{
     const q=2*u-1,[x,y,z]=pad(.47+q*(.332-.034*v)*Math.sin(.47+2.09*v),.112+.754*v);
     const ridge=.0031*(1-q*q)*Math.sin(Math.PI*v);
     return [x,y,z+.00146+.82*ridge];
    };
    surface(a.arm,nacre,fin,40,28);
    strip(a.arm,wet,edge(fin,.913,47),.00147);
    for(const u of [.27,.51,.75]){
     const rib=(v)=>{
      const [x,y,z]=fin(u+.082*(.50-u)*v,.174+.741*v);
      return [x,y,z+.00163];
     };
     strip(a.arm,deepTeal,track(rib,36),.00113);
    }
   }else{
    const rolled=(u,v)=>{
     const [x,y,z]=pad(.075+.85*u,.678+.178*v);
     return [x,y,z+.0020+.0021*Math.sin(Math.PI*u)];
    };
    surface(a.arm,moss,rolled,35,12);stitch(a.arm,edge(rolled,.922,47));
   }
  }
 }else if(slot==='pants'){
  loft(spine,cotton,[row(-.068*L,b.hip+.018,.106*b.depth),row(-.024*L,b.hip+.022,.114*b.depth),row(.018*L,b.waist+.024,.102*b.depth)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012);
   const shin=kit?.boots==='reef-weaver-boots-0'?
    [row(-.392*L,.038,.044,.004),row(-.319*L,.041,.051,.003),row(-.267*L,.050,.060),row(-.136*L,.059,.073),row(.014*L,b.leg*.60,.064,.012)]:fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(cotton,l,L,thigh,shin));
   const thighPanel=(u,v,lift=0)=>{
    const q=2*u-1,t=s*(.79+.137*v)+q*(.321+.104*Math.sin(Math.PI*v));
    const y=(-.304+.329*v-.024*q*q+.013*q*s*v)*L;
    const [rx,rz,z,x]=ringAt(thigh,y);
    const fold=.0023*Math.sin(9*q+3.7*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const d=lift+.0038+fold+.0014*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(l.upper,moss,(u,v)=>thighPanel(u,v),34,30);
   for(const u of [.084,.91])stitch(l.upper,line(thighPanel,u,44));
   const turn=(u,v)=>thighPanel(.064+.872*u,.117+.076*v+.039*Math.sin(Math.PI*u),.0018+.001*Math.sin(Math.PI*v));
   surface(l.upper,wet,turn,30,10);stitch(l.upper,edge(turn,.81,50));
   if(s<0)tileField(l.upper,(u,v)=>thighPanel(.257+.51*u,.294+.426*v,.0009),2,3,.0093,.0114,.0020);
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const outline=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true}),cuff=(u,v)=>outline(u,.104+.688*v);
   surface(a.fore,wet,cuff,41,20);stitch(a.fore,edge(cuff,.916,50));
   const shell=(u,v)=>{
    const q=2*u-1,[x,y,z]=cuff(.52+q*(.164-.035*v)*Math.sin(.52+2.13*v),.113+.741*v);
    return [x,y,z+.0034+.0049*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,moss,shell,25,23);
   for(const u of [.088,.91])stitch(a.fore,line(shell,u,35));
   const [x,y,z]=shell(.534,.619);ball(a.fore,nacre,x,y,z+.0025,.0041,.0046,.0024);
  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.foot,dark,[row(-.071,.049,.105,.052),row(-.060,.052,.109,.052),row(-.051,.051,.108,.052)]);
   const leather=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.052-.016*v)*Math.sin(t)*(.938+.062*f)+s*.0078*f**5*(1-.583*v),-.053+.079*v+.009*c*c*v,.052+(.108-.046*v)*c];
   };
   surface(l.foot,wet,leather,49,27);stitch(l.foot,edge(leather,.079,49));
   const toe=(u,v)=>{
    const q=2*u-1,[x,y,z]=leather(.5+.21*q,.097+(.341-.099*q*q)*v);
    return [x,y+.002+.0041*Math.sin(Math.PI*v),z+.0020*Math.cos(Math.PI*q*.53)];
   };
   surface(l.foot,nacre,toe,34,22);
   strip(l.foot,wet,edge(toe,.899,46),.0017);
   const shaft=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.415+.192*v+.010*v**3*c)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),d=.0089+.0031*Math.sin(8.2*t+15*v)*(1-v)**2;
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
   };
   surface(l.lower,moss,shaft,48,28);
   clothFrames.push(fitAnkleGusset(l,wet,u=>leather(u,.950),u=>shaft(u,.166)));strip(l.lower,dark,edge(shaft,.934,56),.00179);
   const tab=(u,v)=>{
    const [x,y,z]=shaft(.502+s*.130+(u-.5)*(.182-.043*v),.163+.691*v);
    return [x+.002*s,y,z+.0036+.00137*Math.sin(Math.PI*u)];
   };
   surface(l.lower,wet,tab,25,26);
   for(const u of [.099,.893])stitch(l.lower,line(tab,u,34));
   const [x,y,z]=tab(.564,.654);ball(l.lower,copper,x,y,z+.0027,.0037,.0043,.0021);
  }
 }
}

let tideWeave;
function morrowBands(){
 if(!tideWeave){
  const w=200,h=256,rgba=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=(x+.5)/w,v=(y+.5)/h,slab=Math.min(u,1-u),w2=Math.sin(14*Math.PI*v)+.416*Math.sin(26*Math.PI*v+1.71);
   const line=Math.abs(slab-(.181+.083*w2));
   const water=line<.023, foam=line>.023&&line<.029, border=slab>.058&&slab<.080;
   const yarn=.925+.034*Math.sin(2.5*x+1.7*y)+.031*Math.sin(2.77*x-1.9*y);
   const c=foam?[169,167,111]:border?[152,104,76]:water?[105,143,139]:[55,99,103],i=(y*w+x)*4;
   for(let k=0;k<3;k++)rgba[i+k]=Math.round(c[k]*yarn);rgba[i+3]=255;
  }
  tideWeave=new T.DataTexture(rgba,w,h,T.RGBAFormat,T.UnsignedByteType);
  tideWeave.colorSpace=T.SRGBColorSpace;tideWeave.magFilter=T.LinearFilter;
  tideWeave.minFilter=T.LinearMipmapLinearFilter;tideWeave.generateMipmaps=true;tideWeave.needsUpdate=true;
 }
 const m=finish(0xffffff,'linen');m.map=tideWeave;m.userData.surfaceUV=true;return m;
}
export function fitMorrowtide(slot,{spine,b,L,arms,legs,kit,pattern,clothFrames},{loft,row,fit,surface,strip,ball,material,follow}){
 const outer=finish(0x456b73,'waxed'),dark=finish(0x365054,'hide'),cork=finish(0x826952,'linen');
 const reef=finish(0x5a7a75,'wool'),tape=finish(0x9f6d46,'silk'),thread=material(0xb5a184,.82);
 const brass=finish(0x9b865b,'bronze');
 const curve=(f,n=38)=>Array.from({length:n},(_,j)=>f(j/(n-1)));
 const line=(f,u,n)=>curve(v=>f(u,v),n),edge=(f,v,n)=>curve(u=>f(u,v),n);
 const sewEdge=(p,points)=>sew(p,thread,points,{pitch:.0076,length:.00245,width:.00054,lift:.0011});
 const shell=fittedFieldShell(L,b,pattern,.254,{chestBridge:true});
 const at=(u,v,d=0)=>{const t=(u-.5)*2*Math.PI,[x,y,z]=shell(u,v);return[x+d*Math.sin(t),y,z+d*Math.cos(t)];};
 const shinFor=l=>kit.boots==='reef-weaver-boots-1'?
  [row(-.408*L,.031,.039),row(-.323*L,.039,.044),row(-.249*L,.046,.051),row(.011*L,b.leg*.59,.057,.013)]:fit(l.shin,.008,.009);
 if(slot==='shoulders'){
  const co=kit.body==='reef-weaver-body-1'||kit.robe==='reef-weaver-robe-1';
  for(const a of arms){
   const cap=(u,v,lift=0)=>{
    const q=2*u-1,theta=(1.08-.42*v)*q+a.s*(.435+.108*v);
    const t=.007+.139*v+.036*q*q,y=(.024-.487*t)*L;
    const [rx,rz,z,x]=ringAt(a.bicep,y),r=sleevePanels(t,b,L,a,'fitted-linen');
    const d=lift+.0039+.0024*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+((co?r.ux:rx)+d)*Math.sin(theta),y+crownSlope(t,Math.sin(theta)*a.s,L,co),z+((co?r.uz:rz)+d)*Math.cos(theta)];
   };
   surface(a.arm,dark,cap,38,24);
   const cloth=(u,v)=>cap(.055+.887*u,.111+.793*v,.0017+.00139*Math.sin(Math.PI*u));
   surface(a.arm,outer,cloth,29,24);sewEdge(a.arm,edge(cloth,.869,43));
   for(const u of [.077,.913])sewEdge(a.arm,line(cloth,u,36));
  }
  return;
 }
 if(slot==='gloves'){
  for(const a of arms){
   const cuff=(u,v,d=0)=>{
    const t=(u-.5)*Math.PI*2,c=Math.cos(t),y=(-.21+.049*v+.010*c*v*v)*L;
    const [rx,rz,z,x]=ringAt(a.forearm,y),e=d+.0075+.00195*Math.sin(7.2*t+4.1*v)*Math.sin(Math.PI*v);
    return [x+(rx+e)*Math.sin(t),y,z+(rz+e)*c];
   };
   surface(a.fore,dark,(u,v)=>cuff(u,v),46,19);
   const wrap=(u,v)=>cuff((u+.097*a.s*v+1)%1,.29+.449*v+.122*Math.sin((u-.5)*2*Math.PI),.00173+.00144*Math.sin(Math.PI*v));
   surface(a.fore,cork,wrap,46,15);sewEdge(a.fore,edge(wrap,.79,48));
   for(const u of [.43,.61]){
    const [x,y,z]=wrap(u,.54);ball(a.fore,brass,x,y,z+.00245,.0031,.0033,.0017);
   }
  }
  return;
 }
 if(slot==='boots'){
  const skin=finish(0x3e5553,'hide'),sole=finish(0x2c3433,'hide');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   const shoe=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),toe=Math.max(0,c);
    return [(.051-.015*v)*Math.sin(t)+side*.0067*toe**3*(1-.61*v),-.054+.085*v+.0061*c*c*v,
      .050+(.107-.060*v)*c-.022*v*v];
   };
   loft(l.foot,sole,[row(-.069,.047,.099,.049),row(-.062,.052,.107,.049),row(-.054,.051,.104,.049)]);
   surface(l.foot,skin,shoe,48,27);sewEdge(l.foot,edge(shoe,.125,55));
   const upper=(u,v,d=0)=>{
    const t=(u-.5)*Math.PI*2,c=Math.cos(t),y=(-.416+.186*v+.014*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),pad=d+.0081+.0021*Math.sin(6.4*t-9.1*v)*Math.sin(Math.PI*v);
    return [x+(rx+pad)*Math.sin(t),y,z+(rz+pad)*c];
   };
   surface(l.lower,skin,(u,v)=>upper(u,v),50,27);
   clothFrames.push(fitAnkleGusset(l,skin,u=>shoe(u,.952),u=>upper(u,.15)));
   const fold=(u,v)=>upper(u,.855+.135*v,.00187+.00172*Math.sin(Math.PI*v));
   surface(l.lower,reef,fold,48,10);sewEdge(l.lower,edge(fold,.832,54));
   const strap=(u,v)=>upper(.076+.843*u,.396+.14*v+.095*Math.sin(2*Math.PI*u)*side,.00179+.0024*Math.sin(Math.PI*v));
   surface(l.lower,cork,strap,46,11);sewEdge(l.lower,edge(strap,.90,53));
  }
  return;
 }
 if(slot==='pants'){
  const rise=(u,v)=>{
   const t=(u-.5)*Math.PI*2,c=Math.cos(t),s=Math.sin(t);
   const r=1/Math.hypot(s/(b.hip+.013-.008*v),c/(.105*b.depth+.016-.006*v));
   return [r*s,(-.104+.145*v+.012*c*(1-v)**2)*L,.012+r*c];
  };
  surface(spine,reef,rise,53,25);sewEdge(spine,edge(rise,.838,61));
  for(const [i,l] of legs.entries()){
   const side=i?1:-1,th=fit(l.thigh,.008,.011);clothFrames.push(fitTrouserLeg(reef,l,L,th,shinFor(l)));
   const dart=(u,v)=>{
    const t=side*(1.30+.071*v)+(u-.5)*(.368-.180*v),y=(-.371+.391*v)*L,[rx,rz,z,x]=ringAt(th,y);
    const height=.00247+.00249*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+height)*Math.sin(t),y,z+(rz+height)*Math.cos(t)];
   };
   surface(l.upper,dark,dart,23,32);sewEdge(l.upper,line(dart,.866,43));
  }
  return;
 }
 const long=slot==='robe';
 surface(spine,outer,shell,58,37);
 for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,outer,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true,compression:true}));
 const wrap=(u,v,d=0)=>{
  const q=2*u-1,theta=.341+.368*v+.049*Math.sin(Math.PI*v)+q*(.094+.077*Math.sin(Math.PI*v));
  return at(theta,.083+.891*v-.047*q*v,.0051+d+.0033*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
 };
 surface(spine,morrowBands(),(u,v)=>wrap(u,v),45,42);
 for(const u of [.059,.939])sewEdge(spine,line(wrap,u,52));
 const waist=(u,v)=>at(u,.062+.083*v+.019*Math.cos((u-.5)*Math.PI*2),.0031+.00167*Math.sin(Math.PI*v));
 surface(spine,dark,waist,59,12);sewEdge(spine,edge(waist,.814,65));
 const collar=(u,v)=>{
  const t=.35+(2*Math.PI-.70)*u,rear=Math.max(0,-Math.cos(t)),[x,y,z]=shell((.5+t/(2*Math.PI))%1,.992-.016*v);
  return [x*(1-(.095+.151*rear)*v),y+(.008+.024*rear)*L*Math.sin(Math.PI*v*.61),.016+(z-.016)*(1-.146*v)];
 };
 surface(spine,dark,collar,54,18);sewEdge(spine,edge(collar,.862,59));
 const fold=(u,v)=>{
  const [x,y,z]=wrap(.879+.067*u,.497+.466*v,.00124+.00161*Math.sin(Math.PI*u));
  return [x,y+.00110*Math.sin(Math.PI*u)*v,z+.00123*Math.sin(Math.PI*u)*v];
 };
 surface(spine,dark,fold,12,29);sewEdge(spine,line(fold,.701,35));

 if(!long)return;
 const back=(u,v,d=0)=>{
  const q=2*u-1,theta=Math.PI+q*(1.193+.153*Math.sin(2.8*v));
  const drop=(.214+.174*(1-q*q))*v;
  return at((.5+theta/(2*Math.PI))%1,.989-drop,.0038+d+(.0059+.003*Math.sin(11.4*q+7*v))*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
 };
 const mantle=new T.Group();spine.add(mantle);
 surface(mantle,morrowBands(),(u,v)=>back(u,v),54,31);
 const hem=(u,v)=>back(.05+.90*u,.902+.09*v,.00141+.00126*Math.sin(Math.PI*v));
 surface(mantle,tape,hem,51,12);sewEdge(mantle,edge(hem,.823,59));
 clothFrames.push(hangRainYoke(mantle,back(.5,0)[1],.145*L,.74));
 for(const [i,l] of legs.entries()){
  const s=i?1:-1,th=fit(l.thigh,.009,.012);
  clothFrames.push(fitTrouserLeg(reef,l,L,th,shinFor(l)));
  for(const rear of [true,false]){
   const z=rear?-1:1,p=follow(l.upper,s,rear,rear?.7:.77,th);
   const cut=fieldTail(L,b,l,s,rear,shell,rear?.413:.396,rear?.456:.458);
   const skirt=(u,v,depth=0)=>{
    const q=2*u-1,[x,y,d]=cut(.5+(u-.5)*(.98-.127*v),v),ease=.0056*Math.sin(12.8*u+3.4*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+s*.011*v*v,y+(.062+.039*q*q+.084*s*q)*L*v*v,d+z*(depth+ease+.0083*Math.sin(Math.PI*v)+.005*v*v)];
   };
   surface(p,rear?outer:reef,(u,v)=>skirt(u,v),48,34);
   const ribbon=(u,v)=>skirt(.037+.924*u,.931+.064*v,.00247);
   surface(p,tape,ribbon,48,12);sewEdge(p,edge(ribbon,.864,55));
  }
 }
}
