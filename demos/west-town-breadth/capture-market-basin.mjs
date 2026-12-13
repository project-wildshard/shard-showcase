import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,dest,frameArg='24']=process.argv.slice(2);
if(!url||!dest)throw Error('Usage: node capture-market-basin.mjs <market-basin preview URL> <frames dir> [frames per shot]');
const n=Number(frameArg);
if(!Number.isInteger(n)||n<8||n>180)throw Error('Frames per shot must be 8–180');
await mkdir(dest,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:640,height:360},deviceScaleFactor:1});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 await page.waitForFunction(()=>document.documentElement.dataset.ready==='true',{},{timeout:660000});
 const proof=await page.evaluate(()=>window.reviewReceipt());
 if(!proof.marketBasin||proof.joinedProof.totalSamples!==1929||proof.joinedProof.missing)throw Error('Wrong Market Basin or route version');
 const stats=[];let k=0;
 for(const shot of ['skyline','gate','market','beacon'])for(let i=0;i<n;i++){
  if(errors.length)throw Error(errors.join('\n'));
  const result=await page.evaluate(({shot,u})=>{
   const info=window.marketBasinCamera(shot,u);
   const data=document.querySelector('canvas').toDataURL('image/jpeg',.94);
   return {info,data:data.split(',',2)[1]};
  },{shot,u:i/(n-1)});
  if(result.data.length<10000)throw Error('Render canvas was blank');
  await writeFile(dest+'/frame-'+String(k++).padStart(4,'0')+'.jpg',Buffer.from(result.data,'base64'));
  stats.push(result.info);
 }
 if(errors.length)throw Error(errors.join('\n'));
 await writeFile(dest+'/receipt.json',JSON.stringify({shots:stats,basin:proof.marketBasin,route:proof.joinedProof},null,2)+'\n');
}finally{await browser.close();}
