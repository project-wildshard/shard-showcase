import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {ford} from './wayfarer-arches.mjs';
const [url,out]=process.argv.slice(2),lean=process.env.FRONTIER_FAST_TEST==='1';await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:lean?{width:640,height:360}:{width:900,height:506},deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 for(const time=Date.now()+120000;!await p.evaluate(()=>document.documentElement.dataset.ready==='true');){
  if(errors.length||Date.now()>time)throw Error(errors.join('\n')||'Bridge stage timeout');await new Promise(r=>setTimeout(r,325));
 }
 const read=()=>p.evaluate(()=>window.frontierState());
 const frame=()=>p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.93).split(',')[1]);
 const start=await read();assert(start.entry==='West approach to the arches'&&start.player.x<ford.west&&start.landmark.crossingIntegrated);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('Shift');await p.keyboard.down('w');
 const shots=[];
 try{
  const until=Date.now()+(lean?180000:105000);
  while(Date.now()<until){
   const s=await read(),m=s.player.x-start.player.x;
   if(errors.length)throw Error(errors.join('\n'));
   if(m>=shots.length*(lean?55:9.1)&&shots.length<(lean?4:20)){
    const jpg=await frame();assert(jpg.length>11000);
    await writeFile(out+'/wayfarer-'+String(shots.length).padStart(3,'0')+'.jpg',Buffer.from(jpg,'base64'));
    shots.push(s.player);
   }
   if(s.player.x>ford.east+6&&shots.length>=(lean?3:12))break;
   await new Promise(r=>setTimeout(r,175));
  }
 }finally{await p.keyboard.up('w');await p.keyboard.up('Shift');}
 const end=await read(),distance=end.player.x-start.player.x;
 assert(end.player.x>ford.east+6&&distance>151&&shots.length>=(lean?3:12),JSON.stringify(end));
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,end,shots,distance,bridgeSpan:132,realInputs:['Shift','w'],errors,oldTownImported:false,publicRelease:false},null,2)+'\n');
}finally{await b.close();}
