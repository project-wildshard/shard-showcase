import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {bearingTo} from './frontier-atlas-model.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:826,height:466}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=119000)=>{
  for(let end=Date.now()+t;Date.now()<end;){if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,126));}
  throw Error('Native wild herd checkpoint did not arrive.');
 };
 async function open(e){
  await p.goto(url+'?entry='+e+'&graphics=high',{waitUntil:'domcontentloaded',timeout:120000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 }
 async function shot(name){
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
  assert(f.length>10000);await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 }
 await open('far-wildlife');const start=await state();
 assert(start.migration?.animals===6&&start.migration.bones===17&&start.migration.alert===0);
 await shot('Far-Wild-Herd-From-Trail');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();await p.getByLabel('Graphics detail').selectOption('fast');
 await p.keyboard.down('w');let approached;
 try{approached=await wait(async()=>{
  const q=await state();if(q.migration.alert>=2){await p.keyboard.up('w');return q;}return null;
 });}finally{await p.keyboard.up('w');}
 const moved=await wait(async()=>{const q=await state();return q.migration.maxDisplacement>11?q:null;});
 const a=bearingTo(moved.player,moved.migration.first),dx=-a.relative/.005;
 const n=Math.max(1,Math.ceil(Math.abs(dx)/213));
 for(let i=0;i<n;i++){
  await p.mouse.move(365,207);await p.mouse.down();await p.mouse.move(365+dx/n,207,{steps:4});await p.mouse.up();
 }
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Far-Wild-Herd-After-Arrival');
 await open('far-wildlife-portrait');const portrait=await state();
 assert(portrait.migration.id===start.migration.id&&!portrait.active);
 await shot('Far-Wild-Herd-Inspection');
 const walk=Math.hypot(approached.player.x-start.player.x,approached.player.z-start.player.z);
 assert(walk>24&&moved.liveChunks===121&&portrait.liveChunks===121);
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({site:start.migration.id,walkedMetres:walk,alerted:approached.migration.alert,
  maxDisplacement:moved.migration.maxDisplacement,riggedActors:portrait.migration.animals,bonesPerActor:portrait.migration.bones,
  portraitIsSeparateInspection:true,actualKeys:['w','pointer drag'],errors},null,2)+'\n');
}finally{await b.close();}
