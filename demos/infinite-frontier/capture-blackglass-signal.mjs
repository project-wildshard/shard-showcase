import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1100,height:619}}),err=[];
 p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error')err.push(m.text());});
 const load=async name=>{
  await p.goto(url+'?entry='+name,{waitUntil:'domcontentloaded',timeout:120000});
  for(const t=Date.now()+120000;!await p.evaluate(()=>document.documentElement.dataset.ready==='true');){
   if(err.length||Date.now()>t)throw Error(err.join('\n')||'Scene did not initialize.');
   await new Promise(r=>setTimeout(r,220));
  }
  assert.deepEqual(err,[]);
 };
 const state=()=>p.evaluate(()=>window.frontierState());
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.93).split(',')[1]);assert(f.length>12000);
  await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 await load('blackglass-signal');
 const start=await state();assert(!start.signalBurning&&start.signalDistance>20);
 await shot('Signal-Approach');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('e');assert(!(await state()).signalBurning,'Do not permit distant activation.');
 await p.keyboard.down('w');
 let next=start;
 try{
  for(const t=Date.now()+150000;Date.now()<t;){
   next=await state();if(next.signalDistance<2.6)break;
   if(err.length)throw Error(err.join('\n'));
   await new Promise(r=>setTimeout(r,175));
  }
 }finally{await p.keyboard.up('w');}
 assert(next.signalDistance<2.9);
 await p.keyboard.press('e');
 const lit=await state();assert(lit.signalBurning&&lit.liveChunks===121);
 await load('blackglass-signal-vista');
 assert((await state()).signalBurning);
 await shot('Blackglass-Coast-Signal-Lit');
 await new Promise(r=>setTimeout(r,1950));
 await shot('Blackglass-Coast-Signal-Turned');
 const m=Math.hypot(next.player.x-start.player.x,next.player.z-start.player.z);assert(m>=24);
 assert.deepEqual(err,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,next,lit,m,keys:['e','w','e'],reloadKeptSignal:true,err},null,2)+'\n');
}finally{await b.close();}
