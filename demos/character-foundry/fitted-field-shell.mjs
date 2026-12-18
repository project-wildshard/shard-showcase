import {wrappedJacket} from './pattern-fit.mjs';
export function fittedFieldShell(L,b,pattern,ease=.27,{chestBridge=false,seamTension}={}){
 const cut=(t,y)=>{
  const w=Math.max(0,Math.min(1,(.094*L-y)/(.132*L))),c=Math.cos(t);
  const hip=1/Math.hypot(Math.sin(t)/(b.hip+.011),c/(.110*b.depth+.015+.006*Math.max(0,-c)));
  const measured=pattern(t,y), front=Math.abs(t);
  // On structured cloth the two bust contact points support one
  // front panel. Intersect that chord with the current fitting ray:
  // add clearance only between those points, never to the sides.
  let base=measured;
  if(chestBridge&&b.feminine&&front<.55){
   const spread=.535;
   const left=pattern(-spread,y),right=pattern(spread,y);
   const a=right*Math.sin(spread-t),d=left*Math.sin(spread+t);
   if(a+d>0){
    const chord=left*right*Math.sin(2*spread)/(a+d);
    const waist=Math.max(0,1-((y/L-.202)/.105)**2);
    const edge=Math.max(0,1-(front/spread)**4);
    base+=Math.min(.021,Math.max(0,chord-measured))*waist*edge;
   }
  }
  return Math.max(base,base*(1-w)+hip*w);
 };
 return (u,v)=>wrappedJacket((u-.5)*Math.PI*2,v,L,cut,ease,seamTension);
}
export function fieldTail(L,b,leg,s,rear,body,frontLength,backLength){
 return (u,v)=>{
  const q=2*u-1,t=s*.76+q*(.74+.22*v);
  const fold=.0087*Math.exp(-((q-.28*s+.18*v)**2)/.070)*Math.sin(Math.PI*v*.91);
  const mount=rear?-1:1,hem=(rear?backLength:frontLength)+.053*q*s+.035*Math.sin(Math.PI*u);
  const x=(b.hip*.734+.025+.040*v+fold)*Math.sin(t)+s*.017*v*v;
  const y=(.017-hem*v)*L,z=mount*(.136+.046*v+fold)*Math.cos(t);
  const theta=Math.atan2(x+leg.upper.position.x,z-.015),[tx,ty,tz]=body(.5+theta/(2*Math.PI),.124);
  const a=Math.min(1,v/.215),f=a*a*(3-2*a);
  return [f*x+(1-f)*(tx-leg.upper.position.x-.009*Math.sin(theta)),
   f*y+(1-f)*(ty+.015*L-leg.upper.position.y-v*.465*L),
   f*z+(1-f)*(tz-.009*Math.cos(theta))];
 };
}
