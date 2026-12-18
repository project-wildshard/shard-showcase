// Glass Choir sabatons: a narrow dancer's last, riding topline and a supple ankle return.
import {fitAnkleGusset,ringAt} from './garment-cuff.mjs';
import {finish} from './garment-finish.mjs';
export function nacreBoots({legs,L,clothFrames},{loft,row,surface,strip,ball}){
 const shaftMat=finish(0x303037,'waxed'),toeMat=finish(0x29282e,'hide'),welt=finish(0x201e24,'hide'),edge=finish(0x878680,'pearl');
 const curve=(f,n=55)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 for(const l of legs){
  const shoe=(u,v,lift=0)=>{const a=2*Math.PI*(u-.5),c=Math.cos(a),s=Math.sin(a),p=Math.max(0,c),h=v*v*(3-2*v);
   const z=.051*(1-h)+.004*h+(.105-.060*h+lift)*c;
   return [(.042-.006*h+lift)*s*(1-.30*p*p),-.061+.096*v-.022*p*(1-h)*Math.sin(Math.PI*v),z];};
  const tube=(u,v,lift=0)=>{const a=2*Math.PI*(u-.5),s=Math.sin(a),c=Math.cos(a);
   const y=(-.421+.343*v+.018*v**5*c-.012*v**5*Math.exp(-((a-1.2)**2)/.15))*L;
   const [rx,rz,z,x]=ringAt(l.shin,y),ease=.0060+.0018*Math.sin(Math.PI*v)**2+lift;
   return [x+(rx+ease)*s,y,z+(rz+ease)*c];};
  surface(l.foot,toeMat,shoe,60,31).name='Nacre / tapered riding last';
  surface(l.lower,shaftMat,tube,60,41).name='Nacre / high cut riding shaft';
  surface(l.foot,welt,(u,v)=>{const [x,y,z]=shoe(u,.015,.001);return [x,y-.009*v,z];},60,6);
  loft(l.foot,welt,[row(-.071,.028,.037,-.015),row(-.060,.031,.040,-.015)]);
  clothFrames.push(fitAnkleGusset(l,shaftMat,u=>shoe(u,.97,-.0008),u=>tube(u,.106,-.001)));
  surface(l.lower,toeMat,(u,v)=>tube(u,.943+.054*v,.0013),60,9);
  strip(l.lower,edge,curve(u=>tube(u,.987,.0016)),.00095);
  const piping=(v,d=0)=>tube(.68+.044*Math.sin((v-.3)*Math.PI),.17+.75*v,d);
  strip(l.lower,toeMat,curve(v=>piping(v,.001)),.0013);
  const [x,y,z]=piping(.93,.0025);ball(l.lower,edge,x,y,z,.0031,.0056,.0032);
 }
}
