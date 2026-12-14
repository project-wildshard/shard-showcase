// Different rupture families keep the eight floating formations from being
// the same inverted cone. The walkable cap does not move.
const strata=[
 // Canted escarpment, pitted tabular shelf, two broken fingers, thin slab.
 {r:[1,1.04,.96,.84,.78,.61,.46,.33,.19,.057],lean:[.34,-.14],flutes:5.2,vanish:.92,breaks:2},
 {r:[1,1.01,.96,.95,.81,.77,.59,.37,.36,.081],lean:[-.14,.32],flutes:4.4,vanish:.98,breaks:4},
 {r:[1,1.10,.99,.83,.87,.77,.62,.52,.40,.1],lean:[-.38,-.06],flutes:3.2,vanish:1.01,breaks:2},
 {r:[1,1.025,.94,.90,.82,.74,.61,.53,.33,.035],lean:[.46,.12],flutes:6.6,vanish:.69,breaks:3},
 // Nearly vertical bluff, hanging rib, separate needle, irregular boulder.
 {r:[1,1.045,.95,.87,.72,.66,.52,.43,.28,.043],lean:[-.29,-.27],flutes:5.7,vanish:.88,breaks:3},
 {r:[1,.97,.98,.94,.85,.64,.54,.34,.21,.056],lean:[.17,.48],flutes:6.8,vanish:1.03,breaks:2},
 {r:[1,.95,.86,.64,.61,.55,.48,.38,.21,.03],lean:[.39,-.36],flutes:7.3,vanish:1.11,breaks:3},
 {r:[1,1.025,.94,.93,.80,.82,.80,.59,.42,.046],lean:[-.28,.21],flutes:4.1,vanish:.77,breaks:3},
];
const at=[0,.045,.16,.292,.46,.61,.74,.85,.96,1.05];
export const strataLayers=at;
export function skyErosion(f,i,a,u,v){
 if(i===0)return {x:u,z:v,drop:0};
 const h=at[i],p=strata[f.id],turn=a+f.id*.413;
 const ridge=1-.18*Math.abs(Math.sin(turn*p.flutes+i*.77))-.082*Math.cos(a*(p.breaks+7)+i*.28);
 const fracture=(.6*Math.cos(turn*p.breaks)+.4*Math.sin(a*(p.breaks+2)+i*.41));
 const bend=Math.min(h*1.35,1),depth=(h+Math.sin(h*Math.PI)*.065*fracture)*p.vanish;
 const drop=f.deep*depth+14*Math.sin(turn*p.breaks)*Math.sin(h*1.54)*(1.-h*.5);
 const m=p.r[i]*ridge*(1+.15*fracture*bend);
 return {x:u*m+f.rx*p.lean[0]*bend*bend,z:v*m+f.rz*p.lean[1]*bend*bend,drop};
}
