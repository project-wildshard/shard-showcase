import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {observatory as o} from './ivory-rim-observatory.mjs';
import {groundAtWalk} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:948,height:536}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const photo=async(name)=>{
 for(let retry=0;retry<24;retry++){
  const media=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.954).split(',')[1]);
  if(media.length>14000){await writeFile(out+'/'+name+'.jpg',Buffer.from(media,'base64'));return;}
  await new Promise(r=>setTimeout(r,215));
 }
 throw Error('Canvas did not present a valid frame: '+name);
 };
 await p.goto(url+'?entry=ivory-sun-rooms&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const a=await get();assert(a.ivoryObservatory.skywardArches===13);
 await photo('Ivory-Sun-Rooms-Approach');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 let end,checks=0;
 await p.keyboard.down('w');
 try{
  for(let cutoff=Date.now()+90000;Date.now()<cutoff;){
   const q=await get(),s=q.player;
   assert(q.travelMode==='walking'&&q.liveChunks===121&&Math.abs(s.z-o.z+10.3)<.4);
   assert(Math.abs(groundAtWalk(s.x,s.z)-s.y)<1.9&&errors.length===0);checks++;
   if(s.x>o.x+9){end=s;break;}
   await new Promise(r=>setTimeout(r,62));
  }
 }finally{await p.keyboard.up('w');}
 assert(end&&end.x-a.player.x>41.9);
 for(let i=0;i<3;i++){
  await p.mouse.move(474,265);await p.mouse.down();await p.mouse.move(474+173,265-(i===0?12:0));await p.mouse.up();
 }
 await p.getByLabel('Graphics detail').selectOption('high');await photo('Ivory-Sun-Rooms-Actual-Rim-Walk');
 await writeFile(out+'/receipt.json',JSON.stringify({realKeyboardWalkMetres:end.x-a.player.x,nativeChecks:checks,architecture:a.ivoryObservatory,errors},null,2)+'\n');
}finally{await b.close();}
