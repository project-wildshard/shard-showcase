import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:960,height:540}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 await p.goto(url+'?entry=cloudroot-bridge-riverside&graphics=fast',{waitUntil:'commit',timeout:115000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:315000});
 const q=await get();assert(q.region==='Cloudroot Vale'&&q.cloudrootTerrainMaterial==='stonebrook-loam-v1'&&q.cloudBridge?.bridgeSetts===390&&q.formations.cloudSchist>=12,q.formations.cloudSchist);
 let img='';
 for(let i=0;i<39&&img.length<28000;i++){img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]);if(img.length<28000)await new Promise(r=>setTimeout(r,200));}
 assert(img.length>=28000&&!errors.length,JSON.stringify(errors));
 await writeFile(out+'/Cloudroot-Stonebrook-Loam-and-Moss-Native.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({bridge:q.cloudBridge,schist:q.formations.cloudSchist,where:q.player,material:q.cloudrootTerrainMaterial,errors},null,2)+'\n');
}finally{await b.close();}
