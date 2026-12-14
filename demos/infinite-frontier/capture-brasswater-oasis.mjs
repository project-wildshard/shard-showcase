import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {WATER} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:890,height:500},deviceScaleFactor:1}),errors=[],rows=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(fn,ms=120000)=>{
  for(const until=Date.now()+ms;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));
   const q=await fn();if(q)return q;await new Promise(r=>setTimeout(r,151));
  }throw Error('Brasswater route did not reach its checkpoint.');
 };
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
  assert(f.length>24000);await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 const open=async seat=>{
  await p.goto(url+'?entry='+seat,{waitUntil:'domcontentloaded',timeout:115000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 };
 await open('brasswater-bank');
 const start=await state();
 assert(start.region==='Brasswater Oasis'&&start.brasswaterPalms>115&&start.player.y>WATER);
 await shot('Brasswater-Bank');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 for(const k of ['Shift','w'])await p.keyboard.down(k);
 let end,dist=0;
 try{
  await wait(async()=>{
   end=await state();dist=Math.hypot(end.player.x-start.player.x,end.player.z-start.player.z);
   assert(end.player.y>WATER+.15);
   if(dist>=rows.length*17+3){await shot('walk-'+String(rows.length).padStart(2,'0'));rows.push({dist,player:end.player});}
   return dist>90.0;
  },190000);
 }finally{for(const k of ['w','Shift'])await p.keyboard.up(k);}
 assert(end.region==='Brasswater Oasis'&&end.liveChunks===121);
 await shot('Brasswater-Bank-Lower');
 await open('brasswater-shore');await shot('Brasswater-Looking-Across');
 await open('brasswater-ridge');await shot('Brasswater-From-the-Ridge');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,end,dist,rows,errors,realInput:['Shift+w']},null,2)+'\n');
}finally{await b.close();}
