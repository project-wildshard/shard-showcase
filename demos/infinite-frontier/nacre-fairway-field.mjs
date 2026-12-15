import {NACRE_COAST_COURSE} from './nacre-coast-skiff-route.mjs';
import {landingJetties,nacreJettySeat} from './nacre-landing-jetty-field.mjs';

const a=NACRE_COAST_COURSE[2],b=NACRE_COAST_COURSE[3],dx=b.x-a.x,dz=b.z-a.z,n=Math.hypot(dx,dz);
const cross=(f,side)=>({x:a.x+dx*f+dz/n*side,z:a.z+dz*f-dx/n*side});
const east=landingJetties[1];
export const NACRE_FAIRWAY_MARKS=[
 {id:'nacre-narrows-tripod',...cross(.456,-22),kind:'tripod',paint:'#9b5643',lamp:'#ffcc85',height:5.3},
 {id:'nacre-narrows-cage',...cross(.487,24),kind:'cage',paint:'#44716b',lamp:'#cdebd6',height:4.3},
 {id:'nacre-glass-beach-diamond',...nacreJettySeat(east,east.end-12,21),kind:'diamond',paint:'#5e8370',lamp:'#f4df9d',height:4.9}
];
export const nacreFairwayNear=(x,z,range=1020)=>NACRE_FAIRWAY_MARKS.some(p=>Math.hypot(x-p.x,z-p.z)<range);
