import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:970,height:546}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const q=window.frontierState();return {actor:q.player,active:q.active,region:q.region,mode:q.travelMode,arch:q.kestrelWaystone,done:q.expeditions.completed,live:q.liveChunks};});
 const wait=async(fn,ms=155000)=>{let q;for(let t=Date.now()+ms;t>Date.now();){q=await get();assert(!errors.length,JSON.stringify(errors));if(fn(q))return q;await new Promise(r=>setTimeout(r,220));}throw Error(JSON.stringify(q));};
 const ready=()=>p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:285000});
 await p.goto(url+'?entry=kestrel-waystone&graphics=fast',{waitUntil:'commit',timeout:115000});await ready();
 const first=await get();assert(first.region==='Kestrel Gates'&&first.live===121&&first.arch.waystoneArchWedges===25&&!first.arch.marked);
 const image=async()=> Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 const view=await image();assert(view.length>15000);await writeFile(out+'/Kestrel-Mile-Arch-Native.jpg',view);
 const target=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return [a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...target);await wait(s=>s.active);
 let end;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{end=await wait(s=>s.mode==='walking'&&s.arch?.near&&Math.hypot(s.actor.x-first.actor.x,s.actor.z-first.actor.z)>33);}
 finally{await p.keyboard.up('ShiftLeft');await p.keyboard.up('ArrowUp');}
 await p.keyboard.press('e');
 const saved=await wait(q=>q.arch.marked&&q.done.includes('kestrel-mile-etched'));
 await p.reload({waitUntil:'commit',timeout:110000});await ready();
 const resumed=await wait(q=>q.arch.marked&&q.done.includes('kestrel-mile-etched'));
 assert(saved.mode==='walking'&&resumed.region==='Kestrel Gates'&&resumed.live===121&&!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:Math.hypot(end.actor.x-first.actor.x,end.actor.z-first.actor.z),arch:resumed.arch,journalPersisted:true,errors},null,2)+'\n');
}finally{await b.close();}
