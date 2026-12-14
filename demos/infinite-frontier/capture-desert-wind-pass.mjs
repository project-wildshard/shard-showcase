import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const page=await browser.newPage({viewport:{width:788,height:444}}),errors=[],results=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
 const state=()=>page.evaluate(()=>window.frontierState());
 for(const entry of ['coralglass','coralglass-wind-vista','brasswater-bank','brasswater-ridge','highfold']){
  const matches=[];
  for(const mode of ['legacy','wind']){
   await page.goto(url+'?entry='+entry+'&graphics=high&sand='+mode,{waitUntil:'domcontentloaded',timeout:125000});
   await page.waitForFunction(()=>document.documentElement.dataset.ready==='true',{},{timeout:125000});
   assert.deepEqual(errors,[]);
   const s=await state();assert.equal(s.liveChunks,121);matches.push(s.player);
   const f=await page.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
   assert(f.length>18000);await writeFile(out+'/'+entry+'-'+mode+'.jpg',Buffer.from(f,'base64'));
  }
  assert.deepEqual(matches[0],matches[1]);results.push({entry,player:matches[0],identicalCamera:true,streamedChunks:121});
 }
 await writeFile(out+'/receipt.json',JSON.stringify({passed:results,errors},null,2)+'\n');
}finally{await browser.close();}
