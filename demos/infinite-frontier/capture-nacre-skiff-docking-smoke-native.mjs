import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:760,height:430}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,boat:f.nacreCoastSkiff,region:f.region,cells:f.liveChunks,mode:f.travelMode};});
 const d=(a,b)=>Math.hypot(a.p.x-b.p.x,a.p.z-b.p.z);
 const awaitActual=async(pred,ms)=>{
  let q;
  for(let end=Date.now()+ms;Date.now()<end;){
   q=await get();assert(q.cells===121&&q.region==='Nacre Sound'&&!errors.length,JSON.stringify({q,errors}));
   if(pred(q))return q;
   await new Promise(r=>setTimeout(r,200));
  }
  throw Error(JSON.stringify({q,errors}));
 };
 await p.goto(url+'?entry=nacre-boat-west&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const foot=await get();assert(foot.boat.canBoard&&!foot.boat.aboard);
 const pt=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5];});
 await p.mouse.click(...pt);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.keyboard.press('f');const first=await awaitActual(q=>q.boat.aboard,100000);
 let outp;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{outp=await awaitActual(q=>q.boat.aboard&&d(q,first)>79,350000);}
 finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 const jpeg=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');assert(jpeg.length>14000);
 await writeFile(out+'/Nacre-Skiff-Underway-Native.jpg',jpeg);
 let arrived;
 await p.keyboard.down('ArrowDown');
 try{arrived=await awaitActual(q=>q.boat.aboard&&d(q,first)<4.5,410000);}
 finally{await p.keyboard.up('ArrowDown');}
 await awaitActual(q=>q.boat.canMoor===0,100000);await p.keyboard.press('f');
 const onshore=await awaitActual(q=>!q.boat.aboard&&q.mode==='walking'&&q.boat.port===0,100000);
 assert(d(onshore,foot)<.2);
 await writeFile(out+'/docking-smoke.json',JSON.stringify({outbound:d(outp,first),returnLeg:d(arrived,outp),mooredAtSameJetty:true,positionRestored:d(onshore,foot),fullCrossing:false,cells:onshore.cells,errors},null,2)+'\n');
}finally{await b.close();}
