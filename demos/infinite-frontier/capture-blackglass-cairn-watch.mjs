import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {atCairnMark,cairnLocal,cairnPort} from './blackglass-cairn-route.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:770,height:434},deviceScaleFactor:1}),errs=[],flight=[],shore=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,ms=120000)=>{
  for(const dl=Date.now()+ms;Date.now()<dl;){
   if(errs.length)throw Error(errs.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,156));
  }throw Error('Expected Cairn Watch state did not arrive.');
 };
 const open=async entry=>{
  await p.goto(url+'?entry='+entry,{waitUntil:'domcontentloaded',timeout:120000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 };
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.96).split(',')[1]);assert(f.length>16000);
  await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 await open('blackglass-pier');
 const start=await state();
 assert(!start.dockedAtCairn&&!start.cairnRecorded);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('w');
 try{await wait(async()=>(await state()).boatCanBoard,75000);}
 finally{await p.keyboard.up('w');}
 await p.keyboard.press('f');const boarded=await state();assert.equal(boarded.travelMode,'skiff');
 await shot('Cairn-Crossing-Departure');
 for(const k of ['Shift','w'])await p.keyboard.down(k);
 try{await wait(async()=>{
  const q=await state(),s=cairnLocal(q.player.x,q.player.z).s;
  if(s>=flight.length*80+10){await shot('cross-'+String(flight.length).padStart(3,'0'));flight.push({s,p:q.player});console.log('Cairn crossing',Math.round(s)+' m');}
  return s>=690.8;
 },470000);}finally{for(const k of ['w','Shift'])await p.keyboard.up(k);}
 const dock=await wait(async()=>{const s=await state();return s.cairnMoorable?s:null;},95000);
 const span=Math.hypot(dock.player.x-boarded.player.x,dock.player.z-boarded.player.z);
 assert(span>695&&span<710);
 await shot('Cairn-Crossing-Mooring');
 await p.keyboard.press('f');const foot=await state();
 assert(foot.dockedAtCairn&&foot.travelMode==='walking'&&foot.cairn.planks>175);
 assert(Math.hypot(foot.player.x-cairnPort.x,foot.player.z-cairnPort.z)<4);
 await p.keyboard.down('w');
 let top=foot;
 try{await wait(async()=>{
  top=await state();const k=cairnLocal(top.player.x,top.player.z).s;
  if(k>shore.length*9+706){await shot('shore-'+String(shore.length).padStart(3,'0'));shore.push({k,p:top.player});}
  return atCairnMark(top.player.x,top.player.z,top.player.y);
 },150000);}finally{await p.keyboard.up('w');}
 await p.keyboard.press('e');const reached=await state();
 assert(reached.cairnRecorded&&reached.liveChunks===121&&!reached.boatCanBoard);
 await shot('Cairn-Watch-Arrival');
 await open('cairn-watch-vista');assert((await state()).cairnRecorded);
 await shot('Cairn-Watch-Overlook');
 assert.deepEqual(errs,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,boarded,dock,foot,reached,span,shoreWalk:Math.hypot(foot.player.x-top.player.x,foot.player.z-top.player.z),
  gainedElevation:top.player.y-foot.player.y,flight,shore,noPositionTeleport:true,realKeys:['w','f','Shift+w','f','w','e'],errs},null,2)+'\n');
}finally{await b.close();}
