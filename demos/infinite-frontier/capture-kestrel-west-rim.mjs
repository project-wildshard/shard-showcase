import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:960,height:540}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 await p.goto(url+'?entry=kestrel-west-rim&horizon=wide&graphics=fast',{waitUntil:'commit',timeout:115000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:315000});
 const q=await get();assert(q.region==='Kestrel Gates'&&q.player.y>420&&q.liveChunks===121,q.player.y);
 let img='';
 for(let i=0;i<39&&img.length<28000;i++){img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]);if(img.length<28000)await new Promise(r=>setTimeout(r,200));}
 assert(img.length>=28000&&!errors.length,JSON.stringify(errors));
 await writeFile(out+'/Kestrel-West-Rim-Panorama-Native.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({region:q.region,altitude:q.player.y,liveChunks:q.liveChunks,where:q.player,errors},null,2)+'\n');
}finally{await b.close();}
