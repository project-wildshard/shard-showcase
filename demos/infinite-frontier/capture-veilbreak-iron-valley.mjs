import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {veilLocal,veilRoad,veilSeat} from './veilbreak-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await browser.newPage({viewport:{width:1180,height:664}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,region:f.region,active:f.active,cells:f.liveChunks};});
 const read=async()=>{const q=await get();assert(q.region==='Veilbreak Escarpment'&&q.mode==='walking'&&q.cells===121&&!errors.length,JSON.stringify({q,errors}));return q;};
 const frame=async name=>{const data=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');assert(data.length>18000);await writeFile(out+'/'+name,data);};
 const look=async (q,direction,vertical=0)=>{
  const a=Math.atan2(Math.sin(direction-q.p.yaw),Math.cos(direction-q.p.yaw));
  const dx=Math.round(-a/.005);
  if(Math.abs(dx)>1||vertical!==0){await p.mouse.move(550,296);await p.mouse.down();await p.mouse.move(550+dx,296+vertical,{steps:Math.min(14,1+Math.floor(Math.abs(dx)/8))});await p.mouse.up();}
 };
 await p.goto(url+'?entry=veilbreak&graphics=balanced',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const q0=await read();
 const hit=await p.locator('#walk').evaluate(e=>{const k=e.getBoundingClientRect();return [k.x+k.width*.5,k.y+k.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:95000});
 await frame('Veilbreak-First-Look-Response-Native.jpg');
 let q=q0,walk=0,minS=Infinity,maxS=-Infinity,maxOffset=0;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let deadline=Date.now()+225000;Date.now()<deadline&&walk<385;){
   const u=await read(),local=veilLocal(u.p.x,u.p.z),w=veilSeat(local.s+30,veilRoad(local.s+30));
   walk+=Math.hypot(u.p.x-q.p.x,u.p.z-q.p.z);q=u;
   maxOffset=Math.max(maxOffset,Math.abs(local.v-veilRoad(local.s)));
   minS=Math.min(minS,local.s);maxS=Math.max(maxS,local.s);
   await look(u,Math.atan2(w.x-u.p.x,w.z-u.p.z));
   await new Promise(r=>setTimeout(r,220));
  }
 }finally{await p.keyboard.up('ShiftLeft');await p.keyboard.up('ArrowUp');}
 assert(walk>=385&&maxOffset<30&&!errors.length,JSON.stringify({walk,maxOffset,errors}));
 const B=veilSeat(-410,veilRoad(-410)+409);
 await look(await read(),Math.atan2(B.x-q.p.x,B.z-q.p.z),-12);
 await new Promise(r=>setTimeout(r,1050));
 await frame('Veilbreak-Ironstone-Walls-Native.jpg');
 await writeFile(out+'/receipt.json',JSON.stringify({walkMetres:walk,axialProgress:maxS-minS,maxRoadOffset:maxOffset,cells:q.cells,region:q.region,errors},null,2)+'\n');
}finally{await browser.close();}
