// Chart the same real path control points used by terrain and collision.
import {glassCoilSeat} from './glasscoil-caldera.mjs';
import {cinderwayPoint,CINDERWAY_LENGTH} from './arc-cinderway.mjs';
import {fernSeat} from './fernreach-fall-line.mjs';
import {fernTrailPoint,FERN_TRAIL_METRES} from './fernreach-high-route.mjs';
const catalog=[
 {id:'atlas-cinderway',name:'Cinderway',colour:'#8f582b',length:CINDERWAY_LENGTH,point:m=>{const q=cinderwayPoint(m);return glassCoilSeat(q.u,q.v);}},
 {id:'atlas-fern-west-climb',name:'Fernreach West Climb',colour:'#547c55',length:FERN_TRAIL_METRES,point:m=>{const q=fernTrailPoint(m);return fernSeat(q.u,q.v);}}
];
export const gradedRoutes=catalog.map(a=>{
 const parts=Math.ceil(a.length/32);
 const points=Array.from({length:parts+1},(_,i)=>a.point(i*a.length/parts));
 return {...a,points};
});
export const arcRoadLandmarks=[
 {id:'arc-ashwind-road',name:'Ashwind Station',...glassCoilSeat(17135,5867)},
 {id:'arc-windgate-road',name:'Three Wind Gates',...glassCoilSeat(19847,5791)}
];
