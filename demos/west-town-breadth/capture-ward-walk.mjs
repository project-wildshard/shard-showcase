import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,output]=process.argv.slice(2);await mkdir(output,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:800,height:450},deviceScaleFactor:1});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 await page.waitForFunction(()=>window.document.documentElement.dataset.ready==='true',{},{timeout:140000});
 const frames=[];
 for(let i=0;i<72;i++){
  frames.push(await page.evaluate(t=>window.walkWard(t),i/71));
  await page.screenshot({path:output+'/frame-'+String(i).padStart(3,'0')+'.png',timeout:90000});
 }
 if(errors.length)throw Error(errors.join('\n'));
 await writeFile(output+'/receipt.json',JSON.stringify(frames,null,2)+'\n');
}finally{await browser.close();}
