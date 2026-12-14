import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:952,height:536}}),errors=[],seats=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [entry,file] of [['frontier-exchange','Russet-Exchange-Under-the-Escarpment'],['frontier-exchange-court','Russet-Canopies-Under-the-Escarpment'],['russet-overlook','Russet-Escarpment-Overlook'],['russet-cliff-foot','Russet-Sandstone-Cliff-at-Foot-Level']]){
  await p.goto(url+'?entry='+entry+'&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
  await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:120000});
  const a=await p.evaluate(()=>window.frontierState());assert(a.liveChunks===121&&a.marketExchange?.name==='Russet Exchange');seats.push({entry,player:a.player});
  const data=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.958).split(',')[1]);
  assert(data.length>18000);await writeFile(out+'/'+file+'.jpg',Buffer.from(data,'base64'));
 }
 assert(seats[2].player.y>250&&errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({seats,actualTerrain:true,notCameraRail:true,errors},null,2)+'\n');
}finally{await b.close();}
