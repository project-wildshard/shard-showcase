import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
const angles=[
 ['gate-into-the-field',[-36.1,1.75,-70.3],[-37.4,3.1,-110.1]],
 ['west-forage-approach',[-39.6,1.74,-80.9],[-52.1,2.7,-97.3]],
 ['east-tack-from-the-track',[-33.5,2.18,-91.8],[-24.2,2.8,-111.8]],
 ['beyond-both-shelters',[-37.2,1.82,-115.7],[-34.7,2.6,-89.1]]
];
try{
 const p=await b.newPage({viewport:{width:800,height:450},deviceScaleFactor:1}),issues=[];
 p.on('pageerror',e=>issues.push(e.message));p.on('console',e=>{if(e.type()==='error')issues.push(e.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
 const until=Date.now()+440000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>until)throw Error(issues.join('\n')||'Stable native readiness not observed');
  await new Promise(r=>setTimeout(r,420));
 }
 const proof=await p.evaluate(()=>{const q=window.reviewReceipt();return {signed:q.joinedProof.totalSamples,missing:q.joinedProof.missing,
  piers:q.stableDressedThresholdPiers,gate:q.stableThresholdSaddleGate,houses:q.northStableFieldServiceHouses};});
 assert(proof.signed===1929&&!proof.missing&&proof.piers.nativeFenceMeshesKept===350);
 assert(proof.houses?.realShelters===2&&proof.houses.addedColliders===0&&proof.houses.rows.every(x=>x.nativeFootprintRays===49));
 assert(proof.gate.originalPiersAndNativeGroundRetained&&proof.gate.headroomOverOriginalLane>=5.6&&proof.gate.addedColliders===0);
 for(const [name,eye,aim] of angles)for(const on of [false,true]){
  const data=await p.evaluate(([a,b,c])=>{
   window.northStableFieldServiceHousesReview(a,b,c);
   return document.querySelector('canvas').toDataURL('image/jpeg',.88).split(',')[1];
  },[eye,aim,on]);
  assert(data?.length>20000);
  await writeFile(out+'/'+(on?'after':'before')+'-'+name+'.jpg',Buffer.from(data,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...proof,angles},null,2)+'\n');
}finally{await b.close();}
