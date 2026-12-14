import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
const angles=[
 ['gate-to-pasture',[-36.1,1.75,-70.3],[-37.4,3.5,-110.1]],
 ['pasture-middle',[-38.1,1.8,-105.6],[-42.4,4.3,-146.0]],
 ['oval-approach',[-41.5,1.80,-134.1],[-60.3,5.8,-174.7]],
 ['east-of-road',[-34.7,1.82,-91.7],[-22.6,4.6,-121.8]]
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
  windbreak:q.stableFieldWindbreak,watershed:q.northPastureWatershed};});
 assert(proof.signed===1929&&!proof.missing&&proof.windbreak.matureTrees===8);
 assert(proof.watershed.folds.length===2&&proof.watershed.addedColliders===0&&proof.watershed.nativeNorthEdge===-245);
 for(const [name,eye,look] of angles)for(const on of [false,true]){
  const frame=await p.evaluate(([a,b,c])=>{
   window.northPastureWatershedReview(a,b,c);
   return document.querySelector('canvas').toDataURL('image/jpeg',.91).split(',')[1];
  },[eye,look,on]);
  assert(frame?.length>20000);
  await writeFile(out+'/'+(on?'after':'before')+'-'+name+'.jpg',Buffer.from(frame,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...proof,angles},null,2)+'\n');
}finally{await b.close();}
