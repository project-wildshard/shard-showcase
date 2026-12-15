import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nacreLocal} from './nacre-sound-field.mjs';
import {marketDeckSeat} from './nacre-salt-market-field.mjs';
import {nativeSteering} from './frontier-native-pointer.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:920,height:520}}),errors=[],steer=nativeSteering(p,{x:452,y:254});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,region:f.region,mode:f.travelMode,market:f.nacreSaltMarket,people:f.nacreRoadTravellers,talk:f.nacreTalk,active:f.active,cells:f.liveChunks};});
 await p.goto(url+'?entry=nacre-salt-market&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const initial=await get();assert(initial.region==='Nacre Sound'&&initial.market.stalls===7&&initial.people.actors===6&&initial.people.rigBones===17&&initial.people.roleKits===6&&!errors.length);
 const spot=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...spot);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 let q=initial,walk=0,near=Infinity;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{for(let end=Date.now()+410000;Date.now()<end;){
  q=await get();assert(q.mode==='walking'&&q.region==='Nacre Sound'&&q.cells===121&&q.people.walking>=2&&!errors.length,JSON.stringify({q,errors}));
  walk=Math.hypot(q.p.x-initial.p.x,q.p.z-initial.p.z);near=Math.min(near,q.people.closest);
  if(walk>51)break;
  const s=nacreLocal(q.p.x,q.p.z).s;await steer.look(q.p,marketDeckSeat(s+17,0));
  await new Promise(r=>setTimeout(r,165));
 }}finally{await steer.stop();await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 assert(walk>49&&near<16&&q.people.clock>initial.people.clock);
 const trackStart=q.p,arrived=()=>get();
 await p.keyboard.down('ArrowUp');
 try{
  for(let until=Date.now()+200000;Date.now()<until;){
   q=await arrived();assert(q.mode==='walking'&&q.people.visible>1&&!errors.length);
   if(q.people.near)break;
   const still=q.people.actorsWorld.filter(a=>a.stationary).sort((a,b)=>Math.hypot(a.x-q.p.x,a.z-q.p.z)-Math.hypot(b.x-q.p.x,b.z-q.p.z));
   assert(still.length>0);
   await steer.look(q.p,still[0]);await new Promise(r=>setTimeout(r,195));
  }
 }finally{await steer.stop();await p.keyboard.up('ArrowUp');}
 assert(q.people.near,JSON.stringify(q));
 const nearest=q.people.actorsWorld.slice().sort((a,b)=>Math.hypot(a.x-q.p.x,a.z-q.p.z)-Math.hypot(b.x-q.p.x,b.z-q.p.z))[0];
 await steer.look(q.p,nearest,12);await steer.stop();
 await p.keyboard.press('e');
 await p.waitForFunction(()=>!!window.frontierState().nacreTalk?.line,{},{timeout:90000});
 q=await get();const dialogue=q.talk;
 assert(dialogue?.line.length>40&&!errors.length);
 const approach=Math.hypot(q.p.x-trackStart.x,q.p.z-trackStart.z);
 const known=q.people.actorsWorld.slice().sort((a,b)=>Math.hypot(a.x-q.p.x,a.z-q.p.z)-Math.hypot(b.x-q.p.x,b.z-q.p.z));
 assert(known.length>1);
 await steer.look(q.p,known[0]);await steer.stop();
 await p.evaluate(()=>{const s=document.querySelector('#graphics-quality');s.value='high';s.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:100000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 assert(await p.locator('#market-speech').isVisible());
 const jpeg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 assert(jpeg.length>17000&&!errors.length);await writeFile(out+'/Nacre-Salt-Road-Travellers-Native.jpg',jpeg);
 const spoken=await p.locator('#market-speech').textContent();
 assert(spoken?.includes(dialogue.line)&&!errors.length);
 const receipt={playerWalkMetres:walk,closestTraveller:near,visibleActors:q.people.visible,walkingActors:q.people.walking,roleKits:6,nearKit:known[0].name,said:dialogue,spoken,approachMetres:approach,cells:q.cells,errors};
 await writeFile(out+'/receipt.json',JSON.stringify(receipt,null,2)+'\n');
 console.log(JSON.stringify(receipt));
}finally{await b.close();}
