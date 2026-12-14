import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:900,height:506},deviceScaleFactor:1}),issues=[];
 p.on('pageerror',e=>issues.push(e.message));p.on('console',e=>{if(e.type()==='error')issues.push(e.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
 const until=Date.now()+440000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>until)throw Error(issues.join('\n')||'Range runtime not ready');
  await new Promise(r=>setTimeout(r,350));
 }
 const proof=await p.evaluate(()=>{const q=window.reviewReceipt();return {signed:q.joinedProof.totalSamples,missing:q.joinedProof.missing,
  route:q.rangeExercisePromenade,catchwaters:q.rangeStoneCatchwaters,arch:q.rangeSpringAqueduct,woods:q.rangeBermCrownWoods};});
 assert(proof.signed===1929&&!proof.missing&&proof.catchwaters.fittedWaterLengthMetres===31);
 assert(proof.woods.hardwoods===20&&proof.woods.understoryShrubs>=55&&proof.woods.addedColliders===0);
 const frames=[['from-gate-road',.64,[-51,8.1,162]],['broad-slope',.80,[-63.4,8.3,162.5]],['overlook-together',.94,[-72.2,6.7,154]],['western-shoulder',1,[-76,8.5,161]]];
 const write=async (dest,t,aim,on,moment)=>{
  const data=await p.evaluate(([s,m,on,aim])=>{
   window.rangeBermCrownWoodsReview(s,on,aim);
   return document.querySelector('canvas').toDataURL('image/jpeg',.9).split(',')[1];
  },[t,moment,on,aim]);
  assert(data?.length>20000);
  await writeFile(out+'/'+dest+'.jpg',Buffer.from(data,'base64'));
 };
 for(const [name,t,aim] of frames)for(const on of [false,true])await write((on?'after':'before')+'-'+name,t,aim,on,1.1);
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...proof,frames},null,2)+'\n');
}finally{await b.close();}
