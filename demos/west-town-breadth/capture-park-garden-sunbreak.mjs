import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
assert.equal(new URL(url).searchParams.get('preset'),'park-orchard-sunbreak');
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:760,height:428},deviceScaleFactor:1}),issues=[];
 page.on('pageerror',e=>issues.push(e.message));page.on('console',m=>{if(m.type()==='error')issues.push(m.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const deadline=Date.now()+540000;
 while(!await page.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>deadline)throw Error(issues.join('\n')||'Park light study did not load');
  await new Promise(r=>setTimeout(r,350));
 }
 let proof;
 for(const [i,t] of [.08,.18,.36,.51,.72,.94].entries())for(const on of [false,true]){
  const shot=await page.evaluate(([t,on])=>{
   const r=window.parkGardenSunbreakReview(t,on);
   return {route:r.route,look:r.look,meadow:r.meadow,pose:{eye:r.eye,aim:r.aim,fov:r.fov},
    jpg:document.querySelector('canvas').toDataURL('image/jpeg',.90).split(',')[1]};
  },[t,on]);
  proof??={route:shot.route,look:shot.look,meadow:shot.meadow};
  assert.deepEqual(shot.route,proof.route);assert.deepEqual(shot.look,proof.look);assert.deepEqual(shot.meadow,proof.meadow);
  assert(proof.route.reviewedNativeFloorSamples===717&&proof.route.checkedGeometryRays===4284);
  assert.equal(proof.route.meters,51.44);
  assert(proof.look.originalDirectionalLightReused&&proof.look.skiesAndNativeWorldGeometryUnchanged);
  assert(proof.look.additionalDraws===0&&proof.look.additionalColliders===0);
  assert(proof.meadow.originalGroundAndPathGeometryUnchanged&&!proof.meadow.extraDraws&&!proof.meadow.extraCollision);
  assert(shot.jpg.length>20000);
  await writeFile(out+'/seat-'+i+(on?'-dressed':'-base')+'.jpg',Buffer.from(shot.jpg,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close();}
