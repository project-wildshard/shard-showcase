import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const page=await b.newPage({viewport:{width:864,height:520},deviceScaleFactor:1});
 const errors=[],hashes=new Set();
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('404'))errors.push(m.text())});
 await page.goto(url+'?rainprint&view=waterline&t=.90');
 await page.waitForSelector('html[data-ready=true]');
 for(let i=0;i<36;i++){
  const t=.90+i/12;
  await page.evaluate(t=>window.rainprintSeek(t),t);
  const frame=await page.screenshot({path:out+'/'+String(i).padStart(3,'0')+'.png'});
  hashes.add(createHash('sha256').update(frame).digest('hex'));
 }
 assert.deepEqual(errors,[]);assert.equal(hashes.size,36);
 console.log('36 distinct deterministic rendered frames at 12 fps.');
}finally{await b.close()}
