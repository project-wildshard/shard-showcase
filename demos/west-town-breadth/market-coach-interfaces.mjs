// Two building-scale changes: the market arcade gets a working upper hall;
// the coach shed's existing carriage apron reads as a continuous work surface.
export const marketArcadeHall={
 label:'Lot 24 arcade and upper guild hall',
 bays:[[-3.17,2.54,1.56,2.64,.40],[-1.09,2.54,1.48,2.64,.40],
  [1.09,2.54,1.48,2.64,.40],[3.17,2.54,1.56,2.64,.40],
  [-3.63,6.25,1.12,1.86,.25],[0,6.10,4.78,2.34,.35],[3.55,6.25,1.26,1.86,.25]],
 gallery:5,
};
const common={axis:'x',first:[-46.04,-37.58],last:[-46.14,-37.87],edgeWiggle:0,proofStride:3,low:.023,high:.036};
export const coachCourtCourses=[
 {...common,id:'Stable coach wall-side unloading flags',length:[-41.75,-39.37],step:.53,seed:819,line:0,base:'#918775',grout:'#5f5647',edge:'#7c6c58',min:18},
 {...common,id:'Stable coach shared turning surface',length:[-39.37,-30.62],step:.72,seed:131,line:null,base:'#887a64',grout:'#6f6350',edge:'#706652',min:102},
];
