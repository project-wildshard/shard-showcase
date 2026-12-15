import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:800,height:450}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {player:f.player,stream:f.streaming,region:f.region,mode:f.graphics.mode,cells:f.liveChunks};});
 await p.goto(url+'?entry=morrowpine&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const fast=await get();assert(fast.mode==='fast'&&fast.stream.fastDetail&&fast.stream.detailedCells===1&&fast.cells===121&&!errors.length);
 const at=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5];});
 await p.mouse.click(...at);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 let q=fast;
 await p.keyboard.down('ArrowUp');
 try{for(let until=Date.now()+220000;Date.now()<until;){
  q=await get();assert(q.cells===121&&q.stream.detailedCells===1&&!errors.length);
  if(Math.hypot(q.player.x-fast.player.x,q.player.z-fast.player.z)>9)break;
  await new Promise(r=>setTimeout(r,180));
 }}finally{await p.keyboard.up('ArrowUp');}
 const distance=Math.hypot(q.player.x-fast.player.x,q.player.z-fast.player.z);assert(distance>9);
 const toggle=s=>p.evaluate(v=>{const s0=document.querySelector('#graphics-quality');s0.value=v;s0.dispatchEvent(new Event('change',{bubbles:true}));},s);
 await toggle('high');await p.waitForFunction(()=>{const f=window.frontierState();return f.graphics.mode==='high'&&f.streaming.detailedCells===9&&!f.streaming.fastDetail&&f.liveChunks===121;},{},{timeout:245000});
 const high=await get();
 await toggle('fast');await p.waitForFunction(()=>{const f=window.frontierState();return f.graphics.mode==='fast'&&f.streaming.fastDetail&&f.streaming.detailedCells===1&&f.liveChunks===121;},{},{timeout:230000});
 const low=await get();assert(Math.hypot(low.player.x-high.player.x,low.player.z-high.player.z)<.05&&!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({fastDetailCells:1,highDetailCells:9,terrainCells:121,nativeWalkMetres:distance,restoredWithoutMoving:true,errors},null,2)+'\n');
}finally{await b.close();}
