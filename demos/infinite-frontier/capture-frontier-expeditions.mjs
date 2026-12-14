import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:900,height:540}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,ms=110000)=>{
  for(const to=Date.now()+ms;Date.now()<to;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,165));
  }throw Error('Expedition UI or checkpoint did not arrive.');
 };
 async function load(){
  await p.goto(url+'?entry=bridgewatch',{waitUntil:'domcontentloaded',timeout:120000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 }
 await load();const initial=await state();
 assert.equal(initial.expeditions.completed.length,0);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('j');
 assert(await p.getByRole('dialog',{name:'Expeditions'}).isVisible());
 await p.screenshot({path:out+'/Wildshard-Expedition-Journal.jpg',type:'jpeg',quality:94,timeout:95000});
 await p.locator('button[data-route="salt-road"]').click();
 await wait(async()=>!(await p.getByRole('dialog',{name:'Expeditions'}).isVisible()));
 const selected=await state();
 assert.equal(selected.expeditions.active,'salt-road');
 assert.equal(selected.atlas.target.id,'bridgewatch');
 assert.equal(selected.player.x,initial.player.x);
 assert.equal(selected.player.z,initial.player.z);
 await p.keyboard.down('w');let hearth;
 try{hearth=await wait(async()=>{const q=await state();return q.hearthDistance<3.09?q:null;},85000);}
 finally{await p.keyboard.up('w');}
 await p.keyboard.press('e');
 const checked=await wait(async()=>{const q=await state();return q.expeditions.completed.includes('bridgewatch-recorded')?q:null;},12500);
 assert.equal(checked.atlas.target.id,'blackglass');
 assert(checked.waystationRecorded);
 const m=Math.hypot(hearth.player.x-selected.player.x,hearth.player.z-selected.player.z);
 assert(m>14);
 await p.screenshot({path:out+'/Wildshard-Expedition-Next-Waypoint.jpg',type:'jpeg',quality:94,timeout:95000});
 await load();const after=await state();
 assert.equal(after.atlas.target.id,'blackglass');assert(after.expeditions.completed.includes('bridgewatch-recorded')&&after.liveChunks===121);
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({initial,selected,checked,after,walkMetres:m,errors,nativeInputs:['j','track Salt Road','w','e']},null,2)+'\n');
}finally{await b.close();}
