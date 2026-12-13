import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:960,height:540},deviceScaleFactor:1});
 const e=[];page.on('pageerror',x=>e.push(x.message));page.on('console',x=>{if(x.type()==='error')e.push(x.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 await page.waitForFunction(()=>document.documentElement.dataset.ready==='true',{},{timeout:660000});
 const r=await page.evaluate(()=>window.reviewReceipt());
 assert.equal(r.guildMarketStreet.stalls.length,5);assert.equal(r.joinedProof.totalSamples,1929);assert.equal(r.joinedProof.missing,0);
 for(const key of ['market-shared-axis','town-civic-west'])for(const visible of [false,true]){
  await page.evaluate(({key,visible})=>window.guildMarketReview(visible,key),{key,visible});
  await page.screenshot({path:out+'/'+(visible?'after':'before')+'-'+key+'.png',timeout:90000});
 }
 assert.deepEqual(e,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(r));
}finally{await browser.close();}
