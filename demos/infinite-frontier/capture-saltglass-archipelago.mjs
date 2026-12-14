import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {saltglassSeat} from './saltglass-archipelago-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:990,height:558}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=108000)=>{for(let e=Date.now()+t;Date.now()<e;){
  if(errors.length)throw Error(errors.join('\n'));const v=await f();if(v)return v;await new Promise(r=>setTimeout(r,75));
 }throw Error('Native aerial survey did not reach the check.');};
 const shot=async(name)=>{
 for(let retry=0;retry<24;retry++){
  const media=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.954).split(',')[1]);
  if(media.length>15000){await writeFile(out+'/'+name+'.jpg',Buffer.from(media,'base64'));return;}
  await new Promise(r=>setTimeout(r,215));
 }
 throw Error('Canvas did not present a valid frame: '+name);
 };
 async function aim(t,dip){
  const s=(await get()).player,a=Math.atan2(t.x-s.x,t.z-s.z),d=Math.atan2(Math.sin(s.yaw-a),Math.cos(s.yaw-a));
  const n=Math.max(1,Math.ceil(Math.abs(d)/1.1));
  for(let i=0;i<n;i++){
   await p.mouse.move(494,278);await p.mouse.down();
   await p.mouse.move(494+d/n/.005,278+(s.pitch-dip)/n/.004,{steps:2});await p.mouse.up();
  }
 }
 await p.goto(url+'?entry=saltglass-islands&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'),120000);
 const start=await wait(async()=>{const q=await get();if(q.saltglassDepthShading>.99)return q;},125000);await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await aim(saltglassSeat(670,-620),-.10);await p.keyboard.press('g');
 for(const k of ['Space','w'])await p.keyboard.down(k);
 let peak,released=false;
 try{peak=await wait(async()=>{
  const q=await get();assert(q.travelMode==='survey sail'&&q.liveChunks===121);
  if(q.player.y>219&&!released){await p.keyboard.up('Space');released=true;}
  if(q.player.y>217&&Math.hypot(q.player.x-start.player.x,q.player.z-start.player.z)>488){await p.keyboard.up('w');return q;}
 });}finally{for(const k of ['Space','w'])await p.keyboard.up(k);}
 await aim(saltglassSeat(443,80),-.67);await p.getByLabel('Graphics detail').selectOption('high');
 await shot('Saltglass-Native-Sail-Reveal');
 await p.keyboard.down('Space');let second;
 try{second=await wait(async()=>{const q=await get();if(q.player.y>315)return q;});}finally{await p.keyboard.up('Space');}
 await aim(saltglassSeat(365,250),-.85);await shot('Saltglass-Islands-Across-Tidal-Channels');
 assert(errors.length===0&&second.travelMode==='survey sail');
 await writeFile(out+'/receipt.json',JSON.stringify({start:start.player,lowerSail:peak.player,upperSail:second.player,horizontalMetres:Math.hypot(peak.player.x-start.player.x,peak.player.z-start.player.z),
   kept121LiveChunks:true,depthWorkerReady:start.saltglassDepthShading>.99,actualInputs:['g','Space+w','pointer drag'],errors},null,2)+'\n');
}finally{await b.close();}
