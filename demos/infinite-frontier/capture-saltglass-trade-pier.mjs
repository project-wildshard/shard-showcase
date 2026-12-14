import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {saltglassLocal} from './saltglass-archipelago-field.mjs';
import {SGP,saltglassPierDeck} from './saltglass-trade-pier.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:948,height:536}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=120000)=>{for(let e=Date.now()+t;Date.now()<e;){
  if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,63));
 }throw Error('Saltglass trade pier walk stalled.');};
 const shot=async(name)=>{
 for(let retry=0;retry<24;retry++){
  const media=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.954).split(',')[1]);
  if(media.length>15500){await writeFile(out+'/'+name+'.jpg',Buffer.from(media,'base64'));return;}
  await new Promise(r=>setTimeout(r,215));
 }
 throw Error('Canvas did not present a valid frame: '+name);
 };
 await p.goto(url+'?entry=saltglass-trade-pier&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const a=await wait(async()=>{const q=await get();if(q.saltglassDepthShading>.99)return q;},125000);assert(a.saltglassPier.length===114&&a.liveChunks===121);
 await shot('Saltglass-Pier-Walk-Through-Entry');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('w');
 let end;
 try{end=await wait(async()=>{
  const q=await get(),r=saltglassLocal(q.player.x,q.player.z);
  assert(Math.abs(r.v-SGP.v)<.40&&q.travelMode==='walking');
  if(r.u>SGP.start+3)assert(Math.abs(q.player.y-saltglassPierDeck(r.u))<1.08);
  if(r.u>SGP.end-3.3){await p.keyboard.up('w');return q;}
 });}finally{await p.keyboard.up('w');}
 const distance=Math.hypot(end.player.x-a.player.x,end.player.z-a.player.z);
 assert(distance>110&&errors.length===0);
 await p.mouse.move(473,268);await p.mouse.down();await p.mouse.move(720,266);await p.mouse.up();
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Saltglass-Actual-Ridge-To-Pier-End');
 await writeFile(out+'/receipt.json',JSON.stringify({distanceMetres:distance,actualKeys:['w','mouse drag'],pier:end.saltglassPier,errors},null,2)+'\n');
}finally{await b.close();}
