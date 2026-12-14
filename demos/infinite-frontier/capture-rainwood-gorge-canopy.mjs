import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {thread} from './rainwood-thread-route.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:826,height:466}}),errors=[],walk=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=115000)=>{
  for(let until=Date.now()+t;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,136));
  }throw Error('Rainwood riparian checkpoint not reached.');
 };
 const open=async k=>{
  await p.goto(url+'?entry='+k+'&graphics=high',{waitUntil:'domcontentloaded',timeout:120000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 };
 const shot=async n=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
  assert(f.length>23000);await writeFile(out+'/'+n+'.jpg',Buffer.from(f,'base64'));
 };
 await open('rainwood-thread');
 const start=await state();assert(start.fogrootTrees>160&&start.threadbridge.clothPanels===2);
 await shot('Rainwood-West-Grove');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel("Graphics detail").selectOption("fast");
 for(const k of ['Shift','w'])await p.keyboard.down(k);
 let end;
 try{end=await wait(async()=>{
  const q=await state(),distance=q.player.x-start.player.x;
  if(distance>walk.length*22+2){await shot('walk-'+String(walk.length).padStart(2,'0'));walk.push({distance,onDeck:q.threadbridge.onDeck});}
  return q.player.x>thread.east+17?q:null;
 },220000);}finally{for(const k of ['Shift','w'])await p.keyboard.up(k);}
 assert(end.liveChunks===121&&walk.some(q=>q.onDeck)&&!end.threadbridge.onDeck);
 await open('rainwood-thread-lookout');await shot('Rainwood-Canopy-Overlook');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,end,walk,errors,keys:['Shift+w'],travelGraphics:'fast',stillsGraphics:'high'},null,2)+'\n');
}finally{await b.close();}
