import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try {
 const p=await b.newPage({viewport:{width:600,height:338}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 await p.goto(url+'?entry=cloudroot-stonebrook&graphics=fast',{waitUntil:'commit',timeout:115000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:265000});
 const first=await get();
 assert((first.region==='Cloudroot Vale'&&first.weather==='cloudroot'&&first.cloudFernBanks?.cloudrootFernPlants>680)&&first.liveChunks===121,JSON.stringify({region:first.region,errors}));
 // Native pointer at the actual button center, without waiting for the
 // compositor to declare the playing canvas a stable element.
 const toggle=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return {x:r.x+r.width*.5,y:r.y+r.height*.5};});
 await p.mouse.click(toggle.x,toggle.y);
 await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:125000});

 const wait=async(fn,ms=160000)=>{
   for(let e=Date.now()+ms;e>Date.now();){
    const q=await get();assert(!errors.length,JSON.stringify(errors));if(fn(q))return q;
    await new Promise(r=>setTimeout(r,125));
   }
   throw Error(JSON.stringify({where:(await get()).player,active:(await get()).active,errors}));
 };
 let end;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{end=await wait(q=>q.travelMode==='walking'&&Math.hypot(q.player.x-first.player.x,q.player.z-first.player.z)>=8&&(true));}
 finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 const length=Math.hypot(end.player.x-first.player.x,end.player.z-first.player.z);

 let img='';
 for(let i=0;i<26&&img.length<16000;i++){img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.965).split(',')[1]);if(img.length<16000)await new Promise(r=>setTimeout(r,180));}
 assert(img.length>=16000&&!errors.length,JSON.stringify(errors));
 await writeFile(out+'/Cloudroot-Organic-Leaf-Silhouettes-Native.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({localWalkingMetres:length,loaded:{weather:end.weather,ferns:end.cloudFernBanks},errors},null,2)+'\n');
}finally{await b.close();}
