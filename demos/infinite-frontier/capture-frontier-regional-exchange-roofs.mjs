import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:900,height:508}}),errors=[],views=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [mode,tag,expect] of [['skyrime-market','Skyrime','laminated snow arch'],['stillreed-market','Stillreed','braided reed hip'],['cinder-market','Cinder','split rift cap'],['frontier-exchange','Russet','saddle-cut shade sail']]){
  await p.goto(url+'?entry='+mode+'&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
  await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
  const a=await p.evaluate(()=>window.frontierState());assert(a.liveChunks===121&&a.marketExchange?.name===tag+' Exchange'&&a.marketExchange.roofProfile===expect);
  const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
  assert(j.length>16000);await writeFile(out+'/'+tag+'-Exchange-Native.jpg',Buffer.from(j,'base64'));views.push({mode,profile:expect});
 }
 assert(errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({views,errors},null,2)+'\n');
}finally{await b.close();}
