import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out,goal='5150']=process.argv.slice(2),dist=Number(goal);
assert(Number.isFinite(dist)&&dist>=400);
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:760,height:428},deviceScaleFactor:1}),errs=[],samples=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:110000});
 for(const end=Date.now()+120000;!await p.evaluate(()=>document.documentElement.dataset.ready==='true');){
  if(errs.length||Date.now()>end)throw Error(errs.join('\n')||'Original frontier scene did not initialize');
  await new Promise(r=>setTimeout(r,330));
 }
 const state=()=>p.evaluate(()=>window.frontierState());
 const start=await state();
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('g');assert((await state()).travelMode==='survey sail');
 await p.keyboard.down('Shift');await p.keyboard.down('w');await p.keyboard.down('Space');
 const limit=Date.now()+460000;
 let end=start,climb=true;
 try{
  while(Date.now()<limit){
   if(errs.length)throw Error(errs.join('\n'));
   end=await state();
   const m=Math.hypot(end.player.x-start.player.x,end.player.z-start.player.z);
   if(climb&&end.player.y>=264){climb=false;await p.keyboard.up('Space');}
   if(m>Math.max(20,samples.length*dist/12)&&samples.length<15){
    const jpg=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.91).split(',')[1]);
    assert(jpg.length>9000);
    await writeFile(out+'/sail-'+String(samples.length).padStart(3,'0')+'.jpg',Buffer.from(jpg,'base64'));
    samples.push({distance:m,focus:end.player,live:end.liveChunks});
    console.log('sample',samples.length,Math.round(m),'m; budget',end.liveChunks);
   }
   if(m>=dist)break;
   await new Promise(r=>setTimeout(r,165));
  }
 }finally{
  await p.keyboard.up('w');await p.keyboard.up('Shift');await p.keyboard.up('Space');
 }
 const distance=Math.hypot(end.player.x-start.player.x,end.player.z-start.player.z);
 assert(distance>=dist&&end.liveChunks===121&&end.disposed>0&&end.visitedChunks.length>Math.floor(dist/280));
 await p.keyboard.press('g');const land=await state();assert(land.travelMode==='walking');
 assert.deepEqual(errs,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,end,land,samples,distance,realInputs:['g','Shift','w','Space','g'],
  streamedChunkCentres:end.visitedChunks.length,visualResidentBudget:121,errs},null,2)+'\n');
}finally{await b.close();}
