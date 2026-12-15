import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1140,height:642}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,air:f.airTravelBudget,region:f.region,cells:f.liveChunks,active:f.active,likes:f.opalLakes,spill:f.opalSpillways}});
 const wait=async(f,ms=150000)=>{let q;for(let t=Date.now()+ms;t>Date.now();){q=await get();assert(q.cells===121&&!errors.length,JSON.stringify({q,errors}));if(f(q))return q;await new Promise(r=>setTimeout(r,200));}throw Error(JSON.stringify(q));};
 await p.goto(url+'?entry=opal-swim&graphics=fast',{waitUntil:'commit',timeout:112000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:260000});
 const start=await get();assert(start.region==='Opal Terraces'&&start.mode==='walking');
 const target=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...target);await wait(a=>a.active);await p.keyboard.press('g');await wait(a=>a.mode==='survey sail');
 await p.keyboard.down('Space');
 try {await wait(a=>a.p.y>start.p.y+260&&a.air&&a.mode==='survey sail');}
 finally{await p.keyboard.up('Space');}
 await p.keyboard.down('ArrowUp');let air;
 try {air=await wait(a=>a.air&&a.mode==='survey sail'&&a.region==='Opal Terraces'&&Math.hypot(a.p.x-start.p.x,a.p.z-start.p.z)>310);}
 finally{await p.keyboard.up('ArrowUp');}
 const aim=await get(),dy=Math.max(1,Math.min(158,Math.round((aim.p.pitch+.635)/.004)));
 await p.mouse.move(591,220);await p.mouse.down();await p.mouse.move(591,220+dy);await p.mouse.up();
 const pose=await wait(a=>a.p.pitch<-.49&&a.likes?.opalPoolsLive>=3&&a.spill?.opalSpillwaysLive>=2);
 const img=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.969).split(',')[1]),'base64');
 assert(img.length>18000);
 await writeFile(out+'/Opal-Sail-Above-the-High-Pools-Native.jpg',img);
 await writeFile(out+'/receipt.json',JSON.stringify({actualRise:pose.p.y-start.p.y,nativeAirMetres:Math.hypot(air.p.x-start.p.x,air.p.z-start.p.z),cells:pose.cells,pools:pose.likes.opalPoolsLive,cascades:pose.spill.opalSpillwaysLive,errors},null,2)+'\n');
}finally{await b.close();}
