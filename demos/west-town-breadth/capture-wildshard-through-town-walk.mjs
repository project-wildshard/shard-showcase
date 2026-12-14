import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await browser.newPage({viewport:{width:760,height:428}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const ready=Date.now()+550000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>ready)throw Error(errors.join('\n')||'Through town preview is not ready');
  await new Promise(r=>setTimeout(r,450));
 }
 const state=()=>p.evaluate(()=>window.wildshardThroughTown.getState());
 const before=await state(),proof=await p.evaluate(()=>window.wildshardThroughTownProof());
 assert(!before.active&&proof.userControlled&&proof.nativeSceneFloors&&proof.originalMeshes>20);
 await p.getByRole('button',{name:'Walk across Wildshard',exact:true}).click();
 async function pressUntil(k,test){
  const deadline=Date.now()+45000;await p.keyboard.down(k);
  try{
   while(Date.now()<deadline){
    if(errors.length)throw Error(errors.join('\n'));
    const s=await state();if(test(s))return s;await new Promise(r=>setTimeout(r,300));
   }
  }finally{await p.keyboard.up(k);}
  throw Error('Movement did not respond to '+k);
 }
 const east=await pressUntil('w',s=>s.x>before.x+2);
 const lateral=await pressUntil('d',s=>s.z>east.z+.62);
 // Compare the turn against the state after real browser keyup and a few
 // settled frames, not the first sample with a strafe still in progress.
 let still=await state();
 for(let i=0;i<30;i++){
  await new Promise(r=>setTimeout(r,330));
  const last=await state(), stable=Math.hypot(last.x-still.x,last.z-still.z)<.0001;
  still=last;
  if(stable&&i>=1)break;
 }
 const turn=await pressUntil('ArrowLeft',s=>s.yaw>still.yaw+.24);
 assert(Math.abs(turn.x-still.x)<.065&&Math.abs(turn.z-still.z)<.065,
  JSON.stringify({lateral,settledBeforeTurn:still,turn}));
 await p.evaluate(()=>[...document.querySelectorAll('button')].find(e=>e.getAttribute('aria-label')==='Exit walk').click());
 assert(!(await state()).active);assert.deepEqual(errors,[]);
 const receipt={before,east,lateral,settledBeforeTurn:still,turn,proof,heldActualBrowserKeys:true,wholeRouteManuallyWalked:false,errors};
 await writeFile(out+'/receipt.json',JSON.stringify(receipt,null,2)+String.fromCharCode(10));
 // Some software WebGL compositors hold the screenshot/readback after
 // keyboard input. Keep the measured input proof independent of readback.
 if(process.env.WILDSHARD_PIXELS==='1'){
  const {jpg,view}=await p.evaluate(()=>{
   const view=window.wildshardThroughTownFrame();
   return {view,jpg:document.querySelector('canvas').toDataURL('image/jpeg',.89).split(',')[1]};
  });
  assert(jpg.length>15000&&view.state.yaw>=turn.yaw,'Expected synchronized preview pixels after key input');
  await writeFile(out+'/after-real-input.jpg',Buffer.from(jpg,'base64'));
  await writeFile(out+'/camera-at-measured-player-state.json',JSON.stringify(view,null,2)+String.fromCharCode(10));
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close();}
