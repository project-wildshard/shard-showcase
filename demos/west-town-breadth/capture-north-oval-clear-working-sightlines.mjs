import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:900,height:506},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const max=Date.now()+600000;
 while(!(await page.evaluate(()=>document.documentElement.dataset.ready==='true'))){
  if(errors.length||Date.now()>max)throw Error('North Oval clear foreground startup: '+errors.join('\n'));await new Promise(r=>setTimeout(r,450));
 }
 const r=await page.evaluate(()=>{const q=window.reviewReceipt();return {clear:q.northOvalClearGround,infield:q.northOvalInfield,track:q.northCourseGround,joined:q.joinedProof.totalSamples,missing:q.joinedProof.missing};});
 assert(r.joined===1929&&!r.missing);
 assert(r.clear.positionsWhereOldBackdropObscuredInfield>255&&r.clear.maximumLegacyInfieldRise>8&&r.track.ovalLength===479);
 for(const key of ['start-gate-beyond-the-fields','over-the-whole-oval','first-turn-and-marshals','from-inside-the-circuit'])for(const enabled of [false,true]){
  await page.evaluate(([k,on])=>window.northOvalClearGroundReview(k,on),[key,enabled]);
  await page.screenshot({path:out+'/'+(enabled?'after':'before')+'-'+key+'.jpg',type:'jpeg',quality:90,timeout:90000});
 }
 assert.deepEqual(errors,[]);await writeFile(out+'/receipt.json',JSON.stringify(r,null,2)+'\n');
}finally{await browser.close();}
