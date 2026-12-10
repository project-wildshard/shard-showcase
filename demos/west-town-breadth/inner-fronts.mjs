import {fitThresholdSeams} from './threshold-seams.mjs';
const sections=[
 {id:'East Ward house 25 foundation walk',axis:'z',length:[-31.59,-20.47],first:[-41.49,-39.81],last:[-41.49,-39.72],seed:498,step:.51,line:1,base:'#a89b84',grout:'#817766',edge:'#8c826e',low:.019,high:.029,min:39},
 {id:'South Ward house 33 arcade apron',axis:'z',length:[21.44,31.47],first:[-93.39,-90.68],last:[-93.01,-90.67],seed:287,step:.56,line:0,base:'#938975',grout:'#6e685c',edge:'#8c806d',low:.020,high:.029,min:56}
];
export function groundInnerFronts({scene,floorY}){return fitThresholdSeams({scene,floorY},sections);}
