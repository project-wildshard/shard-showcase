import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {morrowSpanLength,morrowSpanSeat} from './morrowpine-ropebridge-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:976,height:550}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=async()=>{const q=await p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,s:f.morrowBridge,region:f.region,cells:f.liveChunks,mist:f.morrowMist};});
  assert(q.region==='Morrowpine Basin'&&q.mode==='walking'&&q.cells===121&&q.s?.ropeFaces>15000&&!errors.length,JSON.stringify({q,errors}));return q;
 };
 await p.goto(url+'?entry=morrowpine-rainsong-bridge&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const h=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5];});
 await p.mouse.click(...h);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:95000});
 const first=await get();let q=first;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let t=Date.now()+320000;Date.now()<t;){
   q=await get();if(q.s.s>morrowSpanLength*.48)break;
   await new Promise(r=>setTimeout(r,240));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 const bed=groundAtWalk(q.p.x,q.p.z);
 assert(q.s.s>morrowSpanLength*.47&&q.p.y>WATER+3&&bed<WATER-6&&!errors.length,{q,bed});
 const w=morrowSpanSeat(q.s.s+16,40),angle=Math.atan2(w.x-q.p.x,w.z-q.p.z);
 let n=Math.round(-Math.atan2(Math.sin(angle-q.p.yaw),Math.cos(angle-q.p.yaw))/.005),pitch=54;
 do{const a=Math.max(-200,Math.min(200,n));n-=a;await p.mouse.move(469,260);await p.mouse.down();await p.mouse.move(469+a,260+pitch);await p.mouse.up();pitch=0;}while(Math.abs(n)>3);
 await p.evaluate(()=>{const s=document.querySelector('#graphics-quality');s.value='high';s.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:90000});
 await new Promise(r=>setTimeout(r,1450));
 const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]);
 const k=await get();assert(k.mist.clock>q.mist.clock&&j.length>20000&&!errors.length);
 await writeFile(out+'/Longwater-Current-from-Rainsong-Native.jpg',Buffer.from(j,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:q.s.s-first.s.s,bridgeHeight:q.p.y,riverbed:bed,advanceClock:k.mist.clock-q.mist.clock,cells:q.cells,errors},null,2)+'\n');
}finally{await b.close();}
