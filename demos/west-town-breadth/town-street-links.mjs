import {fitThresholdSeams} from './threshold-seams.mjs';

const street=[
 // A broad stone junction between the rear of the pump house and the
 // road to the sawmill. Meet, but do not pave over, the two workyards.
 {id:'Pump and sawyer cross lane',axis:'x',length:[-64.93,-43.14],first:[32.16,35.52],last:[32.23,35.43],
   seed:411,step:.57,line:1,base:'#9d927c',grout:'#797265',edge:'#a09278',low:.019,high:.028,min:160,edgeWiggle:.29},
 // West Gate shoulders truncate clear of the source piers. The
 // unmodified 12 m road and original floor under the arch remain.
 {id:'West Gate north inner shoulder',axis:'x',length:[-126.87,-117.01],first:[-5.96,-4.60],last:[-6.19,-4.47],
   seed:38,step:.55,line:1,base:'#a39885',grout:'#746e62',edge:'#8d8371',low:.018,high:.025,min:32,edgeWiggle:.12},
 {id:'West Gate south inner shoulder',axis:'x',length:[-126.85,-117.02],first:[4.56,5.94],last:[4.33,6.18],
   seed:77,step:.61,line:0,base:'#a89a84',grout:'#756d60',edge:'#8c806e',low:.019,high:.027,min:29,edgeWiggle:.13}
];
export const groundTownStreetLinks=args=>fitThresholdSeams(args,street);
