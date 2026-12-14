import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';
const [url,out]=process.argv.slice(2);
assert.equal(new URL(url).searchParams.get('preset'),'cross-town-warehouses');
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
  if(issues.length||Date.now()>end)throw Error(issues.join('\n')||'Warehouse fronts did not initialize');
  await new Promise(r=>setTimeout(r,400));
 }
 let receipt;
 for(const [i,t] of [.228,.267,.312,.355,.397,.447].entries())for(const enabled of [false,true]){
  const {jpeg,frame}=await page.evaluate(([t,on])=>{
   const frame=window.crossTownWarehouseReview(t,on);
   return {frame,jpeg:document.querySelector('canvas').toDataURL('image/jpeg',.90).split(',')[1]};
  },[t,enabled]);
  const p=frame.fronts;
  if(issues.length)throw Error(issues[0]);
  receipt??=p;assert.deepEqual(receipt,p);
  assert.equal(p.unchangedRoute.length,142);
  assert.equal(p.unchangedRoute.samples,693);
  assert.equal(frame.greenStreet.allOriginalTownFloorSamples,1929);
  assert(p.facades.length===1&&p.facades.every(x=>x.exactSightlineContacts>=8));
  assert(p.minStreetCenterDistance>=4.75&&p.windowReliefs===10);
  assert(p.originalHostGeometry&&!p.addedCollision&&frame.eye[0]===-95);
  assert(jpeg.length>20000);
  await writeFile(out+'/seat-'+i+(enabled?'-fronts':'-base')+'.jpg',Buffer.from(jpeg,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(receipt,null,2)+'\n');
}finally{await browser.close();}
