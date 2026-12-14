import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(fn,ms=90000)=>{
  for(const deadline=Date.now()+ms;Date.now()<deadline;){
   if(errors.length)throw Error(errors.join('\n'));const q=await fn();if(q)return q;await new Promise(r=>setTimeout(r,145));
  }throw Error('Phone viewport state did not arrive.');
 };
 const open=async()=>{
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 };
 await open();
 const start=await state();
 assert(start.liveChunks===121&&start.graphics.mode==='auto'&&start.graphics.pixelRatio<=1.08);
 const picker=p.getByRole('combobox',{name:'Graphics detail'});
 await picker.selectOption('high');
 const high=await wait(async()=>{const q=await state();return q.graphics.mode==='high'?q:null;});
 assert.equal(high.graphics.pixelRatio,1.5);
 await picker.selectOption('fast');
 const fast=await wait(async()=>{const q=await state();return q.graphics.mode==='fast'?q:null;});
 assert(fast.graphics.pixelRatio<.75&&fast.graphics.shadowSide===512);
 assert(fast.graphics.drawingBuffer[0]<high.graphics.drawingBuffer[0]*0.60);
 for(const q of [high,fast])assert.deepEqual(q.player,start.player);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).tap();
 const forward=p.locator('button[data-k="KeyW"]'),box=await forward.boundingBox();
 assert(box&&box.width>30&&box.height>=40);
 const cdp=await p.context().newCDPSession(p);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2,id:3}]});
 let walked;
 try{walked=await wait(async()=>{const q=await state();
  return Math.hypot(q.player.x-fast.player.x,q.player.z-fast.player.z)>3.2?q:null;
 },35000);}finally{await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 assert(walked.liveChunks===121&&walked.graphics.mode==='fast');
 assert(await p.evaluate(()=>innerWidth===390&&document.documentElement.scrollWidth===390));
 await p.screenshot({path:out+'/Wildshard-Phone-Viewport.jpg',type:'jpeg',quality:94,timeout:95000});
 await open();
 const after=await state();
 assert(after.graphics.mode==='fast'&&after.liveChunks===121);
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,high,fast,walked,after,errors,
  touchDisplacement:Math.hypot(walked.player.x-fast.player.x,walked.player.z-fast.player.z),
  emulation:'Chromium touch emulation, 390 × 844 CSS pixels, DPR 3; not a physical phone or a performance benchmark'},null,2)+'\n');
}finally{await b.close();}
