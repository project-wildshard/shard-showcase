import {fitThresholdSeams} from './threshold-seams.mjs';
const sections=[
 {id:'Tinker east service footway',axis:'z',length:[-19.37,-6.72],first:[-57.31,-56.11],last:[-57.34,-55.99],seed:694,step:.48,line:1,base:'#a59780',grout:'#786e60',edge:'#8e826f',low:.021,high:.031,min:40},
 {id:'North cart lane sill under lot 15',axis:'x',length:[-89.44,-80.86],first:[-47.765,-47.31],last:[-47.76,-47.36],seed:913,step:.36,proofStride:2,line:null,base:'#998f7b',grout:'#706858',edge:'#8d806b',low:.036,high:.047,min:8},
 {id:'North cart lane sill under lot 19',axis:'x',length:[-89.30,-81.10],first:[-45.690,-45.259],last:[-45.619,-45.29],seed:792,step:.36,proofStride:2,line:null,base:'#9e947e',grout:'#756d5b',edge:'#908671',low:.035,high:.046,min:8}
];
export function groundServiceSills({scene,floorY}){return fitThresholdSeams({scene,floorY},sections);}
