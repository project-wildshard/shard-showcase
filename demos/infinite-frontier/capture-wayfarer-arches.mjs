import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1080,height:608},deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 for(const wait=Date.now()+120000;!await p.evaluate(()=>document.documentElement.dataset.ready==='true');){
  if(errors.length||Date.now()>wait)throw Error(errors.join('\n')||'Wayfarer did not load');
  await new Promise(r=>setTimeout(r,350));
 }
 const r=await p.evaluate(()=>({state:window.frontierState(),jpg:document.querySelector('canvas').toDataURL('image/jpeg',.94).split(',')[1]}));
 assert(r.state.entry==='Wayfarer overlook'&&r.state.landmark.vaults===5&&r.state.liveChunks===121);
 assert.deepEqual(errors,[]);
 await writeFile(out+'/Wildshard-Frontier-Wayfarer-Arches.jpg',Buffer.from(r.jpg,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({state:r.state,errors,nativeScene:true},null,2)+'\n');
}finally{await b.close();}
