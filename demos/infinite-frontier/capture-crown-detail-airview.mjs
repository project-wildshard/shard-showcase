import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try {
 const p=await b.newPage({viewport:{width:1080,height:608}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 await p.goto(url+'?entry=arc-crown-north-rim&graphics=fast',{waitUntil:'domcontentloaded',timeout:115000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:115000});
 const start=await get();assert(start.region==='Crown Cirque'&&start.player.y>860);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('g');await p.keyboard.down('Space');await p.keyboard.down('ArrowUp');
 let end;
 try {
  for(let stop=Date.now()+165000;Date.now()<stop;){
   const q=await get(),a=q.player,advance=Math.hypot(a.x-start.player.x,a.z-start.player.z);
   assert(q.travelMode==='survey sail'&&q.liveChunks===121&&q.horizon.crownDetail&&q.horizon.triangles>14000&&!errors.length,JSON.stringify(errors));
   if(a.y>945&&advance>85){end=q;break;}await new Promise(r=>setTimeout(r,200));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('Space');}
 assert(end);
 await p.mouse.move(540,304);await p.mouse.down();await p.mouse.move(540,354);await p.mouse.up();
 await p.getByLabel('Graphics detail').selectOption('high');
 let img='';
 for(let i=0;i<38;i++){
  const q=await get();assert(!errors.length,JSON.stringify(errors));
  if(q.player.pitch<-.32){img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]);if(img.length>26000)break;}
  await new Promise(r=>setTimeout(r,230));
 }
 assert(img.length>26000);
 await writeFile(out+'/Crown-Cirque-Extended-Terrain-Panorama.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({launchAltitude:start.player.y,airAltitude:end.player.y,airAdvance:Math.hypot(end.player.x-start.player.x,end.player.z-start.player.z),errors},null,2)+'\n');
}finally{await b.close();}
