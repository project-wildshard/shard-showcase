import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const page=await b.newPage({viewport:{width:1080,height:608},deviceScaleFactor:1}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const deadline=Date.now()+140000;
 while(!await page.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>deadline)throw Error(errors.join('\n')||'Frontier failed to initialize');
  await new Promise(r=>setTimeout(r,300));
 }
 const state=()=>page.evaluate(()=>window.frontierState());
 const png=()=>page.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.93).split(',')[1]);
 const image=async(name)=>{const p=await png();assert(p.length>10000);await writeFile(out+'/'+name+'.jpg',Buffer.from(p,'base64'));};
 const start=await state();assert(start.liveChunks===121&&start.origin.length===2);
 await image('frontier-arrival');
 await page.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 const shots=[];
 await page.keyboard.down('Shift');await page.keyboard.down('w');
 try{
  const endTime=Date.now()+130000;
  for(;;){
   if(errors.length)throw Error(errors.join('\n'));
   const f=await state(),m=Math.hypot(f.player.x-start.player.x,f.player.z-start.player.z);
   if(m>=Math.max(8,shots.length*12)&&shots.length<24){
    const j=await png();
    await writeFile(out+'/motion-'+String(shots.length).padStart(3,'0')+'.jpg',Buffer.from(j,'base64'));
    shots.push({m,x:f.player.x,z:f.player.z});
   }
   if(f.visitedChunks.length>=2&&m>170&&shots.length>=12)break;
   if(Date.now()>endTime)throw Error('Real player did not reach a loaded neighboring chunk: '+JSON.stringify(f));
   await new Promise(r=>setTimeout(r,180));
  }
 }finally{await page.keyboard.up('w');await page.keyboard.up('Shift');}
 const end=await state();assert(end.created>121&&end.disposed>0&&end.liveChunks===121&&end.visitedChunks.length>=2);
 await image('frontier-after-crossing');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,end,shots,realInputs:['Shift','w'],distance:Math.hypot(end.player.x-start.player.x,end.player.z-start.player.z),oldTownImported:false,errors},null,2)+'\n');
}finally{await b.close();}
