import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:760,height:428},deviceScaleFactor:1});
 const err=[];p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error')err.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+570000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(err.length||Date.now()>end)throw Error(err.join('\n')||'West street materials did not start');
  await new Promise(r=>setTimeout(r,500));
 }
 let r;
 for(const id of ['gate','yards','guild','boundary'])for(const on of [false,true]){
  const {pose,img}=await p.evaluate(([id,on])=>({pose:window.wildshardWestRoadFinishReview(id,on),img:document.querySelector('canvas').toDataURL('image/jpeg',.89).split(',')[1]}),[id,on]);
  r??=pose.carriageway;assert.deepEqual(r,pose.carriageway);
  assert(r.supportSamples>=780&&r.materialOnly&&r.collisionChanged===false);
  assert(img.length>15000);assert.deepEqual(err,[]);
  await writeFile(out+'/'+id+(on?'-worn-flagstone':'-base')+'.jpg',Buffer.from(img,'base64'));
 }
 await writeFile(out+'/receipt.json',JSON.stringify({carriageway:r,viewport:[760,428],consoleErrors:err},null,2)+String.fromCharCode(10));
}finally{await b.close();}
