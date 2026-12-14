import assert from 'node:assert/strict';
import {groundAtWalk,WATER} from './world.mjs';
import {rainwoodTrail} from './rainwood-trail-data.mjs';
import {trailMetres,nearestRainwoodTrail} from './rainwood-trail-math.mjs';
import {buildRainwoodTrailMarks} from './rainwood-trail-look.mjs';
let checked=0,maxGrade=0,minElevation=Infinity;
for(let j=0;j<rainwoodTrail.length-1;j++){
 const a=rainwoodTrail[j],b=rainwoodTrail[j+1],m=Math.hypot(b[0]-a[0],b[1]-a[1]),N=Math.ceil(m/.94);
 let prev=groundAtWalk(...a);
 for(let i=1;i<=N;i++){
  const t=i/N,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,y=groundAtWalk(x,z);
  const grade=Math.abs(y-prev)/(m/N);
  assert(grade<.64&&nearestRainwoodTrail(x,z).distance<.001);
  maxGrade=Math.max(maxGrade,grade);minElevation=Math.min(minElevation,y);prev=y;checked++;
 }
}
assert(minElevation>WATER+5.7&&trailMetres>800&&trailMetres<950);
assert.equal(buildRainwoodTrailMarks().receipt.postedWaypoints,5);
console.log(JSON.stringify({trailMetres,maxGrade,minElevation,gradeSamples:checked,segments:rainwoodTrail.length-1,postedWaypoints:5}));
