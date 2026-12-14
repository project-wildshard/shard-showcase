import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:900,height:506}}),errors=[],checks=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [entry,tag] of [['stillreed-causeway-east','East-Reed-Bank'],['stillreed-shoals','Floodplain-Shoals']]){
  const q=[];
  for(const [name,mode] of [['Bare','&stillreedReeds=legacy'],['Rooted-Reeds','']]){
   await p.goto(url+'?entry='+entry+'&graphics=high'+mode,{waitUntil:'domcontentloaded',timeout:125000});
   await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
   const a=await p.evaluate(()=>window.frontierState());q.push(a);
   const data=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.954).split(',')[1]);
   assert(data.length>15000&&a.liveChunks===121);
   await writeFile(out+'/'+tag+'-'+name+'.jpg',Buffer.from(data,'base64'));
  }
  assert.deepEqual(q[0].player,q[1].player);
  assert(q[0].stillreedVegetation===null&&q[1].stillreedVegetation?.seedHeadClumps>140);
  checks.push({entry,nativePose:q[1].player,counts:q[1].stillreedVegetation});
 }
 assert(errors.length===0,JSON.stringify(errors).slice(0,2600));
 await writeFile(out+'/receipt.json',JSON.stringify({checks,errors},null,2)+'\n');
}finally{await b.close();}
