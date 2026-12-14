import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out,frameArg='0']=process.argv.slice(2);
const frames=Number(frameArg);
assert(frames===0||Number.isInteger(frames)&&frames>=2&&frames<=144);
assert.equal(new URL(url).searchParams.get('preset'),'park-east-orchard');
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:760,height:428},deviceScaleFactor:1}),issues=[];
 page.on('pageerror',e=>issues.push(e.message));page.on('console',m=>{if(m.type()==='error')issues.push(m.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const deadline=Date.now()+540000;
 while(!await page.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>deadline)throw Error(issues.join('\n')||'East orchard did not load');
  await new Promise(r=>setTimeout(r,350));
 }
 let proof;
 for(const [i,t] of [.12,.22,.32,.48,.61,.82].entries())for(const on of [false,true]){
  const shot=await page.evaluate(([t,on])=>{
   const r=window.parkEastOrchardWindbreakReview(t,on);
   return {route:r.route,windbreak:r.windbreak,pose:{eye:r.eye,aim:r.aim,fov:r.fov},
    jpg:document.querySelector('canvas').toDataURL('image/jpeg',.90).split(',')[1]};
  },[t,on]);
  proof??={route:shot.route,windbreak:shot.windbreak};
  assert.deepEqual(shot.route,proof.route);assert.deepEqual(shot.windbreak,proof.windbreak);
  assert(proof.route.reviewedNativeFloorSamples===717&&proof.route.checkedGeometryRays===4284);
  assert.equal(proof.route.meters,51.44);
  assert(proof.windbreak.trees>=7&&proof.windbreak.minTrunkSetback>=4.79);
  assert(proof.windbreak.keptExistingWalk&&!proof.windbreak.addedColliders);
  assert(shot.jpg.length>20000);
  await writeFile(out+'/seat-'+i+(on?'-dressed':'-base')+'.jpg',Buffer.from(shot.jpg,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(proof,null,2)+'\n');
 if(frames){
  const dir=out+'/frames',start=1/95;
  await mkdir(dir,{recursive:true});
  for(let a=0;a<frames;a+=4){
   const times=Array.from({length:Math.min(4,frames-a)},(_,j)=>start+(1-start)*(a+j)/(frames-1));
   const jpeg=await page.evaluate(times=>times.map(t=>{
    (window.parkNativeFilmView??window.parkGardenThroughWalk)(t);
    return document.querySelector('canvas').toDataURL('image/jpeg',.85).split(',')[1];
   }),times);
   for(const [i,jpg] of jpeg.entries()){
    assert(jpg.length>20000);
    await writeFile(dir+'/frame-'+String(a+i).padStart(3,'0')+'.jpg',Buffer.from(jpg,'base64'));
   }
   assert.deepEqual(issues,[]);
  }
  await writeFile(dir+'/complete.json',JSON.stringify({frames,firstProgress:start,lastProgress:1,route:proof.route},null,2)+'\n');
 }

}finally{await browser.close();}
