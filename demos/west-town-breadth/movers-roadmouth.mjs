import {fitThresholdSeams} from './threshold-seams.mjs';
const sections=[
 {id:'Movers cartway seam',axis:'z',length:[-61.83,-57.99],first:[-98.15,-91.85],last:[-98.17,-91.82],seed:643,step:.48,line:null,base:'#948b7a',grout:'#777062',edge:'#a39983',low:.019,high:.027,grade:[.094,.080],permittedLift:.124,min:64},
 {id:'Movers west footway flare',axis:'z',length:[-65.91,-58.68],first:[-100.13,-98.14],last:[-100.12,-98.13],seed:255,step:.48,line:1,base:'#9b917a',grout:'#7a7162',edge:'#9e9580',low:.022,high:.032,min:30},
 {id:'Movers east footway flare',axis:'z',length:[-65.89,-58.79],first:[-91.86,-89.87],last:[-91.85,-89.92],seed:922,step:.48,line:0,base:'#9e947e',grout:'#7e7568',edge:'#9b917a',low:.022,high:.032,min:30}
];
export function joinMoversRoadmouth(options){return fitThresholdSeams(options,sections);}
