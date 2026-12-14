import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:824,height:466}}),errors=[],states=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [k,entry] of [['Ground','skyshard-approach'],['Shelf','skyshard-vista']]){
  await p.goto(url+'?entry='+entry+'&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
  await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{},{timeout:123000});
  const q=await p.evaluate(()=>window.frontierState());assert(q.skyshard.islands===8&&q.liveChunks===121);
  if(k==='Shelf')assert(q.skyshard.onSkyDeck&&q.horizon.visible);else assert(!q.skyshard.onSkyDeck);
  assert.deepEqual(errors,[]);states.push({k,altitude:q.player.y,horizon:q.horizon,position:q.player});
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.954).split(',')[1]);
  assert(f.length>21000);await writeFile(out+'/Skyshard-Erosion-'+k+'.jpg',Buffer.from(f,'base64'));
 }
 await writeFile(out+'/receipt.json',JSON.stringify({states,errors,inspectionOnly:true},null,2)+'\n');
}finally{await b.close();}
