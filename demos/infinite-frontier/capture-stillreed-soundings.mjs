import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:894,height:504}}),errors=[],checks=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [entry,pose] of [['stillreed-shoals','Shoals'],['stillreed-causeway-west','West-Bank']]){
  const Q=[];
  for(const [name,opt] of [['Plain-Water','&stillreedWater=legacy'],['Water-With-Depth','']]){
   await p.goto(url+'?entry='+entry+'&graphics=high'+opt,{waitUntil:'domcontentloaded',timeout:125000});
   await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
   const a=await p.evaluate(()=>window.frontierState());Q.push(a);
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.956).split(',')[1]);
   assert(a.liveChunks===121&&j.length>14000);await writeFile(out+'/'+pose+'-'+name+'.jpg',Buffer.from(j,'base64'));
  }
  assert.deepEqual(Q[0].player,Q[1].player);assert(Q[0].stillreedDepthShading===0&&Q[1].stillreedDepthShading>.84);
  checks.push({entry,cameraIdentical:true,soundingStrength:Q[1].stillreedDepthShading});
 }
 assert(errors.length===0,JSON.stringify(errors).slice(0,2600));
 await writeFile(out+'/receipt.json',JSON.stringify({checks,errors},null,2)+'\n');
}finally{await b.close();}
