import {fitThresholdSeams} from './threshold-seams.mjs';

const paths=[
 // Front of lot 33 and the neighboring shop rear. This is the existing
 // circulation gap, not a new platform or a regrade. Work its two ends
 // around the corners rather than drawing a rectangular surface decal.
 {id:'Exchange north cross lane',axis:'x',length:[-93.1,-75.07],first:[18.48,21.33],last:[18.17,21.07],
  seed:338,step:.52,line:0,base:'#a69a7d',grout:'#7a7465',edge:'#9c8e6e',low:.018,high:.027,min:155,edgeWiggle:.24},
 // The longer edge opens into the established Lace Hall workcourt and
 // continues toward the central road, short of the original shop lot.
 {id:'East mouth to the South Ward workcourt',axis:'z',length:[18.95,24.56],first:[-75.10,-72.65],last:[-75.38,-72.67],
  seed:719,step:.46,line:1,base:'#9c9077',grout:'#7a7463',edge:'#91836a',low:.018,high:.025,min:39,edgeWiggle:.18},
];
export function finishSouthExchangeFootways(args){
 return fitThresholdSeams(args,paths);
}
