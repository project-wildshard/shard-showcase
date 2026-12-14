import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {stillreedBirdPosition} from './stillreed-waterfowl.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:960,height:540}}),errors=[],states=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 await p.goto(url+'?entry=stillreed-bird-blind&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 for(let i=0;i<3;i++){
  const a=await state(),target=stillreedBirdPosition(a.stillreedBirds.t,i*2);
  assert(a.stillreedBirds.birds===14&&a.liveChunks===121);
  const g=Math.atan2(target.x-a.player.x,target.z-a.player.z),diff=Math.atan2(Math.sin(a.player.yaw-g),Math.cos(a.player.yaw-g));
  const pitch=Math.atan2(target.y-a.player.y,Math.hypot(target.x-a.player.x,target.z-a.player.z));
  const n=Math.max(1,Math.ceil(Math.abs(diff)/1.11));
  for(let k=0;k<n;k++){
   await p.mouse.move(478,260);await p.mouse.down();
   await p.mouse.move(478+diff/.005/n,260+(a.player.pitch-pitch)/.004/n);await p.mouse.up();
  }
  const data=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.957).split(',')[1]);
  assert(data.length>14000);await writeFile(out+'/Stillreed-Flock-View-'+(i+1)+'.jpg',Buffer.from(data,'base64'));states.push(a.stillreedBirds);
  await new Promise(r=>setTimeout(r,1800));
 }
 const first=states[0],last=states.at(-1);
 assert(last.t>first.t+.9&&Math.hypot(last.position.x-first.position.x,last.position.z-first.position.z)>6&&errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({states,nativeMouseInput:true,errors},null,2)+'\n');
}finally{await b.close();}
