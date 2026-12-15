import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {morrowSpanLength} from './morrowpine-ropebridge-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:768,height:432}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=async()=>{
  const q=await p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,region:f.region,cells:f.liveChunks,bridge:f.morrowBridge,wood:f.morrowPines,active:f.active};});
  assert(q.mode==='walking'&&q.region==='Morrowpine Basin'&&q.cells===121&&q.bridge?.planks>500&&q.bridge?.ropeFaces>9000&&q.wood?.adults>100&&!errors.length,JSON.stringify({q,errors}));return q;
 };
 const photo=async name=>{
  const image=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.971).split(',')[1]),'base64');
  if(image.length>16000)await writeFile(out+'/'+name,image);
 };
 await p.goto(url+'?entry=morrowpine-rainsong-bridge&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const first=await state();assert(first.bridge.s<-10);
 const hit=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5]});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:95000});
 await photo('Rainsong-Woven-Cables-Approach.jpg');
 let last=first;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let deadline=Date.now()+340000;Date.now()<deadline&&last.bridge.s<47;){
   last=await state();assert(Math.abs(last.bridge.v)<1.4);
   await new Promise(r=>setTimeout(r,240));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 const floor=groundAtWalk(last.p.x,last.p.z);
 assert(last.bridge.s>=45&&last.p.y>WATER+4&&floor<WATER+4.5&&last.bridge.ropeFaces===22120&&!errors.length,JSON.stringify({last,floor,errors}));
 await photo('Rainsong-Woven-Cables-Crossing.jpg');
 await writeFile(out+'/receipt.json',JSON.stringify({spanMetres:morrowSpanLength,nativeWalk:Math.hypot(last.p.x-first.p.x,last.p.z-first.p.z),verifiedDeckStation:last.bridge.s,cableFaces:last.bridge.ropeFaces,deckElevation:last.p.y,groundElevation:floor,cells:last.cells,errors},null,2)+'\n');
}finally{await b.close();}
