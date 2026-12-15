import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:900,height:506}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 // Independent grounding review: the real ring action is separately
 // verified from foot input, so only its saved completion is seeded here.
 await p.addInitScript(()=>localStorage.setItem('wildshard-frontier-expeditions-v1',JSON.stringify({completed:['arc-sill-calibrated']})));
 const get=()=>p.evaluate(()=>window.frontierState());
 await p.goto(url+'?entry=arc-crown-cirque&graphics=fast',{waitUntil:'domcontentloaded',timeout:115000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:115000});
 const start=await get();assert.equal(start.region,'Crown Cirque');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('j');await p.locator('button[data-route="across-the-eastern-arc"]').click();
 const journal=await get();
 assert(journal.atlas.target?.id==='arc-crown-cirque'&&!journal.expeditions.completed.includes('arc-crown-foot-arrival'));
 await p.keyboard.down('ArrowUp');let result;
 try{
  for(let stop=Date.now()+105000;Date.now()<stop;){
   const q=await get();assert(!errors.length&&q.travelMode==='walking',JSON.stringify(errors));
   if(q.expeditions.completed.includes('arc-crown-foot-arrival')&&Math.hypot(q.player.x-start.player.x,q.player.z-start.player.z)>8){result=q;break;}
   await new Promise(r=>setTimeout(r,160));
  }
 }finally{await p.keyboard.up('ArrowUp');}
 assert(result);
 const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('wildshard-frontier-expeditions-v1')));
 assert(saved.completed.includes('arc-crown-foot-arrival')&&saved.active==='across-the-eastern-arc');
 await p.getByLabel('Graphics detail').selectOption('high');
 await p.getByText('Across the Eastern Arc complete',{exact:true}).waitFor({timeout:9000});
 await p.screenshot({path:out+'/Crown-Arc-Expedition-Arrival-Native.jpg',type:'jpeg',quality:96});
 await writeFile(out+'/receipt.json',JSON.stringify({seededRingCalibration:true,playerWalked:Math.hypot(start.player.x-result.player.x,start.player.z-result.player.z),complete:true,saved:true,errors},null,2)+'\n');
}finally{await b.close();}
