import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:952,height:536}}),errors=[],views=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [entry,name] of [['stillreed-market','Stillreed-Exchange'],['stillreed-floodplain','Stillreed-Floodplain-From-Bank'],['stillreed-shoals','Stillreed-Floodplain-At-The-Shoals']]){
  await p.goto(url+'?entry='+entry+'&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
  await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
  const a=await p.evaluate(()=>window.frontierState());assert(a.liveChunks===121&&a.marketExchange?.name==='Stillreed Exchange');views.push({entry,y:a.player.y});
  const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.957).split(',')[1]);
  assert(j.length>14500);await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));
 }
 assert(views[0].y>30&&views[2].y<17&&errors.length===0,JSON.stringify({views,errors}));
 await writeFile(out+'/receipt.json',JSON.stringify({views,errors},null,2)+'\n');
}finally{await b.close();}
