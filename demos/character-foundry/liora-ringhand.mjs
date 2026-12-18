import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell} from './fitted-field-shell.mjs';
import {ringAt} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';
export const RINGHAND='mirror-duelist-robe-ringhand';
const TAU=Math.PI*2,line=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
export function fitRinghand({spine,b,L,arms,legs,scopedBracers=false,pattern,clothFrames},{surface,strip,ball,fit,loft,row}){
 const knit=finish(0x606f66,'cloth'),mesh=finish(0x354743,'linen'),suede=finish(0x3b2f2d,'hide'),weft=finish(0x3a4247,'wool');
 const seam=finish(0x9d8272,'linen'),rib=finish(0x202b2b,'cloth'),metal=finish(0x87836b,'forged'),linen=finish(0x706357,'linen');
 const base=fittedFieldShell(L,b,pattern,.222,{chestBridge:true});
 const shirt=(u,v,d=0)=>{
  const a=(u-.5)*TAU,s=Math.sin(a),c=Math.cos(a),fr=Math.max(0,c);
  const bottom=.225+.024*Math.sin(a+.70)+.020*Math.cos(2*a+.96);
  const neck=.986-.094*fr**2-.035*Math.max(0,-c)**2;
  const [x,y,z]=base(u,bottom+(neck-bottom)*v);
  const ribLift=.00037*Math.sin(a*29+7*v)*Math.sin(Math.PI*v)**1.46;
  const gathers=.00082*Math.sin(a*7-12*v)*Math.sin(Math.PI*v)**1.32;
  const need=.0062*Math.max(0,-c)**2*Math.sin(Math.PI*v);
  return [x+(d+ribLift+gathers+need)*s,y,z+(d+ribLift+gathers+need)*c];
 };
 for(const [a,b,mat] of [[0,.128,mesh],[.128,.246,knit],[.246,.342,mesh],[.342,.653,knit],[.653,.743,mesh],[.743,.876,knit],[.876,1,mesh]])
  surface(spine,mat,(u,v)=>shirt(a+(b-a)*u,v),28,45);
 for(const u of [.128,.246,.342,.653,.743,.876])sew(spine,seam,line(60,v=>shirt(u,v,.0010)),{pitch:.0087,length:.0030,width:.00047,lift:.00073});
 const binding=(u,v)=>shirt(u,.924+.074*v,.00165+.0016*Math.sin(Math.PI*v));
 surface(spine,rib,binding,79,14).name='Ringhand / turned knit neckline';
 strip(spine,seam,line(76,u=>binding(u,.70)),.00122);
 // Corded webbing starts at the high-rise seam and ends under the turned
 // neck binding. Each edge stays on the same sculpted shirt pattern.
 for(const sign of [-1,1]){
  const web=(u,v,d=0)=>{
   const path=.5+sign*(.10+.070*v+.043*Math.sin(Math.PI*v));
   return shirt(path+(u-.5)*(.029+.009*Math.sin(Math.PI*v)),.045+.872*v,.0031+.0022*Math.sin(Math.PI*u)+d);
  };
  surface(spine,suede,web,16,46).name='Ringhand / captured front webbing';
  sew(spine,seam,line(52,v=>web(sign>0?.87:.13,v,.00062)),{pitch:.0081,length:.0020,width:.00048,lift:.00043});
  const lock=(u,v)=>{
   const h=TAU*u;return web(.5+.29*Math.sign(Math.cos(h))*Math.abs(Math.cos(h))**.65,.24+.048*Math.sign(Math.sin(h))*Math.abs(Math.sin(h))**.65,.003+.002*v);
  };
  strip(spine,metal,line(42,u=>lock(u,.4)),.0013);
 }
 // Single fitted seat overlaps the live thighs below and the knit hem
 // above. It owns the rise rather than an exposed underwear band.
 
 const waist=(u,v)=>{
  const a=(u-.5)*TAU,s=Math.sin(a),c=Math.cos(a),[x,y,z]=shirt(u,0,.0021+.0007*Math.sin(Math.PI*v));
  return [x*(1+.078*(1-v))+s*.0026*(1-v),y+(.009-(1-v)*.048)*L,z+c*(.0053*(1-v))];
 };
 surface(spine,rib,waist,79,16).name='Ringhand / folded high-rise waistband';
 for(const v of [.18,.846])strip(spine,seam,line(79,u=>waist(u,v)),.00125);
 const cuts=legs.map((l,i)=>{
  const th=fit(l.thigh,.0075,.0082),sh=fit(l.shin,.0071,.0076);
  clothFrames.push(fitTrouserLeg(weft,l,L,th,sh,null,{side:i?-1:1,base:0xfff7f1,panel:0x909894,edge:0x65594c}));return {l,th};
 });
 const wide=96,rows=22,under=surface(spine,finish(0x3a4247,'wool'),(u,v)=>waist(u,.04),wide,rows);
 under.name='Ringhand / moving high-rise hip and seat';under.frustumCulled=false;
 const dst=[new T.Matrix4(),new T.Matrix4()],inv=new T.Matrix4(),tmp=new T.Vector3(),near=new T.Vector3(),far=new T.Vector3(),pts=line(wide+1,u=>new T.Vector3(...waist(u,.095)));
 const legPoint=(i,turn)=>{const {th}=cuts[i],side=i?1:-1,a=side*(turn*5/3-Math.PI/3),y=th.at(-1)[0]-.027*L;
  const [rx,rz,z,x]=ringAt(th,y);return tmp.set(x+(rx+.0016)*Math.sin(a),y,z+(rz+.0017)*Math.cos(a)).applyMatrix4(dst[i]);};
 clothFrames.push(()=>{
  const pos=under.geometry?.attributes.position;if(!pos)return;
  spine.updateMatrix();inv.copy(spine.matrix).invert();
  cuts.forEach(({l},i)=>{l.upper.updateMatrix();dst[i].multiplyMatrices(inv,l.upper.matrix);});
  for(let j=0;j<=wide;j++){
   const a=TAU*(j/wide-.5),turn=Math.abs(a),side=a<0?0:1,central=Math.min(turn,Math.PI-turn);
   near.copy(legPoint(side,turn));far.copy(legPoint(1-side,turn));
   near.lerp(far,.5*(1-T.MathUtils.smoothstep(central,0,.29)));
   for(let i=0;i<=rows;i++){
    const t=i/rows,e=.0021*Math.sin(Math.PI*t);
    tmp.copy(pts[j]).lerp(near,t);tmp.x+=e*Math.sin(a);tmp.z+=e*Math.cos(a);
    pos.setXYZ(i*(wide+1)+j,tmp.x,tmp.y,tmp.z);
   }
  }
  pos.needsUpdate=true;under.geometry.computeVertexNormals();
 });
 // Thin, tapered fighting wraps on the forearms. The soft bands stay
 // near the wrist and leave the elbow and upper arm silhouette alone.
 for(const a of (scopedBracers?[]:arms)){
  const wrap=(u,v,d=0)=>{
   const t=TAU*u,c=Math.cos(t),s=Math.sin(t),y=(-.209+.066*v+.0035*c*a.s)*L;
   const [rx,rz,z,x]=ringAt(a.forearm,y);
   const cross=.0013+.00088*Math.sin(Math.PI*v)**1.29+.00049*Math.sin(27*v+2.6*t);
   return [x+s*(rx+cross+d),y,z+c*(rz+cross+d)];
  };
  surface(a.fore,linen,wrap,67,34).name='Ringhand / close spiral wrist wrap';
  for(const v of [.13,.43,.77])sew(a.fore,seam,line(57,u=>wrap(u,v+.031*Math.sin(TAU*u),.00075)),{pitch:.0051,length:.0026,width:.00050,lift:.00041});
  const [x,y,z]=wrap(.043,.31,.0024);ball(a.fore,metal,x,y,z,.0025,.0033,.00155);
 }
}
