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
  route:q.westJunctionApproach?.walk,wheel:q.westJunctionFlumeWheel};});
 assert(proof.signed===1929&&!proof.missing&&proof.route.nativeFloorSamples>=200);
 assert(proof.wheel.realPaddles===25&&proof.wheel.animatedWater&&proof.wheel.clearRouteMetres>=4.5&&proof.wheel.addedColliders===0);
 const [x,z]=proof.wheel.location;
 const frames=[['first-view-from-road',.28,[x,3.28,z]],['middle-of-works',.49,[x,3.5,z]],
   ['turn-from-the-original-road',.72,[x,3.7,z]],['landmark-on-return',.93,[x,3.1,z]]];
 const write=async (dest,t,aim,on,moment)=>{
  const data=await p.evaluate(([s,m,on,aim])=>{
   window.westJunctionFlumeWheelReview(s,on,m,aim);
   return document.querySelector('canvas').toDataURL('image/jpeg',.9).split(',')[1];
  },[t,moment,on,aim]);
  assert(data?.length>20000);
  await writeFile(out+'/'+dest+'.jpg',Buffer.from(data,'base64'));
 };
 for(const [name,t,aim] of frames)for(const on of [false,true])await write((on?'after':'before')+'-'+name,t,aim,on,1.1);
 const fav=frames[1];await write('wheel-next-phase',fav[1],fav[2],true,7.13);
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...proof,frames},null,2)+'\n');
}finally{await b.close();}
