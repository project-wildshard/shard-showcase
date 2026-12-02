import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:780,height:474},deviceScaleFactor:1});
 const u=new URL(url);u.searchParams.set('view','stream');u.searchParams.set('t','1.56');
 await p.goto(u.href);
 await p.waitForFunction(()=>document.documentElement.dataset.ready||document.querySelector('#error').textContent);
 assert.ok(await p.evaluate(()=>!!window.firstLight));
 const canvas=p.locator('canvas');
 for(let frame=0;frame<48;frame++){
  await p.evaluate(t=>window.firstLight.setTime(t),1.56+frame/12);
  await canvas.screenshot({path:out+'/'+String(frame).padStart(3,'0')+'.png'});
 }
}finally{await b.close()}
