import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:790,height:444}}),errors=[],water=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=175000)=>{
  for(let end=Date.now()+t;Date.now()<end;){if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,131));}
  throw Error('Could not complete the native shore-to-shore swim.');
 };
 async function shot(name){
  const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.954).split(',')[1]);
  assert(j.length>10500);await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));
 }
 await p.goto(url+'?entry=ochre-catchwater-swim&graphics=high',{waitUntil:'domcontentloaded',timeout:124000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const start=await state();assert(start.region==='Ochre Fold'&&start.travelMode==='walking');
 await shot('Ochre-Catchwater-Near-Bank');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();await p.getByLabel('Graphics detail').selectOption('fast');
 await p.keyboard.down('Shift');await p.keyboard.down('w');let entry=null,last=null,finish;
 try{finish=await wait(async()=>{
  const q=await state();assert(q.liveChunks===121);
  if(q.travelMode==='swimming'){
   if(!entry)entry=q.player;
   last=q.player;
   if(q.player.x-entry.x>water.length*32+6){await shot('swim-'+water.length);water.push(q.player);}
  }
  if(last&&q.travelMode==='walking'&&q.player.x> -1068&&q.player.y>8){await p.keyboard.up('w');return q;}
  return null;
 },250000);}
 finally{await p.keyboard.up('Shift');await p.keyboard.up('w');}
 const dist=last.x-entry.x;
 assert(dist>144&&water.length>=4&&finish.player.y>8);
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Ochre-Catchwater-Far-Bank');
 assert.deepEqual(errors,[]);await writeFile(out+'/receipt.json',JSON.stringify({start:start.player,entry,last,finish:finish.player,metresSwimming:dist,
  recordedSwimSamples:water,walkAtBothShores:true,actualKeys:['Shift+w'],bodyNotTeleported:true,errors},null,2)+'\n');
}finally{await b.close();}
