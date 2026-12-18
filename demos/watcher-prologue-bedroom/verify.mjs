import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const port=process.argv[2]??'16447';const out=process.argv[3]??'review';
const base='http://127.0.0.1:'+port+'/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try{
 await fs.mkdir(out,{recursive:true});const page=await browser.newPage({viewport:{width:1440,height:920}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const broken=new Promise((_,reject)=>page.once('pageerror',reject));
 page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('/favicon.ico'))errors.push(r.url()+': '+r.status());});
 await page.goto(base+'?clean');await Promise.race([broken,page.waitForFunction(()=>window.watcher?.snapshot().frame>0,null,{timeout:80000})]);
 const start=await page.evaluate(()=>window.watcher.snapshot());assert(start.objects>150);assert(start.exterior>20);
 for(const shot of (process.env.WATCHER_VERIFY_NO_CAPTURES?[]:['door','window','book','night','reverse'])){
  const n=await page.evaluate(s=>{const f=window.watcher.snapshot().frame;window.watcher.setShot(s);return f;},shot);
  await page.waitForFunction(n=>window.watcher.snapshot().frame>n,n);
  await page.locator('canvas').screenshot({path:out+'/'+shot+'.jpg',type:'jpeg',quality:95});
 }
 await page.evaluate(()=>{window.watcher.setShot('door');window.watcher.walk();});
 const prev=await page.evaluate(()=>window.watcher.snapshot().camera);
 await page.keyboard.down('KeyW');await page.waitForFunction(z=>window.watcher.snapshot().camera[2]<z-.12,prev[2],{timeout:25000});await page.keyboard.up('KeyW');
 const p=await page.evaluate(()=>{const w=window.watcher;w.setShot('door');w.walk();const near=w.readBook(); for(let i=0;i<45;i++)w.step(-.045,-.05);return {near,after:w.snapshot(),wall:w.isOpen(2.2,0),bed:w.isOpen(-1.20,-.65),centre:w.isOpen(0,.15)};});
 assert.equal(p.near,false);assert.equal(p.wall,false);assert.equal(p.bed,false);assert.equal(p.centre,true);
 const read=await page.evaluate((shot)=>{
  const w=window.watcher;w.setShot(shot);w.walk();
  for(let i=0;i<45;i++)w.step(0,-.054);
  for(let i=0;i<25;i++)w.step(.031,0);
  return {ok:w.readBook(),state:w.snapshot()};
 },'door');
 assert.equal(read.ok,true);assert.equal(read.state.read,true);assert.equal(read.state.night,false);
 const bedtime=await page.evaluate(()=>{
  const w=window.watcher;w.setShot('night');w.walk();
  for(let i=0;i<45;i++)w.step(0,-.054);
  for(let i=0;i<25;i++)w.step(.031,0);
  const ok=w.readBook();
  return {ok,...w.snapshot()};
 });
 assert.equal(bedtime.ok,true);assert.equal(bedtime.read,true);assert.equal(bedtime.night,true);assert.equal(bedtime.book,'watcher.prologue.threshold-book');
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await mobile.goto(base);await mobile.waitForFunction(()=>window.watcher?.snapshot().frame>0,null,{timeout:80000});
 await mobile.getByRole('button',{name:'Walk',exact:true}).tap();
 assert(await mobile.getByRole('button',{name:'Forward',exact:true}).isVisible());
 await mobile.getByRole('button',{name:'Night',exact:true}).tap();
 await mobile.getByRole('button',{name:'Walk',exact:true}).tap();
 await mobile.evaluate(()=>{const w=window.watcher;for(let i=0;i<45;i++)w.step(0,-.054);for(let i=0;i<25;i++)w.step(.031,0);});
 await mobile.getByRole('button',{name:'Inspect book',exact:true}).tap();
 const touchBedtime=await mobile.evaluate(()=>window.watcher.snapshot());
 assert.equal(touchBedtime.night,true);assert.equal(touchBedtime.read,true);
 await mobile.close();
 assert.deepEqual(errors,[]);console.log(JSON.stringify({start,walk:true,collisions:true,interaction:read.ok,bedtimePreserved:bedtime.night,touchBedtimePreserved:touchBedtime.night,mobileControls:true,errors},null,2));
}finally{await browser.close();}
