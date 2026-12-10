import {fitThresholdSeams} from './threshold-seams.mjs';

// The rear entrance lies within a narrow unpaved gap between existing
// buildings. This fitted walking surface remains on the existing grade
// and narrows at the Cloth Court corner, where the original gap pinches.
const through=[
 {id:'weigh-house rear passage west',axis:'x',length:[-120.22,-112.02],first:[17.91,19.49],last:[17.94,19.32],
  seed:174,step:.45,line:0,base:'#998d78',edge:'#8a806c',grout:'#786f60',low:.018,high:.026,min:38,edgeWiggle:.34,proofStride:2,permittedLift:.035},
 {id:'weigh-house rear passage east',axis:'x',length:[-112.01,-103.60],first:[17.95,19.14],last:[17.98,18.93],
  seed:843,step:.40,line:0,base:'#998b76',edge:'#8b806c',grout:'#7a7062',low:.018,high:.025,min:31,edgeWiggle:.29,proofStride:2,permittedLift:.035},
];
export function seatWeighHouseLane(args){return fitThresholdSeams(args,through);}
