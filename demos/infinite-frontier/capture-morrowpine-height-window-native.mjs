import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:768,height:432}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url+'?entry=morrowpine&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const state=()=>p.evaluate(()=>{const f=window.frontierState();return {active:f.active,p:f.player,region:f.region,cells:f.liveChunks,cache:f.terrainLatticeCache};});
 const first=await state();
 assert(first.region==='Morrowpine Basin'&&first.cells===121&&first.cache.limit===114688&&first.cache.samples>65536&&!errors.length,JSON.stringify({first,errors}));
 const start=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5];});
 await p.mouse.click(...start);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.keyboard.down('ArrowUp');
 let end=first,d=0;
 try{for(let till=Date.now()+200000;Date.now()<till&&d<11;){end=await state();d=Math.hypot(end.p.x-first.p.x,end.p.z-first.p.z);await new Promise(r=>setTimeout(r,260));}}
 finally{await p.keyboard.up('ArrowUp');}
 assert(d>=11&&end.cells===121&&end.cache.hits>=first.cache.hits&&!errors.length,JSON.stringify({d,end,errors}));
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:d,unchangedDrawnWindow:end.cells,cache:end.cache,errors},null,2)+'\n');
}finally{await b.close();}
