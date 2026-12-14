import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1010,height:568}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=120000)=>{for(let e=Date.now()+t;Date.now()<e;){
  if(errors.length)throw Error(errors.join('; '));const q=await get();if(f(q))return q;await new Promise(r=>setTimeout(r,71));
 }throw Error('Mangrove scene did not reach capture state');};
 const photo=async name=>{
  for(let i=0;i<24;i++){
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.958).split(',')[1]);
   if(j.length>16000){await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));return;}
   await new Promise(r=>setTimeout(r,215));
  }
  throw Error('Mangrove scene did not present a frame');
 };
 await p.goto(url+'?entry=saltglass-trade-pier&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const a=await wait(q=>q.saltglassDepthShading>.99&&q.saltglassMangroves?.detailed>0);
 assert(a.saltglassMangroves.trees===860&&a.saltglassMangroves.roots===4300);
 await photo('Saltglass-Mangrove-Island-From-Trade-Pier');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();await p.keyboard.press('g');
 await p.getByLabel('Graphics detail').selectOption('fast');await p.keyboard.down('Space');await p.keyboard.down('w');
 let h;
 try{h=await wait(q=>q.travelMode==='survey sail'&&q.player.y>175&&q.airTravelBudget&&q.saltglassMangroves?.detailed===0);}finally{await p.keyboard.up('Space');await p.keyboard.up('w');}
 await p.mouse.move(505,270);await p.mouse.down();await p.mouse.move(548,417);await p.mouse.up();
 await p.getByLabel('Graphics detail').selectOption('high');await photo('Saltglass-Mangrove-Belts-Native-Sail');
 assert(h.liveChunks===121&&errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({trees:a.saltglassMangroves.trees,closeClusters:a.saltglassMangroves.detailed,flightClusters:h.saltglassMangroves.detailed,keyboardFlightAltitude:h.player.y,errors},null,2)+'\n');
}finally{await b.close();}
