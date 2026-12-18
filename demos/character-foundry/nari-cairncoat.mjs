import {finish} from './garment-finish.mjs';
import {inkpetalClearance} from './nari-cloth-clearance.mjs';
import {inkpetalGore} from './nari-cloth-motion.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
const P=Math.PI,TAU=P*2,S=Math.sin,C=Math.cos,mix=(a,b,t)=>a+(b-a)*t;
export const CAIRNCOAT='frost-shepherd-river-cairncoat';
export const CAIRN_WOOL=0x373635;
export function fitCairncoat({spine,b,L,legs,clothFrames,at,collar,panel,braid,fit,follow,ball}){
 const wool=finish(CAIRN_WOOL,'linen'), lining=finish(0x735142,'linen'), jute=finish(0x95765e,'linen');
 const cream=finish(0xa58975,'linen'), pant=finish(0x302b29,'wool'), binding=finish(0x50352e,'wool');
 const buttons=finish(0x997762,'bronze');
 // Stand band and overlapping facing use the fitted neckline section.
 panel(spine,wool,'high asymmetric stand collar',collar,82,33);
 const folded=(u,v,d=0)=>{
  const a=(u-.5)*TAU, front=Math.max(0,C(a)),edge=.76+.073*S(a)*front;
  return collar(u,edge+(.996-edge)*v,.0011+d);
 };
 panel(spine,lining,'turnback collar seam',folded,78,9);
 braid(spine,jute,u=>folded(u,.78,.00064),.00057,81);
 const placket=(u,v,d=0)=>{
  const q=.50+.086*S(1.42*v)+.035*v-.043*v*v;
  return at(q+(u-.5)*(.024+.055*S(P*v)**.75),.393+.601*v,.0059+.0024*S(P*u)*S(P*v)+d);
 };
 panel(spine,binding,'continuous diagonal wrap closure',placket,23,53);
 braid(spine,cream,v=>placket(.84,v,.0010),.00079,54);
 braid(spine,jute,v=>placket(.24,v,.00120),.00058,54);
 for(let i=0;i<4;i++){
  const start=.357+.134*i;
  const wrap=(u,v,d=0)=>at(.534+.098*u+.026*S(start*P),.394+.597*start+(.023-.008*u)*(v-.5)-.024*u,.0067+d);
  panel(spine,lining,'functional cloth frog loop',wrap,26,8);
  braid(spine,cream,u=>wrap(u,.77,.0006),.00062,29);
  const [x,y,z]=wrap(.86,.5,.0029);ball(spine,buttons,x,y,z,.0041,.0027,.0018);
 }
 const belt=(u,v,d=0)=>at(u,.355+.080*v+.009*S((u-.5)*TAU+.87),.0048+.00165*S(P*v)+d);
 panel(spine,binding,'soft bias waistband',belt,92,17);
 braid(spine,lining,u=>belt(u,.269,.0010),.0007,86);
 // Yoke is long enough to back the upper front and rear vents. It
 // blends into a measured hip cylinder rather than balloon skirts.
 const yoke=(u,v,d=0)=>{
  const a=(u-.5)*TAU,s=S(a),c=C(a),back=Math.max(0,-c);
  const [x,y,z]=belt(u,.21,.0014);
  const r=1/Math.hypot(s/(b.hip+.010),c/(.127+.031*back));
  const slope=S(P*.5*v), ease=.002*S(11*a+v*.87)*S(v*P);
  return [mix(x,(r+ease)*s,slope)+d*s,y-(.133+.017*back+.012*S(a+.86))*v*L,mix(z,.015+(r+ease)*c,slope)+d*c];
 };
 const y=panel(spine,wool,'close yoke bridging the side grain',yoke,88,31);
 clothFrames.push(inkpetalClearance(y,legs,L,{yoke:true}));
 for(const [i,leg] of legs.entries()){
  const side=i?1:-1,th=fit(leg.thigh,.0037,.0044),sh=fit(leg.shin,.0035,.0043);
  clothFrames.push(fitTrouserLeg(pant,leg,L,th,sh));
  for(const rear of [false,true]){
   const hinge=follow(leg.upper,side,rear,.45,th,'inkpetal');
   const draft=(u,v,d=0)=>{
    const q=inkpetalGore({u,v,side,rear,L,b,anchor:yoke,d});
    const a=side*((rear?1.43:.06)+u*(rear?1.74:1.56)), free=v*v;
    const split=rear?(.012+.037*free)*u**6:0;
    const down=(rear?.082:side===1?.079:.112)*free;
    return [q[0]*((rear?.96:.95)+.04*(1-v))+side*split-leg.upper.position.x,q[1]+down*L-leg.upper.position.y,q[2]-.009*rear*free];
   };
   panel(hinge,rear?binding:wool,'slim asymmetric long coat leaf',draft,57,52);
   panel(hinge,lining,'hand-turned coat leaf hem',(u,v)=>draft(u,.942+.057*v,.0012),55,8);
   braid(hinge,jute,u=>draft(u,.934,.0018),.00068,58);
   if(rear){
    panel(hinge,wool,'inside rear vent facing',(u,v)=>draft(.956+.040*u,v,.0013),9,33);
    braid(hinge,cream,v=>draft(.982,v,.00196),.00053,42);
   }
   clothFrames.push(inkpetalClearance(hinge,legs,L));
  }
 }
}
