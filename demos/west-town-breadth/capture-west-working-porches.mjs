import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';
const [url,out]=process.argv.slice(2);
assert.equal(new URL(url).searchParams.get('preset'),'civic-west-trade-approach');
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
  if(issues.length||Date.now()>end)throw Error(issues.join('\n')||'West trade approach did not initialize');
  await new Promise(r=>setTimeout(r,400));
 }
 let proof;
 for(const [i,t] of [.04,.09,.15,.23,.31,.39].entries())for(const active of [false,true]){
  const {jpeg,frame}=await page.evaluate(([t,active])=>{
   const frame=window.westWorkingPorchReview(t,active);
   return {frame,jpeg:document.querySelector('canvas').toDataURL('image/jpeg',.90).split(',')[1]};
  },[t,active]);
  proof??=frame;
  assert.deepEqual(proof.route,frame.route);
  assert.deepEqual(proof.porches,frame.porches);
  assert(frame.porches.sites.length>=3&&frame.porches.minimumStreetClearance>=4.19);
  assert(frame.porches.originalStreetRetained&&!frame.porches.addedCollision);
  assert(frame.route.sluiceReach&&frame.route.notTeleported&&frame.route.stalledSteps===0);
  assert(frame.route.traveledMeters>141&&frame.route.traveledMeters<142&&frame.route.nativeFloorSamples===2051);
  assert(jpeg.length>20000);
  await writeFile(out+'/seat-'+i+(active?'-dressed':'-base')+'.jpg',Buffer.from(jpeg,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close();}
