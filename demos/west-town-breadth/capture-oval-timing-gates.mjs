import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
const frames=[
 ['south-course-first-gate',[-98.6,1.81,-151.21],[-105.5,1.91,-148.0]],
 ['south-course-second-gate',[-138.4,1.80,-152.3],[-145,2.07,-148]],
 ['the-east-bend',[-32.3,1.81,-161.3],[-28.8,2.07,-171.7]],
 ['across-the-north-straight',[-91.1,2.34,-220.07],[-101.83,2.04,-224]],
];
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
  approach:q.northStableThroughReveal,oval:q.northOvalSouthLeg,light:q.northRidingLight,gates:q.ovalTimingGateSurrounds};});
 assert(proof.signed===1929&&!proof.missing&&proof.approach.meters===76.87&&proof.oval.metres===120.47);
 assert(proof.light.fixedWorldShadow&&proof.light.shadowAtlas[0]>=3072&&proof.light.newPasses===0);
 assert(proof.gates.originalCueMeshesRetained===32&&proof.gates.newBronzeGateSurrounds===8&&proof.gates.addedColliders===0);
 const native=[];
 for(const [name,eye,aim] of frames){
  for(const on of [false,true]){
   const result=await p.evaluate(([x,y,ok])=>{
    const r=window.ovalTimingGateSurroundsReview(x,y,ok);
    return {...r,jpeg:document.querySelector('canvas').toDataURL('image/jpeg',.91).split(',')[1]};
   },[eye,aim,on]);
   const {jpeg,...metrics}=result;
   assert(jpeg?.length>20000);
   native.push({name,eye,aim,on,...metrics});
   await writeFile(out+'/'+(on?'after':'before')+'-'+name+'.jpg',Buffer.from(jpeg,'base64'));
  }
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...proof,native},null,2)+'\n');
}finally{await b.close();}
