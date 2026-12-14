import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:950,height:536}}),errors=[],views=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const entry of ['skyrime-market','skyrime-moraine','skyrime-ice-tongue']){
  await p.goto(url+'?entry='+entry+'&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
  await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
  const q=await p.evaluate(()=>window.frontierState());views.push({entry,player:q.player,weather:q.weather});
  assert(q.liveChunks===121&&q.marketExchange?.name==='Skyrime Exchange'&&q.weather==='mountains');
  const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
  assert(j.length>16000);await writeFile(out+'/'+entry+'-Native.jpg',Buffer.from(j,'base64'));
 }
 assert(views[0].player.y>130&&views[2].player.y<150&&errors.length===0,JSON.stringify(errors).slice(0,2200));
 await writeFile(out+'/receipt.json',JSON.stringify({views,errors},null,2)+'\n');
}finally{await b.close();}
