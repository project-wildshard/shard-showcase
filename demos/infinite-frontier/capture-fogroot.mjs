import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1140,height:642}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const wait=async(f,ms=125000)=>{
  for(const dl=Date.now()+ms;Date.now()<dl;){
   if(errors.length)throw Error(errors.join('\n'));
   if(await f())return;
   await new Promise(r=>setTimeout(r,190));
  }throw Error('Fogroot native state did not arrive');
 };
 const state=()=>p.evaluate(()=>window.frontierState());
 const shot=async name=>{
  const r=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.95).split(',')[1]);assert(r.length>18000);
  await writeFile(out+'/'+name+'.jpg',Buffer.from(r,'base64'));
 };
 const enter=async k=>{
  await p.goto(url+'?entry='+k,{waitUntil:'domcontentloaded',timeout:120000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 };
 await enter('fogroot-trail');
 const start=await state();
 assert(start.fogrootTrees>245&&start.fogrootFerns>110&&start.liveChunks===121);
 await shot('Wildshard-Fogroot-Trail');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('w');
 let end=start,walk=0;const samples=[];
 try{
  await wait(async()=>{
   end=await state();walk=Math.hypot(end.player.x-start.player.x,end.player.z-start.player.z);
   if(walk>samples.length*11+5){await shot('walk-'+String(samples.length).padStart(3,'0'));samples.push(walk);}
   return walk>65;
  },160000);
 }finally{await p.keyboard.up('w');}
 assert(walk>65&&end.liveChunks===121&&end.fogrootTrees>245);
 await enter('fogroot-high');await shot('Wildshard-Fogroot-High');
 await enter('fogroot-shoulder');await shot('Wildshard-Fogroot-Shoulder');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,end,walk,samples,errors,realInputs:['w']},null,2)+'\n');
}finally{await b.close();}
