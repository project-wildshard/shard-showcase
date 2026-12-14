import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {stillreedLocal} from './stillreed-floodplain.mjs';
import {signalPoint,stillreedSignal} from './stillreed-signal-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:950,height:534}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=91000)=>{for(let e=Date.now()+t;Date.now()<e;){
  if(errors.length)throw Error(errors.join('\n'));const a=await f();if(a)return a;await new Promise(r=>setTimeout(r,62));
 }throw Error('Native Stillreed tower movement stopped.');};
 const shot=async(name)=>{const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.95).split(',')[1]);
  assert(j.length>17000);await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));
 };
 await p.goto(url+'?entry=stillreed-signal-tower&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'),120000);
 const a=await state();assert(a.stillreedSignalTower.foundations===8&&a.liveChunks===121);
 await shot('Stillreed-Floodwatch-Tower-From-Approach');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel('Graphics detail').selectOption('fast');
 await p.keyboard.down('w');let end,steps=0;
 try{end=await wait(async()=>{
  const q=await state(),u=stillreedLocal(q.player.x,q.player.z).u;steps++;
  assert(q.travelMode==='walking');
  if(u>226.0){await p.keyboard.up('w');return q;}
 });}finally{await p.keyboard.up('w');}
 assert(end.player.y>19.3&&end.player.y-a.player.y>8.7&&steps>8);
 assert(end.stillreedRelay.canUse&&!end.stillreedRelay.lit);
 await p.keyboard.press('e');
 await wait(async()=>{const q=await state();return q.stillreedRelay.lit&&q.stillreedRelay.travellingLight>.99;});
 const look=signalPoint(2),p0=end.player,theta=Math.atan2(look.x-p0.x,look.z-p0.z),turn=Math.atan2(Math.sin(p0.yaw-theta),Math.cos(p0.yaw-theta));
 for(let n=0;n<4;n++){
  await p.mouse.move(474,262);await p.mouse.down();await p.mouse.move(474+turn/.005/4,262+25);await p.mouse.up();
 }
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Stillreed-Lit-Causeway-From-Floodwatch');
 const turned=await state();assert(turned.expeditions.completed.includes('stillreed-relay-lit'));
 await p.reload({waitUntil:'domcontentloaded',timeout:125000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'),120000);
 const again=await state();assert(again.stillreedRelay.lit&&again.stillreedRelay.travellingLight===1&&errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({walkedToTower:true,actualE:true,wholeRelayLit:true,persistedAfterReload:true,errors},null,2)+'\n');
}finally{await b.close();}
