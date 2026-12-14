import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:760,height:428},deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+550000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Civic Beacon preview is not ready');
  await new Promise(r=>setTimeout(r,450));
 }
 let proof;
 for(const id of ['street','court','crown','departure'])for(const on of [false,true]){
  const {pose,img}=await p.evaluate(([id,on])=>({pose:window.civicBeaconStoneworkReview(id,on),img:document.querySelector('canvas').toDataURL('image/jpeg',.89).split(',')[1]}),[id,on]);
  proof??={beacon:pose.beacon,armillary:pose.armillary};assert.deepEqual(proof.beacon,pose.beacon);
  assert.equal(proof.beacon.height,22);assert.equal(proof.beacon.finishBatches,4);
  assert.deepEqual(errors,[]);assert(img.length>15000);
  await writeFile(out+'/'+id+(on?'-new-metal-stone':'-native-finish')+'.jpg',Buffer.from(img,'base64'));
 }
 await writeFile(out+'/receipt.json',JSON.stringify({proof,consoleErrors:errors,viewport:[760,428]},null,2)+String.fromCharCode(10));
}finally{await b.close();}
