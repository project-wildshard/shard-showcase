import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const port=process.argv[2]??'16447';const out=process.argv[3]??'review';
const base='http://127.0.0.1:'+port+'/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try{
 await fs.mkdir(out,{recursive:true});const page=await browser.newPage({viewport:{width:1440,height:920}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('/favicon.ico'))errors.push(r.url()+': '+r.status());});
 await page.goto(base+'?clean');await page.waitForFunction(()=>window.watcher?.snapshot().frame>0,null,{timeout:80000});
 const start=await page.evaluate(()=>window.watcher.snapshot());assert(start.objects>150);assert(start.exterior>20);
 for(const shot of ['door','window','book','night','reverse']){
  const n=await page.evaluate(s=>{const f=window.watcher.snapshot().frame;window.watcher.setShot(s);return f;},shot);
  await page.waitForFunction(n=>window.watcher.snapshot().frame>n,n);
  await page.locator('canvas').screenshot({path:out+'/'+shot+'.jpg',type:'jpeg',quality:95});
 }
 await page.evaluate(()=>{window.watcher.setShot('door');window.watcher.walk();});
 const prev=await page.evaluate(()=>window.watcher.snapshot().camera);
 await page.keyboard.down('KeyW');await page.waitForFunction(z=>window.watcher.snapshot().camera[2]<z-.12,prev[2],{timeout:25000});await page.keyboard.up('KeyW');
 const p=await page.evaluate(()=>{const w=window.watcher;w.setShot('door');w.walk();const near=w.readBook(); for(let i=0;i<45;i++)w.step(-.045,-.05);return {near,after:w.snapshot(),wall:w.isOpen(2.2,0),bed:w.isOpen(-1.20,-.65),centre:w.isOpen(0,.15)};});
 assert.equal(p.near,false);assert.equal(p.wall,false);assert.equal(p.bed,false);assert.equal(p.centre,true);
 const read=await page.evaluate(()=>{window.watcher.setShot('book');return window.watcher.readBook();});assert.equal(read,true);
 assert.deepEqual(errors,[]);console.log(JSON.stringify({start,walk:true,collisions:true,interaction:read,errors},null,2));
}finally{await browser.close();}
