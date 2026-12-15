import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {groundAtWalk} from './world.mjs';
import {OPAL_REED_PIER} from './opal-reed-pier-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1090,height:614}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>{const q=window.frontierState();return {p:q.player,mode:q.travelMode,region:q.region,active:q.active,deck:q.opalPier,cells:q.liveChunks}});
 const wait=async(condition,ms=140000)=>{let q;for(let t=Date.now()+ms;t>Date.now();){q=await state();assert(!errors.length,JSON.stringify(errors));if(condition(q))return q;await new Promise(r=>setTimeout(r,180));}throw Error(JSON.stringify(q));};
 const still=async()=>Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 await p.goto(url+'?entry=opal-reed-pier&graphics=fast',{waitUntil:'commit',timeout:110000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:275000});
 const first=await state(),view=await still();assert(first.region==='Opal Terraces'&&first.deck?.opalGearBaskets===4&&first.deck?.opalGearCoils===3&&first.deck?.opalGearLanterns===2&&first.cells===121);

 const target=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5]});
 await p.mouse.click(...target);await wait(s=>s.active);
 let end;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{end=await wait(s=>s.mode==='walking'&&s.deck?.s>70.6&&s.deck.s<83.0&&groundAtWalk(s.p.x,s.p.z)<OPAL_REED_PIER.waterY-.32);}
 finally{await p.keyboard.up('ShiftLeft');await p.keyboard.up('ArrowUp');}
 const ground=groundAtWalk(end.p.x,end.p.z);assert(end.p.y>OPAL_REED_PIER.waterY+1.66&&Math.abs(end.deck.v)<2.2&&!errors.length);
 const covered=await still();if(covered.length>13000)await writeFile(out+'/Opal-Reed-Pier-Under-the-Awnings-Native.jpg',covered);
 await p.mouse.move(539,290);await p.mouse.down();await p.mouse.move(642,301,{steps:8});await p.mouse.up();
 await new Promise(r=>setTimeout(r,650));
 const landing=await still();assert(landing.length>13000);
 await writeFile(out+'/Opal-Reed-Pier-Cargo-and-Canvas-Native.jpg',landing);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:Math.hypot(end.p.x-first.p.x,end.p.z-first.p.z),waterLevel:OPAL_REED_PIER.waterY,deckY:end.p.y,bedY:ground,walkway:end.deck,cells:end.cells,errors},null,2)+'\n');
}finally{await b.close();}
