import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:824,height:464}}),errors=[],poses=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=105000)=>{
  for(let end=Date.now()+t;Date.now()<end;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,146));
  }throw Error('Native cypress basin checkpoint did not arrive.');
 };
 async function open(entry,mode){
  await p.goto(url+'?entry='+entry+'&graphics=high&cypress='+mode,{waitUntil:'domcontentloaded',timeout:124000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
  const q=await state();assert(q.liveChunks===121);
  return q;
 }
 async function shot(name){
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
  assert(f.length>9000);await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 }
 for(const mode of ['legacy','grove']){
  const q=await open('reedwater-cypress-waterline',mode);
  if(mode==='grove')assert(q.cypress?.rootedCypress>175&&q.cypress.floodedRoots>55);else assert(q.cypress===null);
  poses.push(q.player);await shot('Reedwater-Waterline-'+mode);
 }
 assert.deepEqual(poses[0],poses[1]);
 const start=await open('reedwater-rookery','grove');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel('Graphics detail').selectOption('fast');
 await p.keyboard.down('Shift');await p.keyboard.down('w');let finish;
 try{finish=await wait(async()=>{
  const q=await state(),distance=Math.hypot(q.player.x-start.player.x,q.player.z-start.player.z);
  if(distance>78){await p.keyboard.up('w');return {q,distance};}return null;
 },150000);}finally{await p.keyboard.up('Shift');await p.keyboard.up('w');}
 assert(finish.q.cypress?.rootedCypress>175&&finish.q.travelMode==='walking');
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Reedwater-Walk-Into-Cypress');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({matchedPose:true,walkedMetres:finish.distance,cypress:finish.q.cypress,live:finish.q.liveChunks,actualInputs:['Shift+w'],errors},null,2)+'\n');
}finally{await b.close();}
