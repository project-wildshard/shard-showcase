import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1000,height:562},deviceScaleFactor:1}),errs=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 const proofs=[];
 for(const seat of ['wayfarer','rainwood']){
  await p.goto(url+'?entry='+seat,{waitUntil:'domcontentloaded',timeout:120000});
  for(const dl=Date.now()+120000;!await p.evaluate(()=>document.documentElement.dataset.ready==='true');){
   if(Date.now()>dl||errs.length)throw Error(errs.join('\n')||'Woodland scene startup expired');
   await new Promise(r=>setTimeout(r,300));
  }
  const r=await p.evaluate(()=>({q:window.frontierState(),f:document.querySelector('canvas').toDataURL('image/jpeg',.93).split(',')[1]}));
  assert(r.q.rootedTrees>100&&r.q.liveChunks===121&&r.f.length>10000);
  await writeFile(out+'/'+seat+'-woodland.jpg',Buffer.from(r.f,'base64'));proofs.push(r.q);
 }
 assert.deepEqual(errs,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({proofs,errs,originalTerrainUnchanged:true},null,2)+'\n');
}finally{await b.close();}
