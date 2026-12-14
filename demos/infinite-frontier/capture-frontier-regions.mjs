import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [root,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:920,height:518},deviceScaleFactor:1}),errors=[],states=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [entry,region] of [['rainwood','Rainwood watershed'],['ochre','Ochre waste'],['whitecrown','Whitecrown uplands']]){
  await p.goto(root+'?entry='+entry,{waitUntil:'domcontentloaded',timeout:120000});
  for(const until=Date.now()+120000;!await p.evaluate(()=>document.documentElement.dataset.ready==='true');){
   if(errors.length||Date.now()>until)throw Error(errors.join('\n')||'Region load timed out '+entry);
   await new Promise(r=>setTimeout(r,300));
  }
  const r=await p.evaluate(()=>({s:window.frontierState(),jpg:document.querySelector('canvas').toDataURL('image/jpeg',.92).split(',')[1]}));
  assert(r.s.region===region&&r.s.liveChunks===121&&r.jpg.length>10000);
  await writeFile(out+'/'+entry+'.jpg',Buffer.from(r.jpg,'base64'));states.push(r.s);
 }
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({states,separateStartingLocations:true,errors},null,2)+'\n');
}finally{await b.close();}
