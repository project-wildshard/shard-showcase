import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:914,height:516}}),errors=[],checks=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [entry,tag] of [['stillreed-causeway-west','Causeway-Entrance'],['stillreed-shoals','Silt-Bar']]){
  const q=[];
  for(const [name,opt] of [['Neutral','&stillreedLight=legacy'],['After-Rain','']]){
   await p.goto(url+'?entry='+entry+'&graphics=high'+opt,{waitUntil:'domcontentloaded',timeout:125000});
   await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
   const s=await p.evaluate(()=>window.frontierState());q.push(s);
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.96).split(',')[1]);
   assert(s.liveChunks===121&&j.length>17000);await writeFile(out+'/'+tag+'-'+name+'.jpg',Buffer.from(j,'base64'));
  }
  assert.deepEqual(q[0].player,q[1].player);assert(q[0].weather!=='fenbreak'&&q[1].weather==='fenbreak');
  checks.push({entry,daylightBefore:q[0].weather,daylightAfter:q[1].weather});
 }
 assert(errors.length===0,JSON.stringify(errors).slice(0,2500));
 await writeFile(out+'/receipt.json',JSON.stringify({checks,errors},null,2)+'\n');
}finally{await b.close();}
