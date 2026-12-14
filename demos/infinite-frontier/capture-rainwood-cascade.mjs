import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:920,height:518},deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 for(const until=Date.now()+120000;!await p.evaluate(()=>document.documentElement.dataset.ready==='true');){
  if(errors.length||Date.now()>until)throw Error(errors.join('\n')||'Rainwood cascade load expired');
  await new Promise(r=>setTimeout(r,300));
 }
 const s=await p.evaluate(()=>window.frontierState());
 assert(s.region==='Rainwood watershed'&&s.cascade.channels===2&&s.cascade.particleCount===350);
 const seen=new Set();
 for(let i=0;i<12;i++){
  const jpg=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.93).split(',')[1]);
  seen.add(jpg);assert(jpg.length>10000);
  await writeFile(out+'/'+String(i).padStart(3,'0')+'.jpg',Buffer.from(jpg,'base64'));
 }
 assert(seen.size>=3&&errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({state:s,module:'native real-time animation',observedDistinctFrames:seen.size,errors},null,2)+'\n');
}finally{await b.close();}
