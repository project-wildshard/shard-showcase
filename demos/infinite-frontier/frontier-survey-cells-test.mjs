import assert from 'node:assert/strict';
import {groundAtWalk,move} from './world.mjs';
import {surveySite,localSurveySite,canSurvey,surveyEntry} from './frontier-survey-cells.mjs';
import {makeSurveyMotif} from './frontier-survey-motifs.mjs';
const distinct=new Set(),cases=[];
for(const [c,cell] of [['glacial',[12,17]],['dune',[5,-11]],['fen',[8,6]],['rift',[-7,-9]]]){
 const s=surveySite(...cell),start=surveyEntry(c);distinct.add(s.kind);
 assert(Math.hypot(s.x,s.z)>80000&&start.max<.55);
 const model=makeSurveyMotif(s);assert(model.root.children.length>10);
 model.setRecorded();model.dispose();
 let at={...start,y:groundAtWalk(start.x,start.z),vy:0};
 for(let i=0;i<125&&!canSurvey(s,at.x,at.z,at.y);i++)
  at=move(at,{forward:true,back:false,left:false,right:false,fast:false,jump:false},.036,groundAtWalk,()=>true);
 assert(canSurvey(s,at.x,at.z,at.y));
 assert.equal(localSurveySite(at.x,at.z)?.id,s.id);
 cases.push({name:s.name,coord:[s.x,s.z],walk:Math.hypot(at.x-start.x,at.z-start.z)});
}
assert.equal(distinct.size,4);
const initial=surveySite(8,6);
let valid=0;for(let z=53;z<64;z++)for(let x=-46;x<-33;x++)if(surveySite(x,z))valid++;
assert.deepEqual(surveySite(8,6),initial);assert(valid>=115);
assert.equal(localSurveySite(0,0),null);
console.log(JSON.stringify({cases,distantCells:valid,consistentAfterEviction:true}));
