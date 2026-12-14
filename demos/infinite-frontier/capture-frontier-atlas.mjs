import assert from 'node:assert/strict';
import {landmarks} from './frontier-atlas-model.mjs';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1130,height:720}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const wait=async(fn,ms=130000)=>{
  for(const dl=Date.now()+ms;Date.now()<dl;){
   if(errors.length)throw Error(errors.join('\n'));
   if(await fn())return;
   await new Promise(r=>setTimeout(r,175));
  }
  throw Error('Expected native atlas or world state did not arrive.');
 };
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 const state=()=>p.evaluate(()=>window.frontierState());
 const initial=await state();
 await p.keyboard.press('m');
 await wait(()=>p.evaluate(()=>window.frontierState().atlas.open&&window.frontierState().atlas.ready));
 assert(await p.getByRole('dialog',{name:'Frontier survey'}).isVisible());
 assert.equal(await p.locator('[data-landmark]').count(),landmarks.length);
 await p.screenshot({path:out+'/Wildshard-Frontier-Survey.jpg',type:'jpeg',quality:93,timeout:95000});
 await p.locator('[data-landmark="blackglass"]').click();
 await wait(async()=>!(await state()).atlas.open,10000);
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const selected=await state();
 assert.equal(selected.atlas.target.id,'blackglass');
 assert.equal(Math.hypot(initial.player.x-selected.player.x,initial.player.z-selected.player.z),0);
 assert((await p.locator('#compass').innerText()).includes('Blackglass Signal'));
 const target=selected.atlas.target,range=q=>Math.hypot(q.player.x-target.x,q.player.z-target.z);
 await p.keyboard.press('g');assert.equal((await state()).travelMode,'survey sail');
 console.log('Atlas marker is active and the survey sail is up.');
 for(const key of ['Shift','Space','w'])await p.keyboard.down(key);
 let progress=0,t0=0;
 try{await wait(async()=>{
  const q=await state();progress=range(selected)-range(q);
  if(Date.now()-t0>4000){t0=Date.now();console.log('Approach progress',Math.round(progress),q.player.x.toFixed(1),q.player.z.toFixed(1),q.liveChunks);}
  return progress>470;
 },65000);}
 finally{for(const key of ['Shift','Space','w'])await p.keyboard.up(key);}
 const end=await state();
 assert(end.liveChunks===121&&end.disposed>0&&range(selected)-range(end)>470);
 await p.screenshot({path:out+'/Wildshard-Frontier-Compass.jpg',type:'jpeg',quality:93,timeout:95000});
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({
  initial,selected,end,fromMetres:range(selected),toMetres:range(end),
  realInputs:['m','click Blackglass Signal','g','Shift','Space','w'],
  teleported:false,errors
 },null,2)+'\n');
}finally{await b.close();}
