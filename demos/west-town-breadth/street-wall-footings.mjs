import {fitThresholdSeams} from './threshold-seams.mjs';

// Boundary positions are those of the existing edited façades, not an
// overlay road or an elevated platform. Seated at the tracked floor.
const plans=[
 {id:'North Stable weighing-house apron',axis:'x',length:[-29.60,-9.41],first:[-31.74,-30.706],last:[-31.62,-30.702],seed:712,step:.51,line:0,base:'#8f8873',grout:'#6f675a',edge:'#837866',low:.023,high:.033,min:32,edgeWiggle:.04},
 {id:'Park lane house-side doorstep',axis:'x',length:[-111.43,-98.99],first:[47.208,47.45],last:[47.208,47.458],seed:326,step:.43,line:null,base:'#8f8879',grout:'#736b5c',edge:'#767467',low:.019,high:.028,min:20,edgeWiggle:.04},
 {id:'Park lane arcade-side doorstep',axis:'x',length:[-111.43,-98.99],first:[49.59,49.777],last:[49.57,49.777],seed:364,step:.44,line:null,base:'#8b8574',grout:'#71685c',edge:'#786f62',low:.019,high:.028,min:20,edgeWiggle:.04},
 {id:'Range Hall north stone apron',axis:'x',length:[-29.57,-11.41],first:[20.039,20.272],last:[20.041,20.27],seed:469,step:.49,line:null,base:'#938872',grout:'#766e5f',edge:'#938674',low:.020,high:.029,min:26,edgeWiggle:.05},
];
export const fitWallFootings=({scene,floorY})=>fitThresholdSeams({scene,floorY},plans);
