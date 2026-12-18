// A compact adult male body with a lowered shoulder joint, restrained
// trapezius and a wiry forearm. The pelvis and torso share one waist draft.
import {MathUtils as M} from 'three';
const s=M.smoothstep,g=(x,a,w)=>Math.exp(-(((x-a)/w)**2));
export const HARBOR_CLIMBER=Object.freeze({label:'Orin · Harbor climber',height:1.765,legReach:.992,
 shoulder:.209,chest:.196,waist:.145,hip:.163,arm:.053,leg:.090,depth:1.012,
 bodyStudy:'harbor-climber',harborClimber:true,upperArmLength:.225});
export function harborWidth(h,b=HARBOR_CLIMBER){
 const hips=1-s(h,-.098,.183),ribs=s(h,.095,.236);
 return hips*b.hip/.155+(1-hips)*(b.waist/.137*(.86-.42*ribs)+b.chest/.202*(.14+.42*ribs));
}
export function harborTorso(x,h,z,L){
 const a=Math.abs(x),side=Math.sign(x),front=s(z,.024,.081),rear=1-s(z,-.088,-.026);
 const grad=s(a,.052,.147),crown=g(h,.318-.18*(a-.075),.055)*g(a,.167,.059)*grad;
 const deltoid=g(h,.286,.058)*g(a,.169,.052)*grad;
 const clavicle=g(h,.328-.15*(a-.073),.021)*g(a,.086,.048);
 const sternum=g(h,.238,.080)*g(a,.028,.034);
 const shoulderBlade=g(h,.248-.20*(a-.075),.069)*g(a,.094,.039);
 const taper=g(h,.181,.079)*g(a,.127,.059);
 const wristRelief=g(h,.134,.075)*g(a,.092,.059);
 return [side*L*(-.005*deltoid+.0048*taper-.0018*wristRelief),
  L*(-.017*crown-.009*deltoid+.0031*front*clavicle),
  L*(front*(.0046*clavicle+.0027*sternum)-rear*(.0057*shoulderBlade+.0036*taper)-.0026*crown)];
}
export function harborPelvis(p,x,y,z,L){
 const h=.489+y,a=Math.abs(x),rear=1-s(z,-.091,-.028);
 const d=harborTorso(x,h,z,L);
 p.x=x*harborWidth(h)+d[0];
 p.y+=d[1];
 p.z+=d[2]+.0065*L*rear*g(h,-.075,.081)*s(a,.017,.075);
 return p;
}
export function harborLeg(p,side,L,calf){
 const h=-p.y/L,x=side*p.x,front=s(p.z,.009,.048),rear=1-s(p.z,-.049,-.007);
 if(calf){
  const bell=g(h,.151,.080),med=1-s(x,-.050,.012),inset=g(h,.258,.087);
  p.x*=1-bell*(.055+.046*med)-.039*inset;
  p.z+=L*(rear*.0059*bell+.0021*front*g(h,.183,.076));
 }else{
  const quads=g(h,.157,.104),lower=g(h,.311,.060),outer=s(x,.015,.058);
  p.x*=1+.047*quads-.032*lower;
  p.x+=side*L*.0039*outer*quads;
  p.z+=L*(.0071*front*quads-.0020*rear*quads);
 }
 return p;
}
export function harborRings(rings,side,L,calf){
 return rings.map(([y,rx,rz,z,x])=>{
  const a=harborLeg({x:x-rx,y,z},side,L,calf),b=harborLeg({x:x+rx,y,z},side,L,calf);
  const c=harborLeg({x,y,z:z-rz},side,L,calf),d=harborLeg({x,y,z:z+rz},side,L,calf);
  return [y,(b.x-a.x)/2,(d.z-c.z)/2,(d.z+c.z)/2,(a.x+b.x)/2];
 });
}
export function harborArm(x,z,seg,t,side,L,covered){
 // Elbow and wrist retain the standard garment fit. Shape only the
 // muscle belly between joints, not the hand or a rigid forearm cap.
 const core=g(t,seg===0?.31:.43,seg===0?.17:.21)*s(t,.04,.17)*(1-s(t,.72,.93));
 const ease=(covered?.57:1)*L*core;
 return [x+ease*(seg===0?.0018:.0034)*side*s(Math.abs(x),.009,.040),
 z+(seg===0?.0030:.0057)*ease*Math.sign(z)*s(Math.abs(z),.008,.036)];
}
