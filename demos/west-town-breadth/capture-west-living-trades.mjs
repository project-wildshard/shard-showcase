import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';
const [url,out]=process.argv.slice(2);
const target=new URL(url);
assert.equal(target.searchParams.get('preset'),'civic-west-living-trades');
target.searchParams.set('freeze-trades','');
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:760,height:428},deviceScaleFactor:1});
 const issues=[];
 page.on('pageerror',e=>issues.push(e.message));
 page.on('console',m=>{if(m.type()==='error')issues.push(m.text());});
 await page.goto(target.href,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+480000;
 while(!await page.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>end)throw Error(issues.join('\n')||'West trades did not initialize');
  await new Promise(r=>setTimeout(r,400));
 }
 const receipt={};
 for(const key of ['cargo','scale','cloth'])for(const [name,t,active] of [['base',0,false],['rest',0,true],['work',.35,true]]){
  const {jpeg,frame}=await page.evaluate(([key,t,active])=>{
   const frame=window.westLivingTradeReview(key,t,active);
   return {frame,jpeg:document.querySelector('canvas').toDataURL('image/jpeg',.90).split(',')[1]};
  },[key,t,active]);
  assert(frame.route.sluiceReach&&frame.route.notTeleported&&frame.route.stalledSteps===0);
  assert.equal(frame.route.nativeFloorSamples,2051);
  assert.equal(frame.route.traveledMeters,141.31);
  assert.equal(frame.proof.addedCollision,0);
  assert.equal(frame.proof.movingStations,3);
  assert(frame.station.minStreetCenterDistance>=4.7);
  assert(jpeg.length>22000);
  receipt[key]??=frame;
  assert.deepEqual(receipt[key].route,frame.route);
  await writeFile(out+'/'+key+'-'+name+'.jpg',Buffer.from(jpeg,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(receipt,null,2)+'\n');
}finally{await browser.close();}
