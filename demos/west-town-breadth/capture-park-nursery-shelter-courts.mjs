import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:800,height:450}}),bad=[];
 p.on('pageerror',e=>bad.push(String(e)));p.on('console',m=>{if(m.type()==='error')bad.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:80000});
 const end=Date.now()+540000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(bad.length||Date.now()>end)throw Error(bad.join('\n')||'No renderer readiness');
  await new Promise(r=>setTimeout(r,350));
 }
 const s=await p.evaluate(()=>{const q=window.reviewReceipt();return {native:q.parkGardenThroughWalk,shelters:q.parkNurseryShelterCourts,joined:q.joinedProof.totalSamples,missing:q.joinedProof.missing}});
 assert.equal(s.joined,1929);assert.equal(s.missing,0);assert(s.shelters.originalRouteUnchanged&&s.shelters.newNativeGroundedShelterCourts===2&&s.shelters.sites.every(x=>x.closestRouteCenter>4.12)&&s.native.reviewedNativeFloorSamples>600);
 for(const t of [.26,.47,.59,.78,.95])for(const on of [false,true]){
  await p.evaluate(([t,on])=>window.parkNurseryShelterCourtsReview(t,on),[t,on]);
  await p.screenshot({path:out+'/'+(on?'after-':'before-')+t+'.jpg',type:'jpeg',quality:88,timeout:70000});
 }
 assert.deepEqual(bad,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(s,null,2));
}finally{await b.close();}
