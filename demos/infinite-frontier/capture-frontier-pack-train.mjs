import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {marketLocal} from './frontier-market-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:952,height:536}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=155000)=>{for(let e=Date.now()+t;Date.now()<e;){
  if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,90));
 }throw Error('Pack train did not reach its next route mark.');};
 const shot=async(name)=>{const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.958).split(',')[1]);
  assert(j.length>15000);await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));
 };
 await p.goto(url+'?entry=frontier-exchange-pack&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const a=await state();assert(a.packTrain?.skinnedAnimals===3&&a.packTrain.attachedLoads===3);
 const distant=a.packTrain.first.along;
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel('Graphics detail').selectOption('fast');
 await p.keyboard.down('d');
 try{await wait(async()=>{const q=await state();return Math.hypot(a.player.x-q.player.x,a.player.z-q.player.z)>2.7;},35000);}
 finally{await p.keyboard.up('d');}
 const picture=await wait(async()=>{const q=await state();
  const d=Math.hypot(q.player.x-q.packTrain.first.x,q.player.z-q.packTrain.first.z);
  return d<10.3&&d>5.0?q:null;
 });
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Russet-Freight-Oryx-Near-the-Road');
 await p.getByLabel('Graphics detail').selectOption('fast');
 const end=await wait(async()=>{const q=await state(),v=marketLocal(q.marketExchange.site,q.packTrain.first.x,q.packTrain.first.z).v;return v>5&&v<12?q:null;},200000);
 assert(end.packTrain.first.along<0&&end.packTrain.first.along<distant-65&&errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({actualSideStep:Math.hypot(a.player.x-picture.player.x,a.player.z-picture.player.z),
  nativePackMetres:distant-end.packTrain.first.along,distanceToRoadPortrait:Math.hypot(picture.player.x-picture.packTrain.first.x,picture.player.z-picture.packTrain.first.z),
  deliveredIntoExchange:true,animals:end.packTrain.skinnedAnimals,bonesPerAnimal:end.packTrain.bonesPerAnimal,cargoLoads:end.packTrain.attachedLoads,errors},null,2)+'\n');
}finally{await b.close();}
