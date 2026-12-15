import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {cloudPostRoadPoint,cloudPostRoadSegments} from './cloudroot-vale.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try {
 const p=await b.newPage({viewport:{width:680,height:382}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(fn,ms=105000)=>{for(let end=Date.now()+ms;end>Date.now();){const q=await get();assert(!errors.length,JSON.stringify(errors));if(fn(q))return q;await new Promise(r=>setTimeout(r,150));} throw Error(JSON.stringify({player:(await get()).player,errors}));};
 await p.goto(url+'?entry=cloudroot-post-road&graphics=fast',{waitUntil:'domcontentloaded',timeout:115000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:115000});
 const first=await get();assert(first.region==='Cloudroot Vale'&&first.cloudPostRoad?.millRoadPosts===7&&first.liveChunks===121);
 await p.locator('#walk').press('Enter',{timeout:85000});
 const steer=async goal=>{
  const q=await get(),d=Math.atan2(goal.x-q.player.x,goal.z-q.player.z)-q.player.yaw;
  const turn=Math.atan2(Math.sin(d),Math.cos(d));let left=-turn/.005;
  while(Math.abs(left)>.55){const step=Math.sign(left)*Math.min(Math.abs(left),236);await p.mouse.move(340,192);await p.mouse.down();await p.mouse.move(340+step,192);await p.mouse.up();left-=step;}
 };
 const full=process.env.CLOUD_POST_FULL==='1';
 const points=full?Array.from({length:21},(_,i)=>cloudPostRoadPoint((i+1)/21*cloudPostRoadSegments)): [cloudPostRoadPoint(1)];
 let distance=0,previous=first,finished=first;
 await p.keyboard.down('ShiftLeft');
 try{
  for(let i=0;i<points.length;i++){
   const go=points[i],tol=i===points.length-1?2.4:4.0;await steer(go);
   await p.keyboard.down('ArrowUp');
   try{finished=await wait(q=>q.travelMode==='walking'&&Math.hypot(q.player.x-go.x,q.player.z-go.z)<tol);}
   finally{await p.keyboard.up('ArrowUp');}
   distance+=Math.hypot(finished.player.x-previous.player.x,finished.player.z-previous.player.z);previous=finished;
  }
 } finally{await p.keyboard.up('ShiftLeft');}
 assert(distance>6&&(!full||distance>255&&finished.cloudMill?.nearControl));
 let img='';
 for(let i=0;i<35&&img.length<14000;i++){img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.967).split(',')[1]);if(img.length<14000)await new Promise(r=>setTimeout(r,225));}
 assert(img.length>=14000&&!errors.length,JSON.stringify(errors));
 await writeFile(out+'/Cloudroot-Footpath-to-Willow-Mill.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({localWalkingMetres:distance,fullRoadPlayerTraversal:full,loaded:finished.cloudPostRoad,errors},null,2)+'\n');
}finally{await b.close();}
