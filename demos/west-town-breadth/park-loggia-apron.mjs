import {fitThresholdSeams} from './threshold-seams.mjs';

// Two legs meet around the north-east stone post. The original road lip
// is intentionally kept in the ground rays, not flattened by new colliders.
const portions=[
 {id:'Park Loggia apron facing the public square',axis:'z',length:[49.30,59.01],
  first:[-99.116,-98.08],last:[-99.111,-98.10],seed:429,step:.385,line:1,
  base:'#a09a86',grout:'#7e7465',edge:'#8d826e',low:.020,high:.033,min:29,edgeWiggle:.13,proofStride:3},
 {id:'North Loggia passage apron to the carved corner',axis:'x',length:[-111.49,-99.12],
  first:[49.025,49.781],last:[49.004,49.779],seed:450,step:.43,line:null,
  base:'#9c9580',grout:'#797264',edge:'#817866',low:.020,high:.033,min:31,edgeWiggle:.16,proofStride:3}
];
export function seatParkLoggiaApron({scene,floorY}){
 return fitThresholdSeams({scene,floorY},portions);
}
