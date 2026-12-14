import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:940,height:530}}),errors=[],checks=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const entry of ['cinder-arch-approach','skyrime-serac-valley']){
  const q=[];
  for(const [name,mode] of [['Flat-Creases','&rockCreases=legacy'],['Softened-Joins','']]){
   await p.goto(url+'?entry='+entry+'&graphics=high'+mode,{waitUntil:'domcontentloaded',timeout:125000});
   await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
   const a=await p.evaluate(()=>window.frontierState());q.push(a);
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
   assert(a.liveChunks===121&&j.length>14500);await writeFile(out+'/'+entry+'-'+name+'.jpg',Buffer.from(j,'base64'));
  }
  assert.deepEqual(q[0].player,q[1].player);checks.push({entry,matchingNativeCamera:true});
 }
 assert(errors.length===0,JSON.stringify(errors).slice(0,1700));
 await writeFile(out+'/receipt.json',JSON.stringify({checks,errors},null,2)+'\n');
}finally{await b.close();}
