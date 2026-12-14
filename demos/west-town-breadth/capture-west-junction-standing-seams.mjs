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
  if(issues.length||Date.now()>until)throw Error(issues.join('\n')||'West Junction runtime not ready');
  await new Promise(r=>setTimeout(r,350));
 }
 const proof=await p.evaluate(()=>{const q=window.reviewReceipt();return {signed:q.joinedProof.totalSamples,missing:q.joinedProof.missing,
  route:q.westJunctionApproach?.walk,wheel:q.westJunctionFlumeWheel,roofs:q.westJunctionStandingSeams};});
 assert(proof.signed===1929&&!proof.missing&&proof.route.nativeFloorSamples>=200);
 assert(proof.wheel.realPaddles===25&&proof.wheel.animatedWater&&proof.wheel.clearRouteMetres>=4.5&&proof.wheel.addedColliders===0);
 assert(proof.roofs.continuousCopperRoofs===2&&proof.roofs.metalSurfaceArea>111&&proof.roofs.originalTimberSeatFramesRetained&&proof.roofs.addedColliders===0);
 const frames=[
  ['from-the-native-tank-road',[-170.8,1.88,-89.54],[-178.8,2.30,-93.2]],
  ['working-pipes-under-the-cover',[-183.45,1.89,-90.42],[-175.6,2.21,-94.03]],
  ['filter-court-return',[-187.33,2.53,-107.53],[-177.1,2.89,-115.1]],
  ['weather-deck-above-the-courts',[-170.4,8.9,-87.2],[-176.5,2.8,-96.13]]
 ];
 for(const [name,eye,aim] of frames)for(const on of [false,true]){
  const data=await p.evaluate(([e,a,enabled])=>{
   window.westJunctionStandingSeamsReview(e,a,enabled);
   return document.querySelector('canvas').toDataURL('image/jpeg',.9).split(',')[1];
  },[eye,aim,on]);
  assert(data?.length>20000);
  await writeFile(out+'/'+(on?'after':'before')+'-'+name+'.jpg',Buffer.from(data,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...proof,frames},null,2)+'\n');
}finally{await b.close();}
