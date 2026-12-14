import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:900,height:506}}),errors=[],moments=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,ms=118000)=>{
  for(const until=Date.now()+ms;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,150));
  }throw Error('Surveyor view or walk did not arrive.');
 };
 async function open(seat,extra=''){
  await p.goto(url+'?entry='+seat+'&graphics=high'+extra,{waitUntil:'domcontentloaded',timeout:120000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 }
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.96).split(',')[1]);
  assert(f.length>25000);await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 await open('brasswater-bank');
 const first=await state();assert.equal(first.view,'first');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('v');await wait(async()=>(await state()).surveyor?.bones===17);
 const third=await state();assert.equal(third.view,'third');assert.deepEqual(first.player,third.player);
 await shot('Surveyor-Third-Person');
 await p.keyboard.down('w');
 let end,d=0;
 try{await wait(async()=>{
  end=await state();d=Math.hypot(end.player.x-third.player.x,end.player.z-third.player.z);
  if(d>moments.length*6+2){await shot('walk-'+String(moments.length).padStart(2,'0'));moments.push({d,pose:end.surveyor?.pose});}
  return d>22.5;
 },125000);}finally{await p.keyboard.up('w');}
 assert(d>22.5&&end.surveyor.pose.gain>.22&&end.liveChunks===121);
 await p.keyboard.press('v');await wait(async()=>(await state()).view==='first');
 assert((await state()).surveyor===null);
 await open('brasswater-court','&surveyor=portrait');
 await shot('Salt-Surveyor-Portrait');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({first,third,end,walkMetres:d,moments,errors,keys:['v','w','v'],portrait:'static character inspection view'},null,2)+'\n');
}finally{await b.close();}
