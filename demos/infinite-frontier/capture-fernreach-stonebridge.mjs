import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {fernLocal,fernValleyCentre} from './fernreach-fall-line.mjs';
import {fernBridgeEntry,fernBridgeDeck} from './fernreach-stonebridge.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1004,height:564}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const photo=async name=>{
  for(let i=0;i<24;i++){
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.954).split(',')[1]);
   if(j.length>=14500){await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));return;}
   await new Promise(r=>setTimeout(r,215));
  }throw Error('Fernreach native frame did not present');
 };
 await p.goto(url+'?entry=fernreach-lower-bridge&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const a=await get(),seat=fernBridgeEntry();assert(Math.hypot(seat.x-a.player.x,seat.z-a.player.z)<.1);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();await p.keyboard.down('ArrowUp');
 let last,checks=0;
 try{for(let e=Date.now()+145000;Date.now()<e;){
  const q=await get(),s=q.player,w=fernLocal(s.x,s.z);
  assert(q.travelMode==='walking'&&q.liveChunks===121&&errors.length===0);
  const u=w.u-fernValleyCentre(-420);
  assert(Math.abs(w.v+420)<.58);
  if(Math.abs(u)<31){assert(Math.abs(s.y-fernBridgeDeck(u))<.85);}
  checks++;
  if(u>35.9){last=q;break;}
  await new Promise(r=>setTimeout(r,71));
 }}finally{await p.keyboard.up('ArrowUp');}
 const distance=Math.hypot(last.player.x-a.player.x,last.player.z-a.player.z);assert(distance>77);
 await p.mouse.move(500,280);await p.mouse.down();await p.mouse.move(452,240);await p.mouse.up();
 await photo('Fernreach-Native-Stonebridge-Actual-Walk');
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:distance,nativeChecks:checks,bridge:last.fernreachStonebridge,liveChunks:121,errors},null,2)+'\n');
}finally{await b.close();}
