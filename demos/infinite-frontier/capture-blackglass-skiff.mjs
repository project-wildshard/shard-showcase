import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await browser.newPage({viewport:{width:1000,height:562}}),err=[];
 p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error')err.push(m.text());});
 await p.goto(url+'?entry=blackglass-pier',{waitUntil:'domcontentloaded',timeout:120000});
 for(const t=Date.now()+120000;!await p.evaluate(()=>document.documentElement.dataset.ready==='true');){
  if(err.length||Date.now()>t)throw Error(err.join('\n')||'Dock scene did not initialize.');
  await new Promise(r=>setTimeout(r,220));
 }
 const state=()=>p.evaluate(()=>window.frontierState());
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.93).split(',')[1]);assert(f.length>12000);
  await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 const start=await state();
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('f');assert((await state()).travelMode==='walking');
 await shot('Blackglass-Quay-Arrival');
 await p.keyboard.down('w');
 let near;
 try{
  for(const t=Date.now()+135000;Date.now()<t;){
   near=await state();if(near.boatCanBoard)break;
   if(err.length)throw Error(err.join('\n'));
   await new Promise(r=>setTimeout(r,170));
  }
 }finally{await p.keyboard.up('w');}
 assert(near.boatCanBoard);
 await p.keyboard.press('f');
 const board=await state();
 assert.equal(board.travelMode,'skiff');
 await shot('Blackglass-Skiff-at-Mooring');
 // Also verify the immediate disembark and reboard path without resetting.
 await p.keyboard.press('f');assert((await state()).travelMode==='walking');
 await p.keyboard.press('f');assert((await state()).travelMode==='skiff');
 const samples=[];
 await p.keyboard.down('Shift');await p.keyboard.down('w');
 let q=board,dist=0;
 try{
  for(const t=Date.now()+315000;Date.now()<t;){
   q=await state();dist=Math.hypot(q.player.x-board.player.x,q.player.z-board.player.z);
   if(err.length)throw Error(err.join('\n'));
   if(dist>samples.length*45+6){
    await shot('sail-'+String(samples.length).padStart(3,'0'));
    samples.push({distance:dist,x:q.player.x,z:q.player.z,waterline:q.player.y});
    console.log('Boat passed',Math.round(dist),'m',q.liveChunks,'chunks');
   }
   if(dist>455)break;
   await new Promise(r=>setTimeout(r,190));
  }
 }finally{await p.keyboard.up('w');await p.keyboard.up('Shift');}
 assert(dist>455&&q.liveChunks===121&&q.disposed>0&&q.travelMode==='skiff');
 await p.keyboard.press('f');assert((await state()).travelMode==='skiff','Do not permit exiting in open water.');
 assert.deepEqual(err,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({distance:dist,start,near,board,end:q,samples,keys:['w','f','f','f','Shift+w','f'],err},null,2)+'\n');
}finally{await browser.close();}
