import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {stillreedSeat} from './stillreed-floodplain.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:916,height:516}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=145000)=>{for(let end=Date.now()+t;Date.now()<end;){
  if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,65));
 }throw Error('Native Stillreed aerial budget transition timed out.');};
 await p.goto(url+'?entry=stillreed-waterline&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'),120000);
 const a=await get();assert(a.stillreedVegetation.quality==='full'&&a.stillreedVegetation.drawnClumps===764);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();await p.keyboard.press('g');await p.keyboard.down('Space');
 let q;
 try{q=await wait(async()=>{const s=await get();if(s.airTravelBudget&&s.player.y>208)return s;});}
 finally{await p.keyboard.up('Space');}
 assert(q.stillreedVegetation.quality==='aerial'&&q.stillreedVegetation.drawnClumps<330&&q.liveChunks===121);
 const goal=stillreedSeat(-4,644),turn=Math.atan2(goal.x-q.player.x,goal.z-q.player.z),g=Math.atan2(Math.sin(q.player.yaw-turn),Math.cos(q.player.yaw-turn));
 for(let i=0;i<3;i++){
  await p.mouse.move(458,260);await p.mouse.down();
  await p.mouse.move(458+g/.005/3,260+(q.player.pitch+.76)/.004/3);
  await p.mouse.up();
 }
 const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.958).split(',')[1]);
 assert(j.length>15000);await writeFile(out+'/Stillreed-Canopy-From-Native-Survey-Sail.jpg',Buffer.from(j,'base64'));
 await p.keyboard.down('c');let z;
 try{z=await wait(async()=>{const s=await get();if(!s.airTravelBudget&&s.player.y<a.player.y+20)return s;});}
 finally{await p.keyboard.up('c');}
 await p.keyboard.press('g');
 assert(z.stillreedVegetation.quality==='full'&&z.stillreedVegetation.drawnClumps===764&&errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({foot:a.stillreedVegetation,aerial:q.stillreedVegetation,returned:z.stillreedVegetation,nativeCameraFlightHeight:q.player.y,
  kept121LiveChunks:true,actualInputs:['g','Space','mouse drag','c'],errors},null,2)+'\n');
}finally{await b.close();}
