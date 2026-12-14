import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {groundAtWalk} from './world.mjs';
import {skyLandSeat,skyLandingFor,skyMark} from './skyshard-reach-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:820,height:462}}),errors=[],flight=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(fn,ms=125000)=>{
  for(const until=Date.now()+ms;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const q=await fn();if(q)return q;
   await new Promise(r=>setTimeout(r,169));
  }throw Error('Skyshard landing checkpoint not reached.');
 };
 const shot=async name=>{
  const x=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);assert(x.length>8300);
  await writeFile(out+'/'+name+'.jpg',Buffer.from(x,'base64'));
 };
 const open=async seat=>{
  await p.goto(url+'?entry='+seat+'&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 };
 await open('skyshard-approach');
 const start=await state();assert(start.skyshard?.islands===8&&!start.skyshard.onSkyDeck);
 await shot('Skyshard-Reach-from-the-Ground');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel('Graphics detail').selectOption('fast');
 await p.keyboard.press('g');assert.equal((await state()).travelMode,'survey sail');
 await p.keyboard.down('Space');
 try{await wait(async()=>(await state()).player.y>387,125000);}
 finally{await p.keyboard.up('Space');}
 const launched=await state();
 // Lower the real canvas look direction after climbing.
 await p.mouse.move(400,160);await p.mouse.down();await p.mouse.move(400,295,{steps:4});await p.mouse.up();
 await shot('Skyshard-Survey-Sail');
 for(const k of ['Shift','w'])await p.keyboard.down(k);
 let end,slow=false;
 try{await wait(async()=>{
  end=await state();const left=skyLandSeat.x-14-end.player.x,advanced=end.player.x-start.player.x;
  if(left<88&&!slow){slow=true;await p.keyboard.up('Shift');}
  if(advanced>flight.length*62+10){await shot('flight-'+String(flight.length).padStart(2,'0'));flight.push({advanced,player:end.player});}
  return left<12.0;
 },110000);}finally{for(const k of ['w','Shift'])await p.keyboard.up(k);}
 assert(Math.abs(end.player.z-skyLandSeat.z)<6.0&&end.player.x-start.player.x>350);
 await p.keyboard.down('c');
 let above;
 try{above=await wait(async()=>{
  const q=await state(),y=skyLandingFor(q.player.x,q.player.z,groundAtWalk(q.player.x,q.player.z),q.player.y);
  return q.player.y-y<2.55&&y>340?q:null;
 },70000);}finally{await p.keyboard.up('c');}
 await p.keyboard.press('g');
 const landed=await wait(async()=>{const q=await state();return q.travelMode==='walking'&&q.skyshard.onSkyDeck?q:null;},65000);
 assert(landed.player.y>340);await shot('Skyshard-Landed');
 let near,fast=false;
 await p.keyboard.down('w');
 try{near=await wait(async()=>{
  const q=await state();return q.skyshard.nearMark?q:null;
 },110000);}finally{await p.keyboard.up('w');}
 await p.keyboard.press('e');const reached=await state();
 assert(reached.skyshard.recorded&&reached.expeditions.completed.includes('skyshard-recorded')&&reached.liveChunks===121);
 const walk=Math.hypot(near.player.x-landed.player.x,near.player.z-landed.player.z);
 assert(walk>20,JSON.stringify({walk,landed:landed.player,near:near.player}));
 await p.getByLabel('Graphics detail').selectOption('high');
 await shot('Skyshard-Recorded');
 await open('skyshard-vista');await shot('Skyshard-Arch-and-Islands');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,launched,above,landed,near,reached,walk,flight,errors,
   flightMetres:above.player.x-start.player.x,altitudeAboveTerrain:landed.player.y-groundAtWalk(landed.player.x,landed.player.z),
   keys:['g','Space','Shift+w','c','g','w','e'],portrait:'separate inspection at the end'},null,2)+'\n');
}finally{await b.close();}
