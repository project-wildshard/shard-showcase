import {fitThresholdSeams} from './threshold-seams.mjs';
const plans=[
 // The weight court begins at the previous paved doorstep, and ends at
 // the level of the original public road. No fill beneath the houses.
 {id:'Weigh House market court',axis:'z',length:[6.14,18.48],first:[-100.87,-92.67],last:[-100.87,-92.37],seed:378,step:.59,line:1,base:'#a09481',grout:'#746d62',edge:'#918572',low:.021,high:.034,min:144},
 // Adjoining gap in the market approach; keep the original ZIP House
 // east wall, service threshold and playable entry position.
 {id:'ZIP House market corner',axis:'z',length:[-16,-5.13],first:[-105.96,-99.12],last:[-105.78,-99.16],seed:490,step:.55,line:1,base:'#9b907b',grout:'#746d63',edge:'#8d816f',low:.021,high:.032,min:72},
 // Short inner Park opening, ground fit to the previous source walkway.
 {id:'Park shared back lane',axis:'x',length:[-111.47,-98.47],first:[47.24,49.70],last:[47.22,49.72],seed:615,step:.43,line:1,base:'#8e8a77',grout:'#777366',edge:'#85806c',low:.021,high:.032,min:50},
];
export const fitMarketCrossCourts=({scene,floorY})=>fitThresholdSeams({scene,floorY},plans);
