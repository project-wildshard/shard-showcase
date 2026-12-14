import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
const angles=[
 ['gate-to-pasture',[-36.1,1.75,-70.3],[-37.4,3.5,-110.1]],
 ['first-turn',[-39.2,1.76,-83.6],[-31.1,4.4,-100.7]],
 ['far-side-of-forage',[-39.3,1.8,-94.1],[-53.5,4.6,-115.6]],
 ['tack-and-far-hedge',[-36.9,1.82,-104.1],[-23.8,4.7,-122.8]],
 ['north-return',[-37.2,1.82,-122.7],[-33.6,3.7,-91.4]]
];
try{
 const p=await b.newPage({viewport:{width:900,height:506},deviceScaleFactor:1}),issues=[];
 p.on('pageerror',e=>issues.push(e.message));p.on('console',e=>{if(e.type()==='error')issues.push(e.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
 const until=Date.now()+440000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>until)throw Error(issues.join('\n')||'Stable native readiness not observed');
  await new Promise(r=>setTimeout(r,350));
 }
 const proof=await p.evaluate(()=>{const q=window.reviewReceipt();return {signed:q.joinedProof.totalSamples,missing:q.joinedProof.missing,
  gate:q.stableThresholdSaddleGate,houses:q.northStableFieldServiceHouses,windbreak:q.stableFieldWindbreak};});
 assert(proof.signed===1929&&!proof.missing&&proof.houses.realShelters===2);
 assert.equal(proof.windbreak.matureTrees,8);
 assert(proof.gate.headroomOverOriginalLane>5.6&&proof.windbreak.originalTrackClearance>=7&&proof.windbreak.addedColliders===0);
 for(const [name,eye,look] of angles)for(const on of [false,true]){
  const frame=await p.evaluate(([a,b,c])=>{
   window.stableFieldWindbreakReview(a,b,c);
   return document.querySelector('canvas').toDataURL('image/jpeg',.91).split(',')[1];
  },[eye,look,on]);
  assert(frame?.length>20000);
  await writeFile(out+'/'+(on?'after':'before')+'-'+name+'.jpg',Buffer.from(frame,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...proof,angles},null,2)+'\n');
}finally{await b.close();}
