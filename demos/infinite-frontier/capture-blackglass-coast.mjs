import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1000,height:562},deviceScaleFactor:1}),errs=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 const proofs=[];
 for(const seat of ['blackglass-overlook','blackglass-rim','blackglass-landing']){
  await p.goto(url+'?entry='+seat,{waitUntil:'domcontentloaded',timeout:120000});
  for(const dl=Date.now()+120000;!await p.evaluate(()=>document.documentElement.dataset.ready==='true');){
   if(Date.now()>dl||errs.length)throw Error(errs.join('\n')||'Coast scene startup expired');
   await new Promise(r=>setTimeout(r,300));
  }
  const r=await p.evaluate(()=>({q:window.frontierState(),f:document.querySelector('canvas').toDataURL('image/jpeg',.93).split(',')[1]}));
  assert(r.q.region==='Blackglass Coast'&&r.q.liveChunks===121&&r.f.length>10000);
  await writeFile(out+'/'+seat+'-coast.jpg',Buffer.from(r.f,'base64'));proofs.push(r.q);
 }
 await p.goto(url+'?entry=blackglass-overlook',{waitUntil:'domcontentloaded',timeout:120000});
 for(const dl=Date.now()+120000;!await p.evaluate(()=>document.documentElement.dataset.ready==='true');){
  if(Date.now()>dl||errs.length)throw Error(errs.join('\n')||'Coast sail scene startup expired');
  await new Promise(r=>setTimeout(r,300));
 }
 const state=()=>p.evaluate(()=>window.frontierState());
 const origin=await state();
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('g');
 assert((await state()).travelMode==='survey sail');
 for(const key of ['Shift','w','Space'])await p.keyboard.down(key);
 const samples=[];
 let end=origin,climbing=true,dist=0;
 try{
  for(const t=Date.now()+220000;Date.now()<t;){
   if(errs.length)throw Error(errs.join('\n'));
   end=await state();
   dist=Math.hypot(end.player.x-origin.player.x,end.player.z-origin.player.z);
   if(climbing&&end.player.y>250){await p.keyboard.up('Space');climbing=false;}
   if(dist>samples.length*100+38){
    const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.93).split(',')[1]);
    await writeFile(out+'/fly-'+String(samples.length).padStart(3,'0')+'.jpg',Buffer.from(f,'base64'));
    samples.push({distance:dist,state:end.player});
   }
   if(dist>1040)break;
   await new Promise(r=>setTimeout(r,140));
  }
 }finally{for(const key of ['Shift','w','Space'])await p.keyboard.up(key);}
 assert(dist>1040&&end.disposed>0&&end.liveChunks===121&&end.region==='Blackglass Coast');
 assert.deepEqual(errs,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({proofs,sail:{distance:dist,origin,end,samples,keys:["g","Shift","w","Space"]},errs,capture:"native"},null,2)+'\n');
}finally{await b.close();}
