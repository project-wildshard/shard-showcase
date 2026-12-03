import {chromium} from 'playwright';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const [url,out]=process.argv.slice(2);
const local=!new URL(url).searchParams.has('repo');
const pinsPath=JSON.parse(await readFile(new URL('./pins.json',import.meta.url),'utf8'));
for(const [file,sha] of Object.entries(pinsPath)){
 const rel=local?'../../project/':file.endsWith('.glb')?'../../public/assets/wildshard-art/':'../../project/layouts/';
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
   if(size==='desktop'&&shot==='wide'){
    const data=await page.evaluate(()=>window.exportModels());shots.assets=[];
    for(const {filename,b64,...q} of data){const b=Buffer.from(b64,'base64');await writeFile(out+'/'+filename,b);shots.assets.push({filename,...q,sha256:createHash('sha256').update(b).digest('hex')});}
   }
   console.log(shot+'-'+size);
  }
  await page.close();
 }
 for(const [key,v] of Object.entries(shots))if(key!=='assets'&&JSON.stringify(v)!==JSON.stringify(shots['approach-desktop']))throw Error('Variant fixture mismatch');
 await writeFile(out+'/proof.json',JSON.stringify({...shots['approach-desktop'],pins,assets:shots.assets,reviewViews:Object.keys(shots).filter(k=>k!=='assets')},null,2)+'\n');
}finally{await browser.close()}
