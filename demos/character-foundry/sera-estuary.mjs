// Estuary: a tall, long-femured adult option on the common Sera wardrobe rig.
import {MathUtils as M} from 'three';
const S=M.smoothstep;
const B=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
export const ESTUARY_FRAME=Object.freeze({label:'Sera · Estuary frame',height:1.847,legReach:1.116,
 shoulder:.180,chest:.182,waist:.133,hip:.187,depth:1.016,arm:.045,leg:.091,
 feminine:true,bodyStudy:'estuary-frame',estuaryFrame:true,legLengths:Object.freeze([.408,.379]),upperArmLength:.241});
export function estuarySection(h,b=ESTUARY_FRAME){
 const pelvis=1-S(h,-.099,.184),rib=S(h,.102,.237);
 return pelvis*(b.hip/.155)+(1-pelvis)*(b.waist/.137*(.88-.39*rib)+b.chest/.202*(.12+.39*rib));
}
export function estuaryCore(x,h,z,L){
 const a=Math.abs(x),side=Math.sign(x),front=S(z,.022,.081),rear=1-S(z,-.081,-.024);
 const lat=S(a,.038,.122);
 const clav=B(h,.324-.23*(a-.075),.051)*B(a,.146,.062)*S(a,.057,.129);
 const shoulder=B(h,.277,.061)*B(a,.161,.065)*S(a,.079,.147);
 const ilium=B(h,-.065,.059)*lat;
 const ribs=B(h,.188,.085)*B(a,.091,.061),oblique=B(h,.092,.059)*B(a,.120,.062);
 const lowerBlade=B(h,.243-.32*(a-.067),.071)*B(a,.087,.048);
 return [side*L*(.0032*ilium-.0021*oblique-.0051*shoulder),
   L*(-.011*shoulder-.015*clav),
   L*(front*(.0058*ribs-.0023*oblique)-rear*(.005*lowerBlade+.0011*B(h,.101,.088)*lat)-.0022*clav)];
}
export function estuaryPelvis(v,x,y,z,L){
 const h=y+.489,a=Math.abs(x),rear=1-S(z,-.078,-.038);
 const [dx,dy,dz]=estuaryCore(x,h,z,L);
 v.x=x*estuarySection(h)+dx;
 v.y+=dy;
 v.z+=dz+L*.0077*rear*B(h,-.062,.074)*S(a,.028,.093);
 return v;
}
export function estuaryLeg(p,side,L,calf){
 const y=-p.y/L,x=side*p.x,r=1-S(p.z,-.063,-.009);
 if(calf){
  const belly=B(y,.127,.077),med=1-S(x,-.049,.013);
  const taper=B(y,.249,.096);
  p.x*=1-belly*(.044+.049*med)-.042*taper;
  p.z+=L*r*(.0042*belly+.0020*taper);
 }else{
  const proximal=B(y,.132,.088),lower=B(y,.320,.088),outer=S(x,.014,.067),front=S(p.z,.010,.054);
  p.x*=1+.048*proximal-.042*lower;
  p.x+=side*L*.003*outer*proximal;
  p.z+=L*(.0043*front*proximal-.0037*r*proximal+.0014*r*lower);
 }
 return p;
}
export function estuaryRings(rings,side,L,calf){
 const factor=calf?ESTUARY_FRAME.legLengths[1]/.394:ESTUARY_FRAME.legLengths[0]/.393;
 return rings.map(([y0,rx,rz,z,x])=>{
  const y=y0*factor;
  const a=estuaryLeg({x:x-rx,y,z},side,L,calf),b=estuaryLeg({x:x+rx,y,z},side,L,calf);
  const c=estuaryLeg({x,y,z:z-rz},side,L,calf),d=estuaryLeg({x,y,z:z+rz},side,L,calf);
  return [y,(b.x-a.x)/2,(d.z-c.z)/2,(c.z+d.z)/2,(a.x+b.x)/2];
 });
}
