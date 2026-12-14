import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {ivoryGorgeSeat} from './ivory-gorge-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1056,height:594}}),errors=[],captures=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [side,v,offset] of [['west',-490,19],['east',280,-17]]){
  await p.goto(url+'?entry=ivory-'+side+'-tributary&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
  await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
  const q=await p.evaluate(()=>window.frontierState()),expected=ivoryGorgeSeat(v,offset);
  assert(q.formations.ivoryTalus>10&&q.liveChunks===121&&Math.hypot(q.player.x-expected.x,q.player.z-expected.z)<.1&&errors.length===0);
  let jpg='';
  for(let n=0;n<24&&jpg.length<=16000;n++){
   jpg=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.959).split(',')[1]);
   if(jpg.length<=16000)await new Promise(r=>setTimeout(r,215));
  }
  assert(jpg.length>16000);await writeFile(out+'/Ivory-'+side+'-talus-native.jpg',Buffer.from(jpg,'base64'));
  captures.push({side,drawingBuffer:q.graphics.drawingBuffer,liveChunks:q.liveChunks,nativeCamera:true,visibleTalus:q.formations.ivoryTalus});
 }
 await writeFile(out+'/receipt.json',JSON.stringify({captures,errors},null,2)+'\n');
}finally{await b.close();}
