import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
assert.equal(new URL(url).searchParams.get('preset'),'civic-shade-and-water');
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await browser.newPage({viewport:{width:760,height:428},deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+520000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Civic shade and water did not initialize');
  await new Promise(r=>setTimeout(r,350));
 }
 let proof;
 for(const [i,t] of [.14,.18,.21,.65,.76,1].entries())for(const on of [false,true]){
  const {jpeg,receipt}=await p.evaluate(([t,on])=>{
   const {before,after,masonry,route}=window.civicShadeAndWaterReview(t,on);
   return {receipt:{before,after,masonry,route},jpeg:document.querySelector('canvas').toDataURL('image/jpeg',.9).split(',')[1]};
  },[t,on]);
  proof??=receipt;assert.deepEqual(proof,receipt);
  assert.deepEqual(receipt.after.centres,receipt.before.centres);
  assert.equal(receipt.after.modeledLeaves,7104);assert.equal(receipt.before.modeledLeaves,1512);
  assert.equal(receipt.masonry.scopes.length,2);
  assert.equal(receipt.after.addedColliders+receipt.masonry.colliders+receipt.masonry.extraDraws,0);
  assert.equal(receipt.route.nativeFloorSamples,1273);assert.equal(receipt.route.nativePlayerSteps,1274);
  assert(receipt.route.notTeleported&&receipt.route.sluiceReach&&!receipt.route.stalledSteps);
  assert(jpeg.length>20000);
  await writeFile(out+'/seat-'+i+(on?'-dressed':'-base')+'.jpg',Buffer.from(jpeg,'base64'));
 }
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close();}
