import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:878,height:520}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,m:f.travelMode,r:f.region,harp:f.nacreOuterHarp,cells:f.liveChunks};});
 const photo=async name=>{
  const jpg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
  assert(jpg.length>17000);await writeFile(out+'/'+name,jpg);
 };
 await p.goto(url+'?entry=nacre-outer-harp&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{},{timeout:270000});
 const point=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5];});
 await p.mouse.click(...point);await p.waitForFunction(()=>window.frontierState().active,{},{timeout:85000});
 const first=await get();
 assert(first.r==='Nacre Sound'&&first.harp.arches===1&&first.harp.stacks===5&&first.cells===121&&!errors.length);
 await p.keyboard.down('ArrowUp');
 let q=first,walk=0;
 try{
  for(let deadline=Date.now()+210000;Date.now()<deadline;){
   q=await get();assert(q.m==='walking'&&q.r===first.r&&q.cells===121&&!errors.length);
   walk=Math.hypot(q.p.x-first.p.x,q.p.z-first.p.z);
   if(walk>26)break;
   await new Promise(r=>setTimeout(r,180));
  }
 }finally{await p.keyboard.up('ArrowUp');}
 assert(walk>24&&q.p.y>64);
 await p.evaluate(()=>{const s=document.querySelector('#graphics-quality');s.value='high';s.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{},{timeout:95000});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 await photo('Nacre-Outer-Harp-Islet-Vista-Native.jpg');
 assert(!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:walk,standingHeight:q.p.y,arch:q.harp,cells:q.cells,errors},null,2)+'\n');
}finally{await b.close();}
