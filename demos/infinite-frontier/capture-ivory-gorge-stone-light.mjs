import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1008,height:567}}),errors=[],check=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [site,label] of [['ivory-west-tributary','West-Ravine'],['ivory-sun-rooms','Sun-Rooms']]){
  let first;
  for(const mode of ['legacy','dolomite']){
   await p.goto(url+'?entry='+site+'&graphics=high&ivoryLight='+mode,{waitUntil:'domcontentloaded',timeout:125000});
   await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
   await p.waitForFunction(mode=>mode==='dolomite'?window.frontierState().weather==='dolomite':window.frontierState().weather!=='dolomite',mode,{timeout:90000});
   const q=await p.evaluate(()=>window.frontierState()),{player}=q;
   if(!first)first=player;else assert.deepEqual(player,first);
   let j='';
   for(let n=0;n<24&&j.length<14000;n++){
    j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.958).split(',')[1]);
    if(j.length<14000)await new Promise(r=>setTimeout(r,215));
   }
   assert(j.length>=14000&&errors.length===0&&q.liveChunks===121);
   await writeFile(out+'/Ivory-'+label+'-'+mode+'.jpg',Buffer.from(j,'base64'));
   check.push({site,mode,weather:q.weather,nativePose:true});
  }
 }
 await writeFile(out+'/receipt.json',JSON.stringify({check,errors},null,2)+'\n');
}finally{await b.close();}
