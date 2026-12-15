import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nacreLocal,nacreSeat,nacreShore} from './nacre-sound-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:844,height:478}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=async()=>{const q=await p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,region:f.region,cells:f.liveChunks,birds:f.nacreGannets,active:f.active};});
  assert(q.cells===121&&q.region==='Nacre Sound'&&q.birds?.gannets===55&&q.birds?.gannetFlocks===6&&q.mode==='walking'&&!errors.length,JSON.stringify({q,errors}));return q;
 };
 const aim=async(q,w,pitch=0)=>{
  let n=Math.round(-Math.atan2(Math.sin(Math.atan2(w.x-q.p.x,w.z-q.p.z)-q.p.yaw),Math.cos(Math.atan2(w.x-q.p.x,w.z-q.p.z)-q.p.yaw))/.005);
  if(Math.abs(n)<3&&!pitch)return;
  do{
   const dx=Math.max(-220,Math.min(220,n));n-=dx;
   await p.mouse.move(475,270);await p.mouse.down();await p.mouse.move(475+dx,270+pitch);await p.mouse.up();pitch=0;
  }while(Math.abs(n)>2);
 };
 await p.goto(url+'?entry=nacre-seabirds&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5]});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:95000});
 const first=await get(),r0=nacreLocal(first.p.x,first.p.z),S=nacreSeat(r0.s+31,nacreShore(r0.s+31)+56);
 await aim(first,S);
 let last=first;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let time=Date.now()+130000;Date.now()<time;){
   last=await get();if(Math.hypot(last.p.x-first.p.x,last.p.z-first.p.z)>30)break;
   const q=nacreLocal(last.p.x,last.p.z);
   await aim(last,nacreSeat(q.s+20,nacreShore(q.s+20)+55));
   await new Promise(r=>setTimeout(r,180));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 assert(Math.hypot(last.p.x-first.p.x,last.p.z-first.p.z)>29);
 const q=nacreLocal(last.p.x,last.p.z);await aim(last,nacreSeat(q.s-22,nacreShore(q.s)-71),-11);
 await p.evaluate(()=>{
  const parts=[],rec=new MediaRecorder(document.querySelector('canvas').captureStream(14),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:1950000});
  rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};
  window.finishGannetClip=()=>new Promise(resolve=>{rec.onstop=()=>{const fr=new FileReader();fr.onloadend=()=>resolve(String(fr.result).split(',')[1]);fr.readAsDataURL(new Blob(parts,{type:rec.mimeType}));};rec.stop()});
  rec.start(500);
 });
 let distinct=new Set(),dive=0,maxAlarm=0;
 const earliest=Date.now()+11000;
 for(let until=Date.now()+52000;Date.now()<until&&(Date.now()<earliest||distinct.size<6);){
  const q=await get();distinct.add(q.birds.wingPhase.toFixed(4));dive=Math.max(dive,q.birds.seaDives);maxAlarm=Math.max(maxAlarm,q.birds.alarm);await new Promise(r=>setTimeout(r,300));
 }
 assert(maxAlarm>3&&distinct.size>=4&&dive>0,JSON.stringify({maxAlarm,phases:distinct.size,dive}));
 const film=Buffer.from(await p.evaluate(()=>window.finishGannetClip()),'base64');
 if(film.length>1700)await writeFile(out+'/Nacre-Gannets-Native.webm',film);
 await p.evaluate(()=>{
  const select=document.querySelector('#graphics-quality');
  select.value='high';select.dispatchEvent(new Event('change',{bubbles:true}));
 });
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:90000});
 await new Promise(r=>setTimeout(r,2000));
 const image=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.975).split(',')[1]),'base64');
 assert(image[0]===255&&image[1]===216&&image.length>7000,JSON.stringify({imageBytes:image.length,filmBytes:film.length}));
 await writeFile(out+'/Nacre-Gannets-Over-the-Sound-Native.jpg',image);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeShoreWalkMetres:Math.hypot(last.p.x-first.p.x,last.p.z-first.p.z),flocks:last.birds.gannetFlocks,birds:last.birds.gannets,distinctWingPoses:distinct.size,peakDiving:dive,flushedNearShore:maxAlarm,errors},null,2)+'\n');
}finally{await b.close();}
