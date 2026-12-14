import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:760,height:428},deviceScaleFactor:1}),errs=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 async function waitReady(){
  const until=Date.now()+90000;
  while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
   if(errs.length||Date.now()>until)throw Error(errs.join('\n')||'Bridgewatch did not initialize');
   await new Promise(r=>setTimeout(r,350));
  }
 }
 const read=()=>p.evaluate(()=>window.frontierState());
 const shot=async(name)=>{
  const jpg=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.94).split(',')[1]);
  assert(jpg.length>13500);await writeFile(out+'/'+name+'.jpg',Buffer.from(jpg,'base64'));
 };
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:100000});
 await waitReady();
 const start=await read();assert(start.entry==='Bridgewatch Hollow'&&!start.waystationRecorded&&start.outpost.structures.length===3);
 await shot('bridgewatch-arrival');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 const limit=Date.now()+90000;
 let arrived=start;
 await p.keyboard.down('w');
 try{
  while(Date.now()<limit){
   arrived=await read();
   if(errs.length)throw Error(errs.join('\n'));
   if(arrived.hearthDistance<3.1)break;
   await new Promise(r=>setTimeout(r,175));
  }
 }finally{await p.keyboard.up('w');}
 assert(arrived.hearthDistance<3.1&&arrived.active,JSON.stringify(arrived));
 await p.keyboard.press('e');
 const result=await read();assert(result.waystationRecorded);
 await shot('bridgewatch-hearth');
 await p.reload({waitUntil:'domcontentloaded'});await waitReady();
 const after=await read();assert(after.waystationRecorded&&!after.active);
 assert.deepEqual(errs,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,arrived,result,after,realInputs:['w','e'],localPersistence:true,errs},null,2)+'\n');
}finally{await b.close();}
