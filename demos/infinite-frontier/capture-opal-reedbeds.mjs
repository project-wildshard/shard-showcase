import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1000,height:562}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 await p.goto(url+'?entry=opal-swim&graphics=fast',{waitUntil:'commit',timeout:115000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:295000});
 const start=await get();
 assert(start.region==='Opal Terraces'&&start.opalLakes?.opalPools===7&&start.opalCypress?.opalCypresses>500&&start.opalSurfaceRevision==='pitted-chalk-and-gravel'&&start.opalCypress?.opalCypressNeedlePixels>2100&&start.opalReedBeds?.opalReedClumps>2500&&start.liveChunks===121,JSON.stringify({region:start.region,errors}));
 const q0=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return [a.x+a.width*.5,a.y+a.height*.5]});
 await p.mouse.click(...q0);
 await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:115000});
 let end;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let t=Date.now()+175000;t>Date.now();){
   const q=await get(),d=Math.hypot(q.player.x-start.player.x,q.player.z-start.player.z);
   assert(!errors.length,JSON.stringify(errors));if(q.travelMode==='walking'&&q.region==='Opal Terraces'&&q.opalLakes?.opalPoolsLive>=3&&q.opalReedBeds?.opalReedBedsLive>=1&&d>35){end=q;break;}await new Promise(r=>setTimeout(r,200));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 assert(end);
 let img='';
 for(let i=0;i<40&&img.length<24000;i++){img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.970).split(',')[1]);if(img.length<24000)await new Promise(r=>setTimeout(r,230));}
 assert(img.length>=24000&&!errors.length);
 await writeFile(out+'/Opal-Wind-Ruffled-Reed-Banks-Native.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({localWalkingMetres:Math.hypot(end.player.x-start.player.x,end.player.z-start.player.z),region:end.region,cells:end.liveChunks,pools:end.opalLakes,cypress:end.opalCypress,surface:end.opalSurfaceRevision,reeds:end.opalReedBeds,errors},null,2)+'\n');
}finally{await b.close();}
