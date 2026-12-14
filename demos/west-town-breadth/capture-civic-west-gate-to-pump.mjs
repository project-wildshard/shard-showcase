import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';
const [url,out]=process.argv.slice(2);
assert.equal(new URL(url).searchParams.get('preset'),'civic-west-gate-to-pump');
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:760,height:428},deviceScaleFactor:1});
 const issues=[];page.on('pageerror',e=>issues.push(e.message));
 page.on('console',m=>{if(m.type()==='error')issues.push(m.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+480000;
 while(!await page.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>end)throw Error(issues.join('\n')||'Civic rainline did not initialize');
  await new Promise(r=>setTimeout(r,400));
 }
 let proof;
 for(const [i,t] of [0,.065,.16,.27,.39,.58,.72,.88,1].entries())for(const active of [false,true]){
  const {jpeg,frame}=await page.evaluate(([t,active])=>{
   const frame=window.civicAfterRainReview(t,active);
   return {frame,jpeg:document.querySelector('canvas').toDataURL('image/jpeg',.90).split(',')[1]};
  },[t,active]);
  proof??=frame;
  assert.deepEqual(proof.route,frame.route);
  assert.deepEqual(proof.stone,frame.stone);
  assert.equal(frame.stone.addedDrawCalls,0);
  assert.equal(frame.stone.addedColliders,0);
  if(frame.vaults){
   assert(frame.vaults.seats.length===3&&frame.vaults.seats.every(x=>x.sourceBearings.length===6));
   assert(frame.vaults.minimumWalkClearance>=5.70&&frame.vaults.measuredWalkPositions>=56);
   assert.equal(frame.vaults.addedColliders,0);
  }
  assert(frame.route.sluiceReach&&frame.route.notTeleported&&frame.route.stalledSteps===0);
  assert(frame.route.traveledMeters>140&&frame.route.traveledMeters<143);
  assert(frame.route.nativePlayerSteps>=2000&&frame.route.nativeFloorSamples===2051);
  assert.equal(frame.route.starts,'West Gate');assert.equal(frame.route.ends,'Pump House');
  assert.equal(frame.stone.bounds.west,-137);assert(frame.light.shadowWorldSize[0]===158);
  assert(jpeg.length>20000);
  await writeFile(out+'/seat-'+i+(active?'-dressed':'-base')+'.jpg',Buffer.from(jpeg,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close();}
