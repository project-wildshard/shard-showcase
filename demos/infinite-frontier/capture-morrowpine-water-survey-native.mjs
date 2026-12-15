import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:922,height:518}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,region:f.region,mode:f.travelMode,station:f.tarnSurveyor,cells:f.liveChunks,active:f.active,journal:f.expeditions};});
 const wait=async(predicate,ms=280000)=>{let q;for(let till=Date.now()+ms;Date.now()<till;){q=await get();assert(q.cells===121&&!errors.length,JSON.stringify({q,errors}));if(predicate(q))return q;await new Promise(r=>setTimeout(r,225));}throw Error(JSON.stringify(q));};
 const snap=async(name)=>{const data=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');assert(data.length>14500);await writeFile(out+'/'+name,data);};
 await p.goto(url+'?entry=morrowpine-water-survey&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const initial=await get();assert(initial.region==='Morrowpine Basin'&&initial.mode==='walking'&&initial.station.roofTiles===416&&!initial.station.canRecord&&!initial.station.recorded);
 const spot=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...spot);await wait(s=>s.active);
 await snap('Greyglass-Water-Survey-Approach.jpg');
 await p.keyboard.down('ArrowUp');let reached;
 try{reached=await wait(q=>q.station?.canRecord&&q.mode==='walking');}
 finally{await p.keyboard.up('ArrowUp');}
 const d=Math.hypot(reached.p.x-initial.p.x,reached.p.z-initial.p.z);
 assert(d>=20&&d<29&&!reached.station.recorded);
 await p.keyboard.press('e');
 const done=await wait(s=>s.station.recorded&&s.station.bearing>.77&&s.journal.completed.includes('greyglass-water-survey-recorded'));
 await snap('Greyglass-Water-Survey-Recorded.jpg');
 await p.reload({waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>{const s=window.frontierState?.();return s?.tarnSurveyor?.recorded&&s?.expeditions?.completed.includes('greyglass-water-survey-recorded');},{},{timeout:230000});
 assert(!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({physicallyWalkedMetres:d,goalRecorded:true,storedThroughReload:true,roofTiles:done.station.roofTiles,dialBearing:done.station.bearing,cells:done.cells,errors},null,2)+'\n');
}finally{await b.close();}
