import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:952,height:536}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=115000)=>{for(let end=Date.now()+t;Date.now()<end;){
  if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,70));
 }throw Error('Timed out on the native market traversal.');};
 const shot=async(name)=>{const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.957).split(',')[1]);
  assert(j.length>14000);await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));
 };
 const url0=url+'?entry=frontier-exchange&graphics=high';
 await p.goto(url0,{waitUntil:'domcontentloaded',timeout:125000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const q=await state();assert(q.marketExchange?.name==='Russet Exchange'&&q.marketExchange.relative.v< -26&&q.liveChunks===121&&!q.marketExchange.recorded);
 await shot('Russet-Exchange-From-The-Road');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel('Graphics detail').selectOption('fast');
 await p.keyboard.down('w');let a;
 try{a=await wait(async()=>{const s=await state();if(s.marketExchange.recorded&&s.marketExchange.relative.v>19.2)return s;});}
 finally{await p.keyboard.up('w');}
 assert(a.travelMode==='walking'&&a.marketNotebook===1&&Math.abs(a.marketExchange.relative.u)<.25);
 assert(Math.hypot(a.player.x-q.player.x,a.player.z-q.player.z)>46);
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Russet-Exchange-Walked-To-The-Cistern');
 await p.keyboard.press('m');
 await wait(()=>p.locator('button[data-landmark="market:11:7"]').count());
 await p.goto(url+'?entry=frontier-exchange-court&graphics=high',{waitUntil:'domcontentloaded',timeout:120000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const c=await state();assert(c.marketExchange.recorded&&c.marketNotebook===1&&c.liveChunks===121);
 await shot('Russet-Exchange-Canopies-and-Ceramics');
 assert(errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({site:q.marketExchange.site,receipt:q.marketExchange,walkMetres:Math.hypot(a.player.x-q.player.x,a.player.z-q.player.z),
  recordedOnFoot:true,atlasPin:true,persistedOnReload:true,courtPhotoIsSeparateInspection:true,actualKeys:['w','m'],errors},null,2)+'\n');
}finally{await b.close();}
