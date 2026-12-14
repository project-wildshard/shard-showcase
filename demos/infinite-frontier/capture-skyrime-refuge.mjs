import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {getSkyrimeRefuge,refugeLocal} from './skyrime-refuge-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:950,height:536}}),errors=[],site=getSkyrimeRefuge();
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,max=100000)=>{for(let end=Date.now()+max;Date.now()<end;){
  if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,58));
 }throw Error('Skyrime refuge input did not reach the interior.');};
 const shot=async(f)=>{const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.958).split(',')[1]);
  assert(j.length>15000);await writeFile(out+'/'+f+'.jpg',Buffer.from(j,'base64'));
 };
 await p.goto(url+'?entry=skyrime-refuge&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'),120000);
 const start=await state();assert(start.skyrimeRefuge?.roofTiles===837&&start.liveChunks===121);
 await shot('Skyrime-Morainelight-Refuge-From-Snow');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel('Graphics detail').selectOption('fast');await p.keyboard.down('w');
 let end;
 try{end=await wait(async()=>{
  const q=await state(),r=refugeLocal(site,q.player.x,q.player.z);assert(q.travelMode==='walking');
  if(r.v> -site.l+3.09){await p.keyboard.up('w');return q;}
 });}finally{await p.keyboard.up('w');}
 assert(Math.abs(end.player.y-site.floor)<.09&&Math.hypot(end.player.x-start.player.x,end.player.z-start.player.z)>12);
 await p.mouse.move(480,263);await p.mouse.down();await p.mouse.move(591,238);await p.mouse.up();
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Skyrime-Morainelight-Refuge-Inside-On-Foot');
 assert(errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({enteredRealInterior:true,nativeWalkMetres:Math.hypot(end.player.x-start.player.x,end.player.z-start.player.z),arrivedAtFloor:end.player.y,errors},null,2)+'\n');
}finally{await b.close();}
