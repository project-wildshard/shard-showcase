import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
const [url,output]=process.argv.slice(2);
assert(url&&output,'Pass exact staged URL and a destination directory');
const q=new URL(url);
assert(q.searchParams.has('pump-workroom')&&q.searchParams.has('civic-meridian-inlay')&&q.searchParams.has('west-civic-watercourse-review'));
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
await mkdir(output,{recursive:true});
try{
 const p=await b.newPage({viewport:{width:960,height:540},deviceScaleFactor:1});
 const issues=[];p.on('pageerror',e=>issues.push(e.message));
 p.on('console',c=>{if(c.type()==='error')issues.push(c.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+660000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length)throw Error(issues.join('\n'));
  if(Date.now()>end)throw Error('Watercourse preview startup deadline');
  await new Promise(r=>setTimeout(r,450));
 }
 const proof=await p.evaluate(()=>window.reviewReceipt());
 assert.equal(proof.joinedProof.totalSamples,1929);
 assert.equal(proof.joinedProof.missing,0);
 assert(proof.civicMeridianInlay.nativePavingAndGeometryUnchanged);
 const a=proof.westCivicWatercourse;
 assert(a.sluiceReach&&a.notTeleported&&a.stalledSteps===0&&a.nativeFloorSamples>1250&&a.traveledMeters>87&&a.traveledMeters<88);
 for(let lo=0;lo<135;lo+=10){
  const records=await p.evaluate(([start,high])=>{
   const c=document.querySelector('canvas');
   return Array.from({length:high-start},(_,j)=>{
    const k=j+start,t=Math.max(0,Math.min(1,(k-2)/129));
    window.westCivicWatercourseReview(t);
    return c.toDataURL('image/jpeg',.81).split(',')[1];
   });
  },[lo,Math.min(135,lo+10)]);
  for(const [j,s] of records.entries()){
   assert(s&&s.length>18000);
   await writeFile(join(output,`frame-${String(j+lo).padStart(3,'0')}.jpg`),Buffer.from(s,'base64'));
  }
  assert.deepEqual(issues,[]);
 }
 await writeFile(join(output,'watercourse-proof.json'),JSON.stringify({...a,frames:135,fps:9,source:'Original Watercourt native controller with an independent review camera.'})+'\n');
}finally{await b.close();}
