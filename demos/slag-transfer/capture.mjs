import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
if(!url||!out)throw Error('Usage: node capture.mjs first-freight-url output-dir');
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY||undefined,
 args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS||'[]')});
const receipts={};
try{
 for (const [shot,width,height] of [['desktop',1320,800],['portrait',402,874]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  for(const [view,before] of [['transfer',false],['trolley',false],['tracking',false],['transfer',true]]){
   const target=new URL(url);
   target.searchParams.set('view',view);
   target.searchParams.set('slag',before?'before':'1');
   await page.goto(target.href);
   await page.waitForFunction(()=>document.documentElement.dataset.ready==='true'||document.querySelector('#error')?.textContent);
   const error=await page.locator('#error').textContent();
   if(error||errors.length)throw Error([error,...errors].join('; '));
   const key=(before?'before':view)+'-'+shot;
   receipts[key]=await page.evaluate(()=>({original:window.freightProof(),added:window.transferProof}));
   await page.screenshot({path:`${out}/${key}.png`});
  }
  await page.close();
 }
 const before=receipts['before-desktop'],after=receipts['transfer-desktop'];
 for(const k of ['routeRays','bridgeRays','minGround','maxGround','coverClearance','roadWidth','archivedCover']){
  if(before.original[k]!==after.original[k])throw Error('Regression in '+k);
 }
 await writeFile(out+'/receipts.json',JSON.stringify(receipts,null,2)+'\n');
}finally{await browser.close()}
