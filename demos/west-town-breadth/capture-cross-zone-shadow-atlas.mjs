import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:760,height:428}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+520000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'West shadows preview has not started');
  await new Promise(r=>setTimeout(r,450));
 }
 const notes=[];
 for(const [i,t] of [.045,.242,.4,.725].entries())for(const on of [false,true]){
  const {f,img}=await p.evaluate(([t,on])=>({f:window.crossZoneWestShadowsReview(t,on),img:document.querySelector('canvas').toDataURL('image/jpeg',.90).split(',')[1]}),[t,on]);
  assert.equal(f.westShadows.mapReallocations,0);assert.equal(f.westShadows.newLights,0);
  assert.deepEqual(errors,[]);assert(img.length>15000);
  await writeFile(out+'/view-'+i+(on?'-west-map':'-east-map')+'.jpg',Buffer.from(img,'base64'));
  notes.push({seat:i,t,on,eye:f.eye,proof:f.westShadows});
 }
 await writeFile(out+'/receipt.json',JSON.stringify({records:notes,viewport:[760,428],consoleErrors:errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
