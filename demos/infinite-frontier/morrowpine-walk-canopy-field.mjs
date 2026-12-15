import {morrowSeat,morrowTrail} from './morrowpine-basin-field.mjs';
/**
 * Woodland at eye level is staged in distinct stands. Near trunks screen
 * side slopes; river windows intentionally stay clear on the upstream route.
 * Each seat is reused at every detail tier. Ages vary inside each stand.
 */
const groups=[
 [-2260,17, [[0,0,.94],[8,7,.66],[15,4,.35],[19,16,.73],[4,24,.58],[27,20,.40]]],
 [-2231,-19,[[0,0,.86],[8,-8,.57],[15,-2,.72],[19,-12,.31],[25,-21,.46]]],
 [-2209,15, [[0,0,.99],[10,5,.72],[20,9,.56],[22,19,.91],[33,9,.43],[10,26,.36],[31,31,.66]]],
 [-2136,16, [[0,0,.77],[10,6,.95],[17,15,.65],[28,5,.38],[35,19,.64],[17,25,.46]]],
 [-2077,-25,[[0,0,.92],[11,-5,.67],[19,4,.53],[29,-13,.84],[6,-19,.41]]],
 [-2013,14, [[0,0,.94],[8,10,.56],[18,4,.72],[26,14,.41],[10,22,.73],[29,28,.91]]],
 [-1974,-24,[[0,0,.77],[10,-3,.91],[20,-10,.54],[29,4,.37],[1,-17,.62]]],
 [-1920,15,[[0,0,.88],[9,7,.56],[20,4,.44],[25,17,.97],[7,22,.73],[39,19,.40]]],
];
export const WALK_CANOPY=groups.flatMap(([s0,d0,trees],stand)=>trees.map(([delta,d,age],within)=>{
 const s=s0+delta,bias=d0+d,p=morrowSeat(s,morrowTrail(s)+bias);
 return {...p,s,bias,age,stand,seed:8701+stand*137+within*19};
}));
export function walkCanopyForTile(cx,cz,size){
 const x0=cx*size,z0=cz*size;
 return WALK_CANOPY.filter(t=>t.x>=x0&&t.x<x0+size&&t.z>=z0&&t.z<z0+size);
}
export function walkCanopySeparates(x,z){
 return WALK_CANOPY.every(p=>Math.abs(p.x-x)>8.5||Math.abs(p.z-z)>8.5||Math.hypot(p.x-x,p.z-z)>=8.5);
}
