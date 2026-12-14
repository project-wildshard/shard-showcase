import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:840,height:472}}),errors=[],lookouts=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f)=>{
  for(let until=Date.now()+90000;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,158));
  }throw Error('Ochre Fold did not reach the renderer checkpoint.');
 };
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
  assert(f.length>12000);await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 const open=async entry=>{
  await p.goto(url+'?entry='+entry+'&graphics=high&horizon=wide',{waitUntil:'domcontentloaded',timeout:120000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
  const q=await state();assert(q.region==='Ochre Fold'&&q.liveChunks===121);
  return q;
 };
 const start=await open('ochre-fold-rim');await shot('Ochre-Fold-West-Caldera-Rim');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();await p.getByLabel('Graphics detail').selectOption('fast');
 await p.keyboard.down('w');let walk;
 try{walk=await wait(async()=>{
  const q=await state(),distance=Math.hypot(q.player.x-start.player.x,q.player.z-start.player.z);
  if(distance>30){await p.keyboard.up('w');return {q,distance};}return null;
 });}finally{await p.keyboard.up('w');}
 assert(walk.q.region==='Ochre Fold');
 // Climb from the walked location using the same survey sail as a player.
 await p.keyboard.press('g');await p.keyboard.down('Space');
 let aer;
 try{aer=await wait(async()=>{const q=await state();if(q.player.y>walk.q.player.y+197){await p.keyboard.up('Space');return q;}return null;});}
 finally{await p.keyboard.up('Space');}
 assert(aer.travelMode==='survey sail'&&aer.horizon.visible&&aer.liveChunks===121);
 const last=(await state()).player.pitch,dy=-(-.53-last)/.004;
 await p.mouse.move(420,165);await p.mouse.down();await p.mouse.move(420,165+dy,{steps:4});await p.mouse.up();
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Ochre-Fold-Actual-Sail-Overview');
 for(const [entry,title] of [['ochre-fold-notch','Ochre-Fold-Eroded-Notch'],['ochre-fold-basin','Ochre-Fold-Mineral-Catchwater']]){
  const q=await open(entry);await shot(title);lookouts.push({entry,position:q.player});
 }
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start:start.player,walkedMetres:walk.distance,lookouts,errors,actualInput:['w','g','Space','pointer pitch'],actualClimbMetres:aer.player.y-walk.q.player.y,lookoutsInspectionsOnly:true},null,2)+'\n');
}finally{await b.close();}
