import {chromium} from 'playwright';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const [url,out]=process.argv.slice(2);
const pinsPath=JSON.parse(await readFile(new URL('./pins.json',import.meta.url),'utf8'));
for(const [file,sha] of Object.entries(pinsPath)){
 const rel=file.startsWith('../../')?'':'../../public/assets/wildshard-art/';
 const bytes=await readFile(new URL(rel+file,import.meta.url));
 if(createHash('sha256').update(bytes).digest('hex')!==sha)throw Error('Donor hash mismatch: '+file);
}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY||undefined,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS||'[]')});
const shots={},pins=pinsPath;
try{
 await mkdir(out,{recursive:true});
 for(const [size,width,height] of [['desktop',1320,800],['portrait',402,874]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1}), errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.warn(e.message)});
  page.on('response',r=>{if(r.status()>=400)console.warn(r.status(),r.url())});
  for(const shot of ['approach','detail','wide',...(size==='desktop'?['before']:[])]){
   const u=new URL(url);u.searchParams.set('view',shot==='before'?'approach':shot);if(shot==='before')u.searchParams.set('before','1');
   await page.goto(u.href);await page.waitForFunction(()=>document.documentElement.dataset.ready==='true',null,{timeout:20000});
   if(errors.length)throw Error(errors.join('; '));
   await page.screenshot({path:out+'/'+shot+'-'+size+'.png'});
   shots[shot+'-'+size]=await page.evaluate(()=>window.study);
   if(size==='desktop'&&shot==='detail'){
    const flow=[]; const clip={x:448,y:176,width:424,height:492};
    await mkdir(out+'/flow',{recursive:true});
    for(let i=0;i<=16;i++){
     await page.evaluate(t=>window.drawWashPhase(t),i/10);
     const b=await page.screenshot({clip});
     flow.push(createHash('sha256').update(b).digest('hex'));
     if(i<16)await writeFile(out+'/flow/'+String(i).padStart(2,'0')+'.png',b);
    }
    if(flow[0]!==flow[16]||new Set(flow.slice(0,16)).size<15)throw Error('Water loop is not repeatable and visibly animated');
    shots.flow={frames:16,frameInterval:0.10,uniqueFrames:new Set(flow.slice(0,16)).size,phaseBoundaryMatches:true,clip};
   }
   if(size==='desktop'&&shot==='wide'){
    const data=await page.evaluate(()=>window.exportModels());shots.assets=[];
    for(const {filename,b64,...q} of data){const b=Buffer.from(b64,'base64');await writeFile(out+'/'+filename,b);shots.assets.push({filename,...q,sha256:createHash('sha256').update(b).digest('hex')});}
   }
   console.log(shot+'-'+size);
  }
  await page.close();
 }
 for(const [key,v] of Object.entries(shots))if(!['assets','flow'].includes(key)&&JSON.stringify(v)!==JSON.stringify(shots['approach-desktop']))throw Error('Variant fixture mismatch');
 await writeFile(out+'/proof.json',JSON.stringify({...shots['approach-desktop'],pins,assets:shots.assets,flowPreview:shots.flow,reviewViews:Object.keys(shots).filter(k=>!['assets','flow'].includes(k))},null,2)+'\n');
}finally{await browser.close()}
