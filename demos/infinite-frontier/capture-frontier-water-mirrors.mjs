import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:826,height:466}}),errors=[],pairs=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=105000)=>{
  for(let end=Date.now()+t;Date.now()<end;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,133));
  }throw Error('Selected water mirror test did not render.');
 };
 async function shot(name){
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
  assert(f.length>16000);await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 }
 for(const place of ['reedwater-cypress-waterline','ochre-fold-basin']){
  const points=[];
  for(const mode of ['legacy','mirrored']){
   await p.goto(url+'?entry='+place+'&graphics=high&mirror='+mode,{waitUntil:'domcontentloaded',timeout:125000});
   await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
   const q=await wait(async()=>{const s=await state();return s.waterMirror.active===(mode==='mirrored')?s:null;});
   assert(q.liveChunks===121);
   if(mode==='mirrored')assert(q.waterMirror.passes>=1&&q.waterMirror.resolution[0]===448);
   await shot(place+'-'+mode);points.push(q.player);
  }
  assert.deepEqual(points[0],points[1]);pairs.push({place,identicalPose:true});
 }
 await p.getByLabel('Graphics detail').selectOption('fast');
 const fast=await wait(async()=>{const q=await state();return !q.waterMirror.active?q:null;});
 assert.equal(fast.liveChunks,121);
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({pairs,fastDisablesMirror:true,liveChunks:121,errors},null,2)+'\n');
}finally{await b.close();}
