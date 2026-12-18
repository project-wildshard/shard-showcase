// An original adult athletic base for Sera. The short-legged, deeper-rib
// build starts at its own proportions instead of scaling the Long Rider mesh.
import {MathUtils as M} from 'three';
const s=M.smoothstep;
const G=(v,m,w)=>Math.exp(-(((v-m)/w)**2));
export const VALE_RUNNER=Object.freeze({label:'Sera · Vale runner',height:1.726,legReach:1.033,
 shoulder:.178,chest:.197,waist:.142,hip:.177,depth:1.026,arm:.0465,leg:.089,
 feminine:true,bodyStudy:'vale-runner',valeRunner:true,upperArmLength:.227});
export function valeWidth(h,b=VALE_RUNNER){
 const hip=1-s(h,-.102,.181),rib=s(h,.075,.251);
 return hip*b.hip/.155+(1-hip)*(b.waist/.137*(1-rib*.61)+b.chest/.202*rib*.61);
}
export function valeTorso(x,h,z,L){
 const a=Math.abs(x),sd=Math.sign(x),front=s(z,.021,.078),rear=1-s(z,-.075,-.019);
 const crown=G(a,.161,.058)*G(h,.321-.32*(a-.125),.053)*s(a,.059,.146);
 const deltoid=G(a,.167,.054)*G(h,.277,.062)*s(a,.085,.145);
 const underarm=G(a,.134,.044)*G(h,.211,.056);
 const rib=G(a,.083,.072)*G(h,.178,.075);
 const flank=G(a,.111,.062)*G(h,.087,.073);
 const blades=G(a,.097,.051)*G(h,.248-.25*(a-.082),.061);
 const lumbar=G(a,.046,.043)*G(h,.112,.064);
 const level=G(h,.016,.053)*s(a,.045,.135);
 return [sd*L*(.0035*underarm-.0032*deltoid-.0023*level),
  -L*(.016*crown+.010*deltoid),
  L*(front*(.006*rib-.0036*flank)-rear*(.0045*blades-.0019*lumbar)-.0015*crown)];
}
export function valePelvis(v,x,y,z,L){
 const h=.489+y,a=Math.abs(x),rear=1-s(z,-.072,-.023);
 const [dx,dy,dz]=valeTorso(x,h,z,L);
 // Shared flank draft at the weld. Below the waist flatten the donor's
 // high rear bump over a longer plane instead of adding separate masses.
 v.x=x*valeWidth(h)+dx+Math.sign(x)*.0045*L*G(h,-.110,.064)*G(a,.119,.058);
 v.y+=dy;
 v.z+=dz+L*rear*(.014*G(h,-.071,.081)+.005*G(h,-.146,.047))*s(a,.014,.086);
 return v;
}
export function valeLeg(p,side,L,isCalf){
 const d=-p.y/L,a=p.x*side,medial=1-s(a,-.049,-.001);
 const f=s(p.z,.008,.045),rear=1-s(p.z,-.046,-.008);
 if(isCalf){
  const peak=G(d,.128,.088),lateral=(1-medial)*G(d,.159,.094);
  p.x*=1-(.074+.055*medial)*peak-.032*G(d,.262,.106);
  p.z+=L*(rear*.006*peak+f*.0018*lateral);
 }else{
  const upper=G(d,.122,.120),distal=G(d,.302,.089),lat=s(a,.004,.055);
  p.x*=1+.043*upper-.052*distal;
  p.z+=L*(f*.0066*upper-rear*.0036*lat*upper+rear*.0018*distal);
 }
 return p;
}
export function valeRings(rings,side,L,isCalf){
 return rings.map(([y,rx,rz,z,x])=>{
  const left=valeLeg({x:x-rx,y,z},side,L,isCalf),right=valeLeg({x:x+rx,y,z},side,L,isCalf);
  const front=valeLeg({x,y,z:z+rz},side,L,isCalf),rear=valeLeg({x,y,z:z-rz},side,L,isCalf);
  return [y,(right.x-left.x)/2,(front.z-rear.z)/2,(front.z+rear.z)/2,(left.x+right.x)/2];
 });
}
