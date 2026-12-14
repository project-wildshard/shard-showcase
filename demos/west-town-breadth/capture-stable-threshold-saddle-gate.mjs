import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
const angles=[
 ['roadside-wide',[-36.01,1.69,-61.5],[-36.04,3.96,-77.7]],
 ['roadside-rider',[-36.22,2.25,-65.3],[-36.0,4.0,-78.0]],
 ['west-rail-angle',[-39.76,1.72,-65.26],[-34.4,4.14,-76.4]],
 ['paddock-return',[-33.40,1.84,-82.5],[-36.4,3.9,-68.8]]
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
  piers:q.stableDressedThresholdPiers,gate:q.stableThresholdSaddleGate};});
 assert(proof.signed===1929&&!proof.missing&&proof.piers.nativeFenceMeshesKept===350);
 assert(proof.gate.originalPiersAndNativeGroundRetained&&proof.gate.headroomOverOriginalLane>=5.6&&proof.gate.addedColliders===0);
 for(const [name,eye,aim] of angles)for(const on of [false,true]){
  const data=await p.evaluate(([a,b,c])=>{
   window.stableSaddleGateReview(a,b,c);
   return document.querySelector('canvas').toDataURL('image/jpeg',.88).split(',')[1];
  },[eye,aim,on]);
  assert(data?.length>20000);
  await writeFile(out+'/'+(on?'after':'before')+'-'+name+'.jpg',Buffer.from(data,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...proof,angles},null,2)+'\n');
}finally{await b.close();}
