import {finish} from './garment-finish.mjs';
import {ringAt} from './garment-cuff.mjs';
import {sew} from './sewn-stitch.mjs';
export const SILVERCOURT='moon-cantor-silvercourt-gloves';
export const SILVERCOURT_LEATHER=0x4b3d4f;
const TAU=2*Math.PI;
export function silvercourtWrist(rows,side,L,u,v,d=0){
 const a=(u-.5)*TAU,z=Math.cos(a),x=Math.sin(a);
 // Close returned cuff, short enough to clear a separate sleeve.
 const y=(-.224+.060*v+.0048*x*side*v**2-.0025*z*v)*L;
 const [rx,rz,cz,cx]=ringAt(rows,y),e=.0037+.0013*Math.sin(Math.PI*v)**1.3+.0019*v**4+d;
 return [cx+(rx+e)*x,y,cz+(rz+e)*z];
}
export function fitSilvercourt({arms,L},{surface,strip}){
 const hide=finish(SILVERCOURT_LEATHER,'hide'),velvet=finish(0x74475e,'velvet'),silk=finish(0x9a6a79,'silk'),alloy=finish(0x9b9294,'forged'),etch=finish(0x4d4148,'bronze');
 const path=(f,n=48)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 for(const {fore,forearm,s} of arms){
  const at=(u,v,d=0)=>silvercourtWrist(forearm,s,L,u,v,d);
  const add=(m,name,f,C,R)=>{surface(fore,m,f,C,R).name='Silvercourt / '+name;};
  add(hide,'measured cuff',at,58,21);
  const folded=(u,v)=>at(u,.931+.067*v,.0011-.0015*v*v);
  add(velvet,'turned welt at the sleeve',folded,58,7);
  const upperSeam=u=>folded(u,.30);
  sew(fore,silk,path(upperSeam,60),{pitch:.004,length:.0021,width:.00051,lift:.00039});
  for(const [offset,material] of [[.24,velvet],[.43,silk]]){
   const band=(u,v,d=0)=>at(u,offset+.082*v+.073*Math.sin(TAU*(u-.68))*s,.0014+d+.0014*Math.sin(Math.PI*v));
   add(material,'bias woven ribbon',band,62,11);
   strip(fore,hide,path(u=>band(u,.92,.00068)),.00047);
  }
  const slot=.50+s*.16;
  // Small convex badge follows the cuff instead of flattening the wrist.
  const boss=(u,v,d=0)=>{const t=TAU*u,rad=v,petal=1+.13*Math.cos(4*t);
   return at(slot+.036*rad*petal*Math.sin(t),.595+.14*rad*petal*Math.cos(t),.00235+.00048*(1-v*v)+d);
  };
  add(alloy,'engraved silver catch',boss,45,13);
  strip(fore,etch,path(u=>boss(u,.813,.00050)),.00045);
  for(let j=0;j<4;j++)strip(fore,etch,path(u=>boss(j*.25+.060*Math.sin(Math.PI*u),.11+.62*u,.00047),19),.00043);
  const knot=(u,v,d=0)=>at(slot+(u-.5)*(.044+.075*Math.sin(Math.PI*v)),.46-.265*v+.135*Math.sin(Math.PI*u)*Math.sin(Math.PI*v),.0025+d+.0017*Math.sin(Math.PI*v));
  add(velvet,'short returning ribbon ends',knot,23,24);
 }
}
