// Two worn cart lanes and a widening footway at the Stable receiving yard.
// Coordinates stay in the measured, already-paved donor strips.
export function stableReceivingCourses(section) {
 if(section.id!=='stable main link')return [section];
 const [a,b,c,d]=section.box;
 const base=(id,z0,z1,step,tint,bed,axis='x',lift=.028)=>({
  id,box:[a,b,z0,z1],step,tint,bed,axis,lift,
 });
 return [
  base('stable threshold flags',c,-35.98,[.375,.97],'#9a8f78','#6e6251','x',.035),
  base('stable loaded wheel course',-35.98,-35.47,[.49,.58],'#716958','#665c4a','z',.025),
  base('stable road crown',-35.47,-34.54,[.285,.62],'#908571','#6c6252','x',.039),
  base('stable returning wheel course',-34.54,-34.0,[.46,.62],'#776f5c','#665c4a','z',.026),
  base('stable passing footway',-34.0,d,[.355,.84],'#8f8875','#6d6654','x',.035),
 ];
}

// Fan the shoulder courses into the cross streets; the narrow stone path
// keeps its original grades and three existing grates.
export const workingStreetThresholds=[
 {id:'Stable west door apron',axis:'z',length:[-46.14,-37.85],
  first:[-30.61,-27.87],last:[-30.61,-27.87],step:.52,seed:376,line:1,
  base:'#978b74',grout:'#6e6352',edge:'#766e5d',low:.023,high:.034,min:34,proofStride:2,edgeWiggle:0},
];
