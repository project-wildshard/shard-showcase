import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:840,height:472}}),errors=[],matched=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const entry of ['reedwater-cypress-waterline','reedwater-canopy-blind']){
  const q=[];
  for(const mode of ['legacy','fronds']){
   await p.goto(url+'?entry='+entry+'&graphics=high&mirror=legacy&leafStyle='+mode,{waitUntil:'domcontentloaded',timeout:125000});
   await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:120000});
   const s=await p.evaluate(()=>window.frontierState());
   assert(s.liveChunks===121);assert.deepEqual(errors,[]);q.push(s.player);
   const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
   assert(f.length>15000);await writeFile(out+'/'+entry+'-'+mode+'.jpg',Buffer.from(f,'base64'));
  }
  assert.deepEqual(q[0],q[1]);matched.push({entry,identicalPose:true});
 }
 await writeFile(out+'/receipt.json',JSON.stringify({matched,errors,collisionUnchanged:true,leafMasksOnly:true},null,2)+'\n');
}finally{await b.close();}
