import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2), angles=[.14,.28,.46,.62,.82,1];
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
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
  route:q.northStableThroughReveal,meadow:q.northPaddockMeadowRibbons};});
 assert(proof.signed===1929&&!proof.missing&&proof.route.meters===76.87);
 assert(proof.meadow.rootedTufts>=1000&&proof.meadow.clearanceMetres>=1.85&&proof.meadow.addedColliders===0);
 for(const t of angles)for(const on of [false,true]){
  const frame=await p.evaluate(([a,ok])=>{
   window.northPaddockMeadowReview(a,ok);
   return document.querySelector('canvas').toDataURL('image/jpeg',.91).split(',')[1];
  },[t,on]);
  assert(frame?.length>20000);
  await writeFile(out+'/'+(on?'after':'before')+'-'+t+'.jpg',Buffer.from(frame,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...proof,angles},null,2)+'\n');
}finally{await b.close();}
