import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:952,height:536}}),errors=[],proof=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const code of ['cinder-fault-bank','cinder-fault-low']){
  const q=[];
  for(const [name,opt] of [['Terrain-Only','&cinderPrisms=legacy'],['With-Basalt-Columns','']]){
   await p.goto(url+'?entry='+code+'&graphics=high'+opt,{waitUntil:'domcontentloaded',timeout:125000});
   await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
   const a=await p.evaluate(()=>window.frontierState());q.push(a);assert(a.liveChunks===121);
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.954).split(',')[1]);
   assert(j.length>14000);await writeFile(out+'/'+code+'-'+name+'.jpg',Buffer.from(j,'base64'));
  }
  assert.deepEqual(q[0].player,q[1].player);assert(q[0].cinderPrisms===null&&q[1].cinderPrisms?.columns>57);
  proof.push({code,matchedNativePose:true,...q[1].cinderPrisms});
 }
 assert(errors.length===0,JSON.stringify(errors).slice(0,2300));
 await writeFile(out+'/receipt.json',JSON.stringify({proof,errors},null,2)+'\n');
}finally{await b.close();}
