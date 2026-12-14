import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:930,height:524}}),errors=[],pairs=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const entry of ['skyrime-market','skyrime-serac-valley']){
  const q=[];
  for(const [name,opt] of [['Bare-Snowline','&skyrimeFirs=legacy'],['Grounded-Fir-Groves','']]){
   await p.goto(url+'?entry='+entry+'&graphics=high'+opt,{waitUntil:'domcontentloaded',timeout:125000});
   await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
   const a=await p.evaluate(()=>window.frontierState());q.push(a);assert(a.liveChunks===121);
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.958).split(',')[1]);
   assert(j.length>16000);await writeFile(out+'/'+entry+'-'+name+'.jpg',Buffer.from(j,'base64'));
  }
  assert.deepEqual(q[0].player,q[1].player);assert(q[0].skyrimeFirGrove===null&&q[1].skyrimeFirGrove?.firs>179);
  pairs.push({entry,cameraIdentical:true,grove:q[1].skyrimeFirGrove});
 }
 assert(errors.length===0,JSON.stringify(errors).slice(0,2200));
 await writeFile(out+'/receipt.json',JSON.stringify({pairs,errors},null,2)+'\n');
}finally{await b.close();}
