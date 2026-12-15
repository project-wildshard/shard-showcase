import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:840,height:472}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,air:f.airTravelBudget,region:f.region,active:f.active,mode:f.travelMode,horizon:f.horizon,cells:f.liveChunks}});
 const wait=async(check,ms=160000)=>{let a;for(let t=Date.now()+ms;t>Date.now();){a=await get();assert(!errors.length,JSON.stringify(errors));if(check(a))return a;await new Promise(r=>setTimeout(r,200));}throw Error(JSON.stringify(a));};
 await p.goto(url+'?entry=kestrel-gates&graphics=fast',{waitUntil:'commit',timeout:105000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:265000});
 const start=await get();assert(start.region==='Kestrel Gates'&&start.cells===121);
 const target=await p.locator('#walk').evaluate(e=>{const d=e.getBoundingClientRect();return[d.x+d.width*.5,d.y+d.height*.5]});
 await p.mouse.click(...target);await wait(a=>a.active);await p.keyboard.press('g');await wait(a=>a.mode==='survey sail');
 await p.keyboard.down('Space');let air;
 try{air=await wait(a=>a.p.y-start.p.y>175&&a.air&&a.horizon?.kestrelDetail&&a.cells===121);}
 finally{await p.keyboard.up('Space');}
 await p.mouse.move(460,180);await p.mouse.down();await p.mouse.move(460,248,{steps:8});await p.mouse.up();
 await wait(a=>a.horizon.kestrelDetail&&a.p.pitch<-.10,50000);
 const img=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.968).split(',')[1]),'base64');
 assert(img.length>17000&&!errors.length,JSON.stringify(errors));await writeFile(out+'/Kestrel-Native-High-View-Corrected-Edge.jpg',img);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeClimb:air.p.y-start.p.y,rim:air.horizon,liveChunks:air.cells,errors},null,2)+'\n');
}finally{await b.close();}
