import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nacreSeat,nacreLocal,nacreWalk,nacreShore} from './nacre-sound-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1040,height:588}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=async()=>{
  const q=await p.evaluate(()=>{const z=window.frontierState();return {shell:z.nacreShingle,p:z.player,mode:z.travelMode,region:z.region,cells:z.liveChunks,active:z.active,weather:z.weather};});
  assert(q.region==='Nacre Sound'&&q.weather==='nacre'&&q.cells===121&&q.shell?.flake>150&&q.shell.grass>110&&!errors.length,JSON.stringify({q,errors}));
  return q;
 };
 const aim=async(q,w,tilt=0)=>{
  const y=Math.atan2(w.x-q.p.x,w.z-q.p.z);
  let left=Math.round(-Math.atan2(Math.sin(y-q.p.yaw),Math.cos(y-q.p.yaw))/.005);
  if(Math.abs(left)<3&&!tilt)return;
  do{
   const dx=Math.max(-210,Math.min(210,left));left-=dx;
   await p.mouse.move(547,310);await p.mouse.down();await p.mouse.move(547+dx,310+tilt);await p.mouse.up();tilt=0;
  }while(Math.abs(left)>3);
 };
 const photo=async name=>{
  const img=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
  assert(img.length>18000);await writeFile(out+'/'+name,img);
 };
 await p.goto(url+'?entry=nacre-sound&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5]});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:95000});
 const S=await state();await photo('Nacre-Shingle-Islets-Native.jpg');
 let q=S,progress=0,walk=0,old=S.p;const begin=nacreLocal(S.p.x,S.p.z).s;
 await aim(S,nacreSeat(begin+28,nacreWalk(begin+28)));
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let deadline=Date.now()+225000;Date.now()<deadline&&progress<69;){
   q=await state();assert(q.mode==='walking');
   const local=nacreLocal(q.p.x,q.p.z);
   progress=local.s-begin;walk+=Math.hypot(q.p.x-old.x,q.p.z-old.z);old=q.p;
   assert(Math.abs(local.v-nacreWalk(local.s))<15.4,JSON.stringify({q,local}));
   await aim(q,nacreSeat(local.s+33,nacreWalk(local.s+33)));
   await new Promise(r=>setTimeout(r,175));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 const qLoc=nacreLocal(q.p.x,q.p.z),sea=nacreSeat(qLoc.s,nacreShore(qLoc.s)-165),floor=groundAtWalk(sea.x,sea.z);
 assert(progress>=68&&walk>=68&&floor<WATER-6&&!errors.length,JSON.stringify({progress,walk,floor,q,errors}));
 await aim(q,nacreSeat(qLoc.s+80,-862),11);
 await new Promise(r=>setTimeout(r,650));await photo('Nacre-Shingle-and-Saltgrass-Native.jpg');
 await writeFile(out+'/receipt.json',JSON.stringify({nativeCoastalWalkMetres:walk,axialProgress:progress,nearshoreFloor:floor,waterElevation:WATER,cells:q.cells,shoreCover:q.shell,errors},null,2)+'\n');
}finally{await b.close();}
