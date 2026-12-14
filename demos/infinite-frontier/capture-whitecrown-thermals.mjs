import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:816,height:460}}),errors=[],way=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState()),wait=async(test,max=115000)=>{
  for(let until=Date.now()+max;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const q=await test();if(q)return q;
   await new Promise(r=>setTimeout(r,162));
  }throw Error('Whitecrown checkpoint not reached.');
 };
 const shot=async n=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
  assert(f.length>9800);await writeFile(out+'/'+n+'.jpg',Buffer.from(f,'base64'));
 };
 await p.goto(url+'?entry=whitecrown-thermals&graphics=high',{waitUntil:'domcontentloaded',timeout:120000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const start=await state();assert(start.whitecrown?.pools===3&&!start.whitecrown.canRecord);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel("Graphics detail").selectOption("fast");
 await p.keyboard.down('Shift');await p.keyboard.down('w');let arrival,slow=false;
 try{arrival=await wait(async()=>{
  const q=await state(),moved=start.player.z-q.player.z;
  if(q.whitecrown?.canRecord){await p.keyboard.up('w');await p.keyboard.up('Shift');return q;}
  if(moved>51&&!slow){slow=true;await p.keyboard.up('Shift');}
  if(moved>way.length*12+1&&moved<52){await shot('wooded-bench-'+way.length);way.push({moved,y:q.player.y});}
  return null;
 },135000);}
 finally{await p.keyboard.up('Shift');await p.keyboard.up('w');}
 let ready=await state();
 if(!ready.whitecrown?.canRecord){
  const key=ready.player.z<-16647?'s':'w';await p.keyboard.down(key);
  try{ready=await wait(async()=>{const q=await state();if(q.whitecrown?.canRecord){await p.keyboard.up(key);return q;}return null;},50000);}
  finally{await p.keyboard.up(key);}
 }
 assert((await state()).whitecrown?.canRecord,'The marker moved outside the stopped player’s reach.');
 await p.keyboard.press('e');
 const recorded=await wait(async()=>{const q=await state();return q.expeditions.completed.includes('whitecrown-thermals-recorded')?q:null;});
 assert(recorded.liveChunks===121);
 await p.getByLabel('Graphics detail').selectOption('high');
 await shot('Whitecrown-Survey-Arrival');
 await p.goto(url+'?entry=whitecrown-steam-vista&graphics=high',{waitUntil:'domcontentloaded',timeout:120000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 await shot('Whitecrown-Steam-Terraces');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,arrival,recorded,way,errors,liveKeys:['Shift+w','E']},null,2)+'\n');
}finally{await b.close();}
