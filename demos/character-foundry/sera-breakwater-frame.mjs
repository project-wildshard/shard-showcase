// An adult medium-height athletic frame with a longer rib section rather
// than longer tibias, relaxed clavicles and a modest continuous waist.
import {MathUtils as M} from 'three';
const s=M.smoothstep,g=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
export const BREAKWATER_FRAME=Object.freeze({label:'Sera · Breakwater frame',height:1.765,
 legReach:1.012,shoulder:.190,chest:.191,waist:.129,hip:.179,depth:1.041,arm:.047,leg:.091,
 feminine:true,bodyStudy:'breakwater-frame',breakwaterFrame:true,upperArmLength:.232});
export function breakwaterRise(h,L){
 // Keep the pelvis seam fixed. More length sits above the costal border;
 // the neckline translates with the entire upper neck, not with the skin.
 return .035*L*s(h,.043,.382);
}
export function breakwaterWidth(h,b=BREAKWATER_FRAME){
 const hips=1-s(h,-.094,.149),ribs=s(h,.102,.249);
 return hips*b.hip/.155+(1-hips)*(b.waist/.137*(.85-.47*ribs)+b.chest/.202*(.15+.47*ribs));
}
export function breakwaterTorso(x,h,z,L){
 const a=Math.abs(x),sign=Math.sign(x),front=s(z,.013,.074),back=1-s(z,-.082,-.018);
 const shoulder=g(h,.309-.21*(a-.085),.060)*g(a,.155,.061)*s(a,.073,.138);
 const teres=g(h,.236,.061)*g(a,.124,.047),lat=g(h,.185,.069)*g(a,.114,.054);
 const blade=g(h,.268-.28*(a-.073),.063)*g(a,.080,.050);
 const waist=g(h,.108,.063)*s(a,.038,.127),ribs=g(h,.202,.070)*g(a,.069,.061);
 const hip=g(h,-.038,.078)*s(a,.057,.129);
 return [sign*L*(.0064*lat-.0048*shoulder-.003*waist+.0018*hip),
  breakwaterRise(h,L)-.020*L*shoulder,
  L*(front*(.006*ribs+.0021*waist)-back*(.0064*blade+.0045*teres+.0040*lat)-.0023*shoulder)];
}
export function breakwaterPelvis(p,x,y,z,L){
 const h=.489+y,a=Math.abs(x),rear=1-s(z,-.078,-.032),q=breakwaterTorso(x,h,z,L);
 p.x=x*breakwaterWidth(h)+q[0];p.y+=q[1];
 p.z+=q[2]+.0090*L*rear*g(h,-.066,.071)*s(a,.024,.091);
 return p;
}
export function breakwaterLeg(p,side,L,calf){
 const h=-p.y/L,x=side*p.x,r=1-s(p.z,-.047,-.009),f=s(p.z,.012,.054);
 if(calf){
  const bell=g(h,.138,.083),med=1-s(x,-.047,.005);
  p.x*=1-bell*(.039+.061*med)-.047*g(h,.279,.092);
  p.z+=L*(.0042*r*bell+.0018*f*g(h,.172,.082));
 }else{
  const near=g(h,.148,.102),low=g(h,.306,.074),outer=s(x,.012,.056);
  p.x*=1+.033*near-.046*low;
  p.x+=side*L*.0039*outer*near;
  p.z+=L*(.0066*f*near-.0030*r*near);
 }
 return p;
}
export function breakwaterRings(rings,side,L,calf){
 return rings.map(([y,rx,rz,z,x])=>{
  const a=breakwaterLeg({x:x-rx,y,z},side,L,calf),b=breakwaterLeg({x:x+rx,y,z},side,L,calf);
  const c=breakwaterLeg({x,y,z:z-rz},side,L,calf),d=breakwaterLeg({x,y,z:z+rz},side,L,calf);
  return [y,(b.x-a.x)/2,(d.z-c.z)/2,(d.z+c.z)/2,(a.x+b.x)/2];
 });
}
