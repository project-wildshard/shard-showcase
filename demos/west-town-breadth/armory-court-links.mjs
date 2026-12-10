import {fitThresholdSeams} from './threshold-seams.mjs';

// No new walk edges: these dressed cuts meet the actual Armory sill,
// the west carrying track and the original polygonal public square.
const joins=[
 {id:'Armory west heel to receiving sill',axis:'z',length:[19.932,21.86],
  first:[-73.38,-71.99],last:[-73.53,-71.98],seed:1521,step:.257,line:null,
  base:'#a19884',grout:'#817663',edge:'#8e826f',low:.021,high:.030,min:20,edgeWiggle:.09,proofStride:2},
 {id:'Armory court southwest turning yard',axis:'z',length:[25.076,28.341],
  first:[-73.12,-63.742],last:[-72.44,-64.78],seed:1537,step:.461,line:1,
  base:'#a09989',grout:'#8a806d',edge:'#918674',low:.018,high:.027,min:73,edgeWiggle:.3,proofStride:2},
 {id:'Armory west light cart mouth',axis:'z',length:[21.89,25.10],
  first:[-68.41,-66.78],last:[-69.28,-65.52],seed:1559,step:.38,line:null,
  base:'#a19680',grout:'#817562',edge:'#8e826f',low:.018,high:.026,min:29,edgeWiggle:.27,proofStride:2}
];
export function groundArmoryCourtLinks(args){return fitThresholdSeams(args,joins);}
