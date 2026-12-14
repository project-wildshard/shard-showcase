import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,rename,stat,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
const [url,out]=process.argv.slice(2), frames=216,fps=12;
assert.equal(new URL(url).searchParams.get('preset'),'north-stable-through-reveal');
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:800,height:450},deviceScaleFactor:1}),issues=[];
 p.on('pageerror',e=>issues.push(e.message));p.on('console',e=>{if(e.type()==='error')issues.push(e.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
 const until=Date.now()+440000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>until)throw Error(issues.join('\n')||'Stable native readiness not observed');
  await new Promise(r=>setTimeout(r,350));
 }
 const proof=await p.evaluate(()=>{const q=window.reviewReceipt();return {signed:q.joinedProof.totalSamples,missing:q.joinedProof.missing,
  route:q.northStableThroughReveal,gate:q.stableThresholdSaddleGate,houses:q.northStableFieldServiceHouses,
  windbreak:q.stableFieldWindbreak,watershed:q.northPastureWatershed};});
 assert(proof.signed===1929&&!proof.missing&&proof.gate.headroomOverOriginalLane>5.6);
 assert(proof.houses.realShelters===2&&proof.windbreak.matureTrees===8&&proof.watershed.folds.length===2);
 assert(proof.route.meters===76.87&&proof.route.nativeFloorSamples===1128&&proof.route.geometryClearanceRays===6750&&proof.route.editedColliders===0);
 for(let lo=0;lo<frames;lo+=4){
  const tasks=[];
  for(let i=lo;i<Math.min(lo+4,frames);i++){
   const name=join(out,'frame-'+String(i).padStart(3,'0')+'.jpg');
   if((await stat(name).catch(()=>null))?.size>15000)continue;
   tasks.push([i,name]);
  }
  if(!tasks.length)continue;
  const images=await p.evaluate(data=>data.map(i=>{
   window.northStableThroughReveal(i/215);
   return document.querySelector('canvas').toDataURL('image/jpeg',.85).split(',')[1];
  }),tasks.map(x=>x[0]));
  assert.deepEqual(issues,[]);
  for(const [i,blob] of images.entries()){
   const [index,dest]=tasks[i];
   let frame=blob?Buffer.from(blob,'base64'):null;
   if(!frame||frame.length<14000){
    await p.evaluate(k=>window.northStableThroughReveal(k/215),index);
    frame=await p.screenshot({type:'jpeg',quality:85,timeout:80000});
   }
   assert(frame.length>15000&&frame[0]===255&&frame[1]===216,'Invalid native image '+index);
   await writeFile(dest+'.next',frame);await rename(dest+'.next',dest);
  }
 }
 await writeFile(join(out,'native-proof.json'),JSON.stringify({...proof,frames,sourceFPS:fps,resolution:[800,450]},null,2)+'\n');
}finally{await b.close();}
