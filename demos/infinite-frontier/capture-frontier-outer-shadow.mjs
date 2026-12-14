import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:952,height:536}}),errors=[],ys=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const ready=()=>p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:120000});
 const shot=async(name)=>{const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.958).split(',')[1]);
  assert(j.length>14000);await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));
 };
 for(const [name,options] of [
  ['Old-Far-Light','&shadows=legacy&russetLight=neutral'],
  ['Corrected-Shadow-Center','&russetLight=neutral'],
  ['Russet-Side-Light','']
 ]){
  await p.goto(url+'?entry=frontier-exchange&graphics=high'+options,{waitUntil:'domcontentloaded',timeout:125000});
  await ready();const a=await state();ys.push(a);
  assert(a.liveChunks===121);
  const sky=await p.evaluate(()=>{
   const g=document.querySelector('canvas'),c=document.createElement('canvas');c.width=g.width;c.height=g.height;
   const x=c.getContext('2d');x.drawImage(g,0,0);return [...x.getImageData(g.width*.5,g.height*.036,1,1).data].slice(0,3);
  });
  assert(sky.some(v=>v>28),name+' has black daylight sky: '+sky);
  await shot(name);
 }
 assert.deepEqual(ys[0].player,ys[1].player);assert.deepEqual(ys[1].player,ys[2].player);
 assert(ys[0].shadowAnchor.distance>86000&&ys[1].shadowAnchor.distance<34&&ys[2].weather==='russet');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel('Graphics detail').selectOption('fast');await p.keyboard.down('w');
 let a;
 try{
  await p.waitForFunction(k=>{const s=window.frontierState();return s.shadowAnchor.key!==k&&s.marketExchange.relative.v>0;},ys[2].shadowAnchor.key,{timeout:120000});
  a=await state();
 }finally{await p.keyboard.up('w');}
 assert(a.shadowAnchor.distance<34&&a.marketExchange.recorded&&a.travelMode==='walking'&&errors.length===0);
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Russet-Under-the-Canopies-in-Side-Light');
 await writeFile(out+'/receipt.json',JSON.stringify({matchedPose:true,oldAnchor:ys[0].shadowAnchor,newAnchor:ys[1].shadowAnchor,
  afterActualWalk:a.shadowAnchor,walkMetres:Math.hypot(a.player.x-ys[2].player.x,a.player.z-ys[2].player.z),weather:ys[2].weather,errors},null,2)+'\n');
}finally{await b.close();}
