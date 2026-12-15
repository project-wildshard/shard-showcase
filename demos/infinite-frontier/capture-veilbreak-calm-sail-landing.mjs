import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {VEIL_GATE} from './veilbreak-field.mjs';
import {groundAtWalk} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:820,height:480}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=async()=>{
  const q=await p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,region:f.region,cells:f.liveChunks,c:f.crosswind,active:f.active,atlas:f.atlas,id:window.veilLandingAudit};});
  assert(q.region==='Veilbreak Escarpment'&&q.cells===121&&!errors.length,JSON.stringify({q,errors}));return q;
 };
 const delay=ms=>new Promise(r=>setTimeout(r,ms));
 const wait=async(check,ms)=>{let q;
  for(let t=Date.now()+ms;Date.now()<t;){q=await state();if(check(q))return q;await delay(295);}
  throw Error(JSON.stringify(q));
 };
 const dist=q=>Math.hypot(q.p.x-VEIL_GATE.x,q.p.z-VEIL_GATE.z),ground=q=>groundAtWalk(q.p.x,q.p.z);
 const pic=async name=>{
  const m=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.971).split(',')[1]),'base64');
  if(m.length>14000)await writeFile(out+'/'+name,m);
 };
 await p.goto(url+'?entry=veilbreak&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const id=await p.evaluate(()=>window.veilLandingAudit=crypto.randomUUID()),first=await state();
 assert(first.mode==='walking'&&dist(first)>1950);
 await p.evaluate(()=>document.querySelector('#open-atlas').click());
 await p.waitForFunction(()=>window.frontierState().atlas.open&&!!document.querySelector('button[data-landmark="veilbreak-gate-of-shales"]'),{}, {timeout:95000});
 const selected=await p.evaluate(()=>{
  const d=document.querySelector('button[data-landmark="veilbreak-gate-of-shales"]');if(!d)return false;d.click();return true;
 });
 assert(selected);
 const hit=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5];});
 await p.mouse.click(...hit);await wait(q=>q.active,95000);
 await p.keyboard.press('g');await p.keyboard.press('b');
 let full=0,count=0,prev=first.p;
 const air=await wait(q=>{
  assert(q.id===id&&q.mode==='survey sail'&&q.c.mode!=='blocked');
  const d=Math.hypot(q.p.x-prev.x,q.p.z-prev.z);assert(d<600);
  full+=d;count++;prev=q.p;
  return q.c.mode==='arrival';
 },265000);
 const approach=air.p.y-ground(air);
 assert(dist(air)<44&&full>1960&&approach>=55&&approach<162&&count>7,JSON.stringify({full,approach,air}));
 await pic('Veilbreak-Controlled-Sail-Approach-Native.jpg');
 let low;
 await p.keyboard.down('c');
 try{low=await wait(q=>q.mode==='survey sail'&&q.p.y-ground(q)<12,120000);}
 finally{await p.keyboard.up('c');}
 assert(low.id===id);
 await p.keyboard.press('g');
 const land=await wait(q=>q.id===id&&q.mode==='walking'&&Math.abs(q.p.y-ground(q))<.24&&Math.abs(q.p.vy)<.013,90000);
 let end;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{end=await wait(q=>q.id===id&&q.mode==='walking'&&Math.hypot(q.p.x-land.p.x,q.p.z-land.p.z)>17,85000);}
 finally{await p.keyboard.up('ShiftLeft');await p.keyboard.up('ArrowUp');}
 await pic('Veilbreak-Canyon-Touchdown-Native.jpg');
 await writeFile(out+'/receipt.json',JSON.stringify({nativeAirMetres:full,approachClearance:approach,atlasGap:dist(air),actualGroundContact:land.p.y,footWalkMetres:Math.hypot(end.p.x-land.p.x,end.p.z-land.p.z),sameSession:true,cells:end.cells,errors},null,2)+'\n');
}finally{await b.close();}
