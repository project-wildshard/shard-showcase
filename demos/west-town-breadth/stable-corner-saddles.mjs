import {fitThresholdSeams} from './threshold-seams.mjs';
// This is the other two legs of the existing weighing-house approach.
// Parallel to the two façades, the worn slabs widen at the NW turning
// point and taper into the native road, without a filled raised kerb.
const seams=[
 {id:'inside of the Stable west turn',axis:'z',length:[-31.62,-20.16],
  first:[-33.72,-29.682],last:[-32.15,-29.67],seed:178,step:.45,line:0,
  base:'#999184',grout:'#82796a',edge:'#777467',low:.021,high:.037,min:85,edgeWiggle:.4},
 {id:'widened Stable north approach shoulder',axis:'x',length:[-33.68,-9.39],
  first:[-33.36,-31.648],last:[-32.54,-31.621],seed:631,step:.49,line:null,
  base:'#9d9482',grout:'#82796a',edge:'#777467',low:.022,high:.036,min:85,edgeWiggle:.3}
];
export const groundStableCornerSaddles=({scene,floorY})=>fitThresholdSeams({scene,floorY},seams);
