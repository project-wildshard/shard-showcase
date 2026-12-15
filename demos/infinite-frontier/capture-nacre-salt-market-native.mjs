import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nacreLocal} from './nacre-sound-field.mjs';
import {marketDeckSeat,NACRE_MARKET_LEDGER} from './nacre-salt-market-field.mjs';
import {nativeSteering} from './frontier-native-pointer.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:920,height:520}}),errors=[],steer=nativeSteering(p,{x:452,y:254});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,region:f.region,mode:f.travelMode,m:f.nacreSaltMarket,active:f.active,cells:f.liveChunks,journal:f.expeditions};});
 const snap=async name=>{const pixels=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');assert(pixels.length>16000);await writeFile(out+'/'+name,pixels);};
 await p.goto(url+'?entry=nacre-salt-market&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const initial=await get();assert(initial.region==='Nacre Sound'&&initial.m.stalls===7&&initial.m.clothFaces===2520&&!errors.length);
 const spot=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...spot);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await snap('Nacre-Salt-Market-West-Entrance.jpg');
 let q=initial,slow=false,moved=0,last=initial.p;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{for(let max=Date.now()+470000;Date.now()<max;){
  q=await get();assert(q.mode==='walking'&&q.region==='Nacre Sound'&&q.cells===121&&!errors.length);
  moved+=Math.hypot(q.p.x-last.x,q.p.z-last.z);last=q.p;
  if(q.m.canRead)break;
  const s=nacreLocal(q.p.x,q.p.z).s;
  if(s>-1525&&!slow){slow=true;await p.keyboard.up('ShiftLeft');}
  const target=slow?NACRE_MARKET_LEDGER:marketDeckSeat(s+19,0);
  await steer.look(q.p,target);
  await new Promise(r=>setTimeout(r,155));
 }}finally{await steer.stop();await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 assert(q.m.canRead&&moved>78&&q.m.clock>initial.m.clock);
 await p.keyboard.press('e');
 await p.waitForFunction(()=>window.frontierState().expeditions.completed.includes('nacre-salt-ledger-recorded'),{}, {timeout:85000});
 await snap('Nacre-Salt-Market-Tide-Ledger-Native.jpg');
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:moved,stalls:q.m.stalls,windObserved:q.m.clock>initial.m.clock,ledgerRecorded:true,cells:q.cells,errors},null,2)+'\n');
}finally{await b.close();}
