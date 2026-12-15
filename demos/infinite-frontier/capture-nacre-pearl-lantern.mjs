import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nacreLanternLocal} from './nacre-lantern-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1050,height:596}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const z=window.frontierState();return {p:z.player,mode:z.travelMode,region:z.region,cells:z.liveChunks,active:z.active,station:z.nacreLantern,litInJournal:z.expeditions.completed.includes('nacre-pearl-lantern-lit')};});
 const wait=async(check,max=145000)=>{
  let q;
  for(let end=Date.now()+max;Date.now()<end;){
   q=await get();assert(q.mode==='walking'&&q.region==='Nacre Sound'&&q.cells===121&&q.station?.stoneFaces>2000&&!errors.length,JSON.stringify({q,errors}));
   if(check(q))return q;await new Promise(r=>setTimeout(r,270));
  }throw Error(JSON.stringify(q));
 };
 const photo=async name=>{
  const d=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.976).split(',')[1]),'base64');
  if(d.length>17000)await writeFile(out+'/'+name,d);
 };
 await p.goto(url+'?entry=nacre-pearl-lantern&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const first=await wait(q=>!q.station.lit&&!q.station.canUse&&nacreLanternLocal(q.p.x,q.p.z).r>54);
 await photo('Nacre-Pearl-Lantern-from-Shore-Native.jpg');
 const hit=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5]});
 await p.mouse.click(...hit);await wait(q=>q.active);
 let near;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{near=await wait(q=>q.station.canUse);}
 finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 assert(!near.station.lit);
 await p.keyboard.press('e');const after=await wait(q=>q.station.lit&&q.litInJournal);
 const travelled=Math.hypot(near.p.x-first.p.x,near.p.z-first.p.z);assert(travelled>47);
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowDown');
 try{await wait(q=>nacreLanternLocal(q.p.x,q.p.z).r>37&&q.station.lit);}
 finally{await p.keyboard.up('ArrowDown');await p.keyboard.up('ShiftLeft');}
 await new Promise(r=>setTimeout(r,650));await photo('Nacre-Pearl-Lantern-Lit-Native.jpg');
 await writeFile(out+'/receipt.json',JSON.stringify({actualApproachMetres:travelled,playerLitLantern:true,discoveryPersisted:after.litInJournal,station:after.station,cells:after.cells,errors},null,2)+'\n');
}finally{await b.close();}
