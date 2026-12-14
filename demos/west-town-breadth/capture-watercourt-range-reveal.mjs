import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out,len='48']=process.argv.slice(2),frames=Number(len);
assert(frames>=16&&frames<=120&&Number.isInteger(frames));
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:640,height:360},deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+600000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Watercourt–Range native scene not ready');
  await new Promise(r=>setTimeout(r,450));
 }
 console.log('Watercourt–Range ready');
 const receipts=[];
 if(process.env.WILDSHARD_PLAYER_ONLY!=='1'){
 for(let i=0;i<frames;i++){
  const {q,jpg}=await p.evaluate(t=>({q:window.watercourtRangeReveal(t),
   jpg:document.querySelector('canvas').toDataURL('image/jpeg',.89).split(',')[1]}),i/(frames-1));
  assert(q.path.cameraOnly&&q.path.meters>115&&q.path.transitionJumpMeters<.02);
  assert(q.path.connectorFloorProbes>=465&&q.originalRoutes===1929&&!q.missingRoutes);
  assert(jpg.length>12000);assert.deepEqual(errors,[]);
  if(i)assert(q.eye[2]>receipts.at(-1).eye[2]);
  await writeFile(out+'/'+String(i).padStart(3,'0')+'.jpg',Buffer.from(jpg,'base64'));
  receipts.push(q);
  if(i%8===0)console.log(i,q.chapter);
 }
 await writeFile(out+'/receipt.json',JSON.stringify({receipts,errors,frames,mode:'native eye-height camera, no gameplay input'},null,2)+'\n');
 }
 if(process.env.WILDSHARD_RANGE_PLAYER==='1'){
  const spec=await p.evaluate(()=>window.mountWatercourtRangeFootpath());
  assert(spec.verifiedPlayerFootprintSamples>=120);
  const state=()=>p.evaluate(()=>window.watercourtRangePlayer.getState());
  const start=await state();assert(!start.active&&start.z<35);
  await p.getByRole('button',{name:'Walk from Watercourt to the Range',exact:true}).click();
  async function shot(name){
   const jpg=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.90).split(',')[1]);
   assert(jpg.length>12000);
   await writeFile(out+'/player-'+name+'.jpg',Buffer.from(jpg,'base64'));
  }
  let end=start;
  try{
   await p.keyboard.down('Shift');await p.keyboard.down('w');
   for(const [distance,label] of [[8,'quay'],[21,'gate-approach'],[33.9,'outer-landing']]){
    const limit=Date.now()+180000;
    do{
     if(errors.length)throw Error(errors.join('\n'));
     end=await state();
     if(end.z>=start.z+distance)break;
     await new Promise(r=>setTimeout(r,180));
    }while(Date.now()<=limit);
    if(end.z<start.z+distance)throw Error('Real player stopped before '+label+': '+JSON.stringify(end));
    console.log(label,end.x,end.z);
    await writeFile(out+'/player-last-position.json',JSON.stringify({start,end,distance:end.z-start.z,stage:label},null,2)+'\n');
   }
  }finally{await p.keyboard.up('w');await p.keyboard.up('Shift');}
  end=await state();
  assert(end.active&&end.z>67&&Math.abs(end.x+36)<2.0);
  await shot('outer-landing');
  await writeFile(out+'/player-receipt.json',JSON.stringify({start,end,spec,distance:end.z-start.z,errors,realInput:['Shift','w']},null,2)+'\n');
 }
}finally{await b.close();}
