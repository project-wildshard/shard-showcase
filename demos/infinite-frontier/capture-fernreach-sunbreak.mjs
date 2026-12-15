import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1150,height:648}}),errors=[],phase=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 for(const [style,title] of [['plain','Fernreach-Plain-Day'],['wet','Fernreach-Wet-Sunbreak']]){
  await p.goto(url+`?entry=fernreach-lower-rapid&graphics=high&fern-sky=${style}`,{waitUntil:'domcontentloaded',timeout:125000});
  await p.waitForFunction(mode=>document.documentElement.dataset.ready==='true'&&((window.frontierState().weather==='fernbreak')===mode),style==='wet',{timeout:125000});
  const a=await get();assert(a.fernreachWhitewater?.sprayLayers===24&&a.fernreachSedges?.patches>2450&&a.liveChunks===121);
  let img='';
  for(let i=0;i<25&&img.length<21000;i++){
   img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.962).split(',')[1]);
   if(img.length<21000)await new Promise(x=>setTimeout(x,240));
  }
  assert(img.length>21000&&errors.length===0);await writeFile(out+'/'+title+'.jpg',Buffer.from(img,'base64'));
  phase.push({camera:a.player,sky:a.weather,spray:a.fernreachWhitewater.sprayLayers});
 }
 assert.deepEqual(phase[0].camera,phase[1].camera);
 await writeFile(out+'/receipt.json',JSON.stringify({phase,errors},null,2)+'\n');
}finally{await b.close();}
