import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';
const [url,out]=process.argv.slice(2);
assert.equal(new URL(url).searchParams.get('preset'),'cross-town-park-willows');
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:760,height:428},deviceScaleFactor:1});
 const issues=[];
 page.on('pageerror',e=>issues.push(e.message));
 page.on('console',m=>{if(m.type()==='error')issues.push(m.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+480000;
 while(!await page.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>end)throw Error(issues.join('\n')||'Park willow belts did not initialize');
  await new Promise(r=>setTimeout(r,400));
 }
 let receipt;
 for(const [i,t] of [.805,.863,.903,.939,.970,.986].entries())for(const enabled of [false,true]){
  const {jpeg,frame}=await page.evaluate(([t,on])=>{
   const frame=window.parkThresholdWillowsReview(t,on);
   return {frame,jpeg:document.querySelector('canvas').toDataURL('image/jpeg',.90).split(',')[1]};
  },[t,enabled]);
  const p=frame.willows;
  if(issues.length)throw Error(issues[0]);
  receipt??=p;assert.deepEqual(receipt,p);
  assert.equal(p.route.length,142);
  assert.equal(p.route.samples,693);
  assert.equal(frame.greenStreet.allOriginalTownFloorSamples,1929);
  assert(p.treeSeats.length>=6&&p.leaves>=4500);
  assert(p.minTrunkClearance>=8.75&&p.nativePathGuards>0);
  assert(p.geometryUnchanged&&!p.addedCollision&&frame.eye[0]===-95);
  assert(jpeg.length>11000);
  await writeFile(out+'/seat-'+i+(enabled?'-willows':'-base')+'.jpg',Buffer.from(jpeg,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(receipt,null,2)+'\n');
}finally{await browser.close();}
