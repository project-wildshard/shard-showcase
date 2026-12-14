import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {windGarden} from './coralglass-lift-route.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:850,height:478}}),errors=[],frames=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const wait=async(fn,ms=135000)=>{
  for(const until=Date.now()+ms;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const q=await fn();if(q)return q;
   await new Promise(r=>setTimeout(r,160));
  }throw Error('Coralglass lift stage did not arrive.');
 };
 const state=()=>p.evaluate(()=>window.frontierState());
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.95).split(',')[1]);
  assert(f.length>18000);await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 const open=async entry=>{
  await p.goto(url+'?entry='+entry,{waitUntil:'domcontentloaded',timeout:120000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 };
 await open('coralglass-lift');
 const start=await state();assert(start.region==='Coralglass Dunes'&&start.windGarden.carriageHeight===17.8);
 await shot('Coralglass-Wind-Garden-Approach');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('e');assert(!(await state()).windGarden.target);
 for(const k of ['Shift','w'])await p.keyboard.down(k);
 let feet,lastLog=0,slowed=false;
 try{feet=await wait(async()=>{
  const q=await state(),dist=Math.hypot(q.player.x-windGarden.x,q.player.z-windGarden.z);
  if(dist<15&&!slowed){await p.keyboard.up('Shift');slowed=true;}
  if(Date.now()-lastLog>5500){console.log('Approach to Wind Garden',Math.round(dist),q.windGarden.canTurn);lastLog=Date.now();}
  return q.windGarden.canTurn?q:null;
 },140000);}
 finally{for(const k of ['w','Shift'])await p.keyboard.up(k);}
 await p.keyboard.press('e');
 const top=await wait(async()=>{
  const q=await state();assert(q.windGarden.target);
  if(q.windGarden.h>=frames.length*2.81){await shot('lift-'+String(frames.length).padStart(2,'0'));frames.push({h:q.windGarden.h,p:q.player});}
  return q.windGarden.h>17.79&&Math.abs(q.windGarden.velocity)<.04?q:null;
 },150000);
 assert(top.player.y-feet.player.y>17.6&&Math.hypot(top.player.x-feet.player.x,top.player.z-feet.player.z)<.2);
 await p.keyboard.down('d');
 let deck;
 try{deck=await wait(async()=>{const q=await state();return q.windGarden.onSkyDeck?q:null;},55000);}
 finally{await p.keyboard.up('d');}
 assert(deck.player.y>=top.player.y-.12&&deck.liveChunks===121);
 await shot('Coralglass-Wind-Garden-On-the-Balcony');
 await open('coralglass-wind-vista');await shot('Coralglass-Wind-Garden');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,feet,top,deck,frames,liftRise:top.player.y-feet.player.y,errors,keys:['e','Shift+w','e','d']},null,2)+'\n');
}finally{await b.close();}
