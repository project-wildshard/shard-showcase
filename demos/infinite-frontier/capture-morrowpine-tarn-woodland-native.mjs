import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {MORROW_RIDGE_REST,ridgeRestLocal} from './morrowpine-ridge-rest-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:850,height:500}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,m:f.travelMode,r:f.region,d:f.ridgeRest,cells:f.liveChunks,crowned:f.morrowPines.tarnCrowns};});
 const photo=async name=>{
  const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
  assert(jpg.length>14000);await writeFile(out+'/'+name,jpg);
 };
 await p.goto(url+'?entry=morrowpine-crown-rest&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{},{timeout:270000});
 const point=await p.locator('#walk').evaluate(e=>{const q=e.getBoundingClientRect();return[q.x+q.width*.5,q.y+q.height*.5];});
 await p.mouse.click(...point);await p.waitForFunction(()=>window.frontierState().active,{},{timeout:85000});
 const first=await get();
 assert(first.r==='Morrowpine Basin'&&first.cells===121&&first.d?.shingles>300&&!first.d.onDeck&&!errors.length);
 await photo('Morrowpine-Crown-Rest-Approach-Native.jpg');
 await p.keyboard.down('ArrowUp');
 let q=first;
 try{
  for(let deadline=Date.now()+170000;Date.now()<deadline;){
   q=await get();assert(q.r===first.r&&q.cells===121&&q.m==='walking'&&!errors.length);
   if(q.d?.onDeck)break;
   await new Promise(r=>setTimeout(r,180));
  }
 }finally{await p.keyboard.up('ArrowUp');}
 assert(q.d?.onDeck&&Math.abs(q.p.y-MORROW_RIDGE_REST.deck)<.37,JSON.stringify(q));
 const travel=Math.hypot(q.p.x-first.p.x,q.p.z-first.p.z);
 assert(travel>12&&ridgeRestLocal(q.p.x,q.p.z).v>-.2);
 await p.evaluate(()=>{const s=document.querySelector('#graphics-quality');s.value='high';s.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{},{timeout:95000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const final=await get();assert(final.crowned>=60,JSON.stringify(final));
 await photo('Greyglass-Far-Shore-Woodland-Native.jpg');
 assert(!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({keyboardWalkMetres:travel,deckReached:true,deckHeight:q.p.y,shingles:q.d.shingles,visibleCrownMeshes:final.crowned,cells:q.cells,errors},null,2)+'\n');
}finally{await b.close();}
