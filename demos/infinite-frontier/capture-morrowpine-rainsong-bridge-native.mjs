import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {morrowSpanSeat,morrowSpanLength} from './morrowpine-ropebridge-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1110,height:624}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=async()=>{
  const q=await p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,region:f.region,cells:f.liveChunks,bridge:f.morrowBridge,wood:f.morrowPines,active:f.active};});
  assert(q.mode==='walking'&&q.region==='Morrowpine Basin'&&q.cells===121&&q.bridge?.planks>500&&q.wood?.adults>100&&!errors.length,JSON.stringify({q,errors}));return q;
 };
 const photo=async name=>{
  const image=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.971).split(',')[1]),'base64');
  if(image.length>16000)await writeFile(out+'/'+name,image);
 };
 const record=()=>p.evaluate(()=>{
  const parts=[],rec=new MediaRecorder(document.querySelector('canvas').captureStream(14),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:1950000});
  rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};
  window.endMorrowBridgeVideo=()=>new Promise(resolve=>{rec.onstop=()=>{const fr=new FileReader();fr.onloadend=()=>resolve(String(fr.result).split(',')[1]);fr.readAsDataURL(new Blob(parts,{type:rec.mimeType}));};rec.stop()});
  rec.start(500);
 });
 await p.goto(url+'?entry=morrowpine-rainsong-bridge&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const first=await state();assert(first.bridge.s<-10);
 const hit=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5]});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:95000});
 await photo('Morrowpine-Rainsong-Bridge-Native.jpg');
 let last=first,mid,filming=false;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let t=Date.now()+350000;Date.now()<t&&last.bridge.s<morrowSpanLength+8;){
   last=await state();const d=last.bridge.s;
   if(!mid&&d>morrowSpanLength*.43&&d<morrowSpanLength*.65){
    const floor=groundAtWalk(last.p.x,last.p.z);assert(floor<WATER-7&&last.p.y>WATER+2.5,JSON.stringify({last,floor}));
    mid={deck:last.p.y,river:WATER,bed:floor};await photo('Morrowpine-Rainsong-over-Longwater-Native.jpg');
   }
   if(!filming&&d>morrowSpanLength*.63){await record();filming=true;}
   assert(Math.abs(last.bridge.v)<2.6);
   await new Promise(r=>setTimeout(r,245));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 assert(last.bridge.s>morrowSpanLength+7&&filming&&mid&&!errors.length,JSON.stringify({last,mid,filming}));
 const film=Buffer.from(await p.evaluate(()=>window.endMorrowBridgeVideo()),'base64');
 if(film.length>3300)await writeFile(out+'/Morrowpine-Rainsong-Crossing-Native.webm',film);
 const end=morrowSpanSeat(morrowSpanLength+8),ground=groundAtWalk(end.x,end.z);
 await writeFile(out+'/receipt.json',JSON.stringify({spanMetres:morrowSpanLength,nativeWalk:Math.hypot(last.p.x-first.p.x,last.p.z-first.p.z),mid,groundFarBank:ground,arrivedOnFoot:true,cells:last.cells,errors},null,2)+'\n');
}finally{await b.close();}
