import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {MORROW_FALLBANK_LENGTH,fallbankAt,fallbankLocal} from './morrowpine-fallbank-field.mjs';
import {morrowCascadePoint} from './morrowpine-cascade-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:820,height:462}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const snap=async name=>{
  const j=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.974).split(',')[1]),'base64');
  assert(j.length>14000);await writeFile(out+'/'+name,j);
 };
 const get=async()=>{const a=await p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,region:f.region,cells:f.liveChunks,shelf:f.fallbank,active:f.active};});
  assert(a.region==='Morrowpine Basin'&&a.mode==='walking'&&a.cells===121&&a.shelf?.cairns>=8&&!errors.length,JSON.stringify({a,errors}));
  return {...a,track:fallbankLocal(a.p.x,a.p.z)};
 };
 const look=async (q,w,pitch=0)=>{
  const angle=Math.atan2(w.x-q.p.x,w.z-q.p.z);let n=Math.round(-Math.atan2(Math.sin(angle-q.p.yaw),Math.cos(angle-q.p.yaw))/.005);
  if(Math.abs(n)<4&&!pitch)return;
  do{const v=Math.max(-238,Math.min(238,n));n-=v;await p.mouse.move(514,285);await p.mouse.down();await p.mouse.move(514+v,285+pitch);await p.mouse.up();pitch=0;}while(Math.abs(n)>3);
 };
 await p.goto(url+'?entry=morrowpine-fallbank&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:95000});
 const first=await get();let q=first,dist=0,prev=first.p,maxOffset=0,lastMark=0;
 assert(first.track?.along<8);
 await snap('Fallbank-Bridgehead-Native.jpg');
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let t=Date.now()+840000;Date.now()<t;){
   q=await get();assert(q.track&&q.track.offset<11,JSON.stringify(q));
   maxOffset=Math.max(maxOffset,q.track.offset);dist+=Math.hypot(q.p.x-prev.x,q.p.z-prev.z);prev=q.p;
   if(q.track.along>lastMark+75){lastMark=q.track.along;console.log(JSON.stringify({track:lastMark,dist,offset:q.track.offset}));}
   if(q.track.along>MORROW_FALLBANK_LENGTH-7)break;
   await look(q,fallbankAt(q.track.along+17));
   await new Promise(r=>setTimeout(r,169));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 assert(q.track.along>MORROW_FALLBANK_LENGTH-7&&dist>MORROW_FALLBANK_LENGTH*.94&&q.p.y-first.p.y>23&&!errors.length,JSON.stringify({q,dist,first}));
 await look(q,morrowCascadePoint(646),-29);
 await p.evaluate(()=>{const s=document.querySelector('#graphics-quality');s.value='high';s.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:90000});
 await new Promise(r=>setTimeout(r,1700));await snap('Fallbank-Feather-Falls-From-the-Shelf-Native.jpg');
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:dist,along:q.track.along,length:MORROW_FALLBANK_LENGTH,ascentMetres:q.p.y-first.p.y,maxOffset,cairns:q.shelf.cairns,cells:q.cells,sameSession:true,errors},null,2)+'\n');
}finally{await b.close();}
