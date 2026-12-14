import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1280,height:720}}),errs=[],stills=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 // The signal was already tested with real interaction; this weather
 // comparison starts with an existing lit signal in local storage.
 await p.addInitScript(()=>localStorage.setItem('wildshard-blackglass-signal','1'));
 for(const [name,entry,light] of [
  ['Blackglass-Signal-Dusk','blackglass-signal-vista','late'],
  ['Blackglass-Signal-Day','blackglass-signal-vista','day'],
  ['Blackglass-Pier-Dusk','blackglass-pier','late'],
  ['Sunken-Teeth-Dusk','blackglass-rim','late'],
 ]){
  await p.goto(url+'?entry='+entry+'&light='+light,{waitUntil:'domcontentloaded',timeout:120000});
  for(const dl=Date.now()+120000;!await p.evaluate(()=>document.documentElement.dataset.ready==='true');){
   if(Date.now()>dl||errs.length)throw Error(errs.join('\n')||'Coast scene startup expired');
   await new Promise(r=>setTimeout(r,230));
  }
  const r=await p.evaluate(()=>({q:window.frontierState(),f:document.querySelector('canvas').toDataURL('image/jpeg',.95).split(',')[1]}));
  assert(r.q.saltMeadow.reduce((a,b)=>a+b)>180&&r.q.liveChunks===121&&r.f.length>14000&&r.q.region==='Blackglass Coast');
  await writeFile(out+'/'+name+'.jpg',Buffer.from(r.f,'base64'));stills.push({name,entry,light,...r.q});
 }
 assert.deepEqual(errs,[]);
 assert.deepEqual(stills[0].player,stills[1].player);
 await writeFile(out+'/receipt.json',JSON.stringify({stills,errs,controlledSameCameraDayAndDusk:true},null,2)+'\n');
}finally{await b.close();}
