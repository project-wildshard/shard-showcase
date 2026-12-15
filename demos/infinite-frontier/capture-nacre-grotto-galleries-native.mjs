import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {grottoSeat,grottoAxis} from './nacre-grotto-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1060,height:596}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=async()=>{
  const q=await p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,region:f.region,cells:f.liveChunks,g:f.nacreGrotto,id:window.nacreGrottoAudit};});
  assert(q.mode==='walking'&&q.region==='Nacre Sound'&&q.cells===121&&q.g?.grottoRockFaces>40000&&q.g.sideChambers===3&&!errors.length,JSON.stringify({q,errors}));return q;
 };
 const shot=async name=>{
  const img=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.975).split(',')[1]),'base64');
  if(img.length>19000)await writeFile(out+'/'+name,img);
 };
 await p.goto(url+'?entry=nacre-pearl-grotto&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const id=await p.evaluate(()=>window.nacreGrottoAudit=crypto.randomUUID()),q0=await get();
 assert(q0.g.u<-56);
 const hit=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5]});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:95000});
 await shot('Nacre-Grotto-Galleries-Approach-Native.jpg');
 let q=q0,last=q0.p,walk=0,inGrotto=false,min=q0.g.u,max=q0.g.u,received=Date.now();
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let t=Date.now()+200000;Date.now()<t;){
   q=await get();assert(q.id===id&&Math.abs(q.g.v-grottoAxis(q.g.u))<3.4,JSON.stringify(q));
   walk+=Math.hypot(q.p.x-last.x,q.p.z-last.z);last=q.p;
   if(q.g.u>max+.068){max=q.g.u;received=Date.now();}assert(Date.now()-received<43000,JSON.stringify({walk,max,q}));
   if(q.g.u>53)break;
   if(!inGrotto&&q.g.u>-.3){await shot('Nacre-Grotto-Galleries-Interior-Native.jpg');inGrotto=true;}
   const u=q.g.u+9,w=grottoSeat(u,grottoAxis(u)),heading=Math.atan2(w.x-q.p.x,w.z-q.p.z),diff=Math.atan2(Math.sin(heading-q.p.yaw),Math.cos(heading-q.p.yaw));
   const dx=Math.max(-77,Math.min(77,Math.round(-diff/.005)));
   if(Math.abs(dx)>2){await p.mouse.move(526,293);await p.mouse.down();await p.mouse.move(526+dx,293);await p.mouse.up();}
   await new Promise(r=>setTimeout(r,115));
  }
 }finally{await p.keyboard.up('ShiftLeft');await p.keyboard.up('ArrowUp');}
 assert(walk>111&&inGrotto&&max>52&&q.id===id&&!errors.length,JSON.stringify({q,min,max,walk}));
 await writeFile(out+'/receipt.json',JSON.stringify({nativeMetres:walk,passedCaveInOneWalk:inGrotto&&max>52,chunks:q.cells,caveMesh:q.g,errors},null,2)+'\n');
}finally{await b.close();}
