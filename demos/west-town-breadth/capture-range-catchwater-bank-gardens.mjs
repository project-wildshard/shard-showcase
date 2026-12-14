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
  route:q.rangeExercisePromenade,catchwaters:q.rangeStoneCatchwaters,gardens:q.rangeCatchwaterBankGardens};});
 assert(proof.signed===1929&&!proof.missing&&proof.catchwaters.fittedWaterLengthMetres===31);
 assert(proof.catchwaters.rows.every(r=>r.nativeFootingRays===75&&r.clearanceMetres>=3.3));
 assert(proof.gardens.rootedDrifts.length===3&&proof.gardens.rootedTufts>=180&&proof.gardens.addedColliders===0);
 const frames=[...proof.catchwaters.rows.map((x,i)=>['whole-basin-'+i,[.14,.42,.72][i],[x.centre[0],.98,x.centre[1]]]),
  ['upper-layout-on-the-walk',.35,null],['lower-layout-on-the-walk',.71,null]];
 const write=async (dest,t,aim,on,moment)=>{
  const data=await p.evaluate(([s,m,on,aim])=>{
   window.rangeCatchwaterBankGardensReview(s,on,m,aim);
   return document.querySelector('canvas').toDataURL('image/jpeg',.9).split(',')[1];
  },[t,moment,on,aim]);
  assert(data?.length>20000);
  await writeFile(out+'/'+dest+'.jpg',Buffer.from(data,'base64'));
 };
 for(const [name,t,aim] of frames)for(const on of [false,true])await write((on?'after':'before')+'-'+name,t,aim,on,1.1);
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...proof,frames},null,2)+'\n');
}finally{await b.close();}
