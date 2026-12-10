import {fitThresholdSeams} from './threshold-seams.mjs';

// The exposed strip separates the original Park carriageway from the
// Exchange pedestrian approach. Follow the measured western edge between
// the Exchange corner and the Dye Court apron; preserve both elevations.
const sections=[{
 id:'Exchange south carriageway join',axis:'z',length:[31.96,36.57],
 first:[-91.62,-90.26],last:[-91.63,-90.10],line:0,
 seed:226,step:.335,base:'#8e8979',grout:'#767367',edge:'#8e8a7a',
 low:.018,high:.024,min:12,edgeWiggle:.32,proofStride:2,permittedLift:.031
}];
export function joinExchangeSouthStreet(args){
 return fitThresholdSeams(args,sections);
}
