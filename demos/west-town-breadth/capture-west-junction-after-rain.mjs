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
  route:q.westJunctionApproach?.walk,wheel:q.westJunctionFlumeWheel,roofs:q.westJunctionStandingSeams,vapour:q.westJunctionWorkingVapour,rain:q.westJunctionAfterRain};});
 assert(proof.signed===1929&&!proof.missing&&proof.route.nativeFloorSamples>=200);
 assert(proof.wheel.realPaddles===25&&proof.wheel.animatedWater&&proof.wheel.clearRouteMetres>=4.5&&proof.wheel.addedColliders===0);
 assert(proof.roofs.continuousCopperRoofs===2&&proof.roofs.metalSurfaceArea>111&&proof.roofs.originalTimberSeatFramesRetained&&proof.roofs.addedColliders===0);
 assert(proof.vapour.plumes===4&&proof.vapour.puffs===44&&proof.vapour.addedColliders===0);
 assert(proof.rain.nativeOriginalGeometryRetained&&proof.rain.nativeMeshesRestoredExactlyWhenOff===3&&proof.rain.newDraws===0);
 const frames=[['working-yard-wide',.24],['yard-and-wheel',.50],['under-the-copper-court',.73],['turn-back-to-the-reservoir',.90]];
 const check=async(name,f,phase,on)=>{
  const data=await p.evaluate(([p,t,enabled])=>{
   window.westJunctionAfterRainReview(p,enabled);
   return document.querySelector('canvas').toDataURL('image/jpeg',.92).split(',')[1];
  },[f,phase,on]);
  assert(data?.length>20000);
  await writeFile(out+'/'+name+'.jpg',Buffer.from(data,'base64'));
 };
 for(const [name,t] of frames)for(const on of [false,true])await check((on?'after':'before')+'-'+name,t,3.4,on);
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...proof,frames},null,2)+'\n');
}finally{await b.close();}
