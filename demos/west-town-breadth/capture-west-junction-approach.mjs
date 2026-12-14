import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile,stat} from 'node:fs/promises';
const [url,resultDir,rawFrames='0',browserWidth='960',browserHeight='540']=process.argv.slice(2);
if(!url||!resultDir||!Number.isInteger(+rawFrames)||+rawFrames<0||+rawFrames>320)throw Error('Usage: URL OUTPUT [FRAMES] [WIDTH] [HEIGHT]');
await mkdir(resultDir,{recursive:true});
const width=+browserWidth,height=+browserHeight;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
 const err=[];page.on('pageerror',e=>err.push(String(e)));page.on('console',m=>{if(m.type()==='error')err.push(m.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const max=Date.now()+600000;
 while(!(await page.evaluate(()=>document.documentElement.dataset.ready==='true'))){
  if(err.length||Date.now()>max)throw Error('Junction scene startup: '+err.join('\n'));await new Promise(r=>setTimeout(r,450));
 }
 const receipt=await page.evaluate(()=>{const q=window.reviewReceipt();return {approach:q.westJunctionApproach,joined:q.joinedProof.totalSamples,missing:q.joinedProof.missing};});
 assert(receipt.approach?.walk?.length>=45&&receipt.approach?.planting.treeSeats===32);
 assert(receipt.joined===1929&&!receipt.missing);
 for(const [key,k] of [['entry',0],['yards',.57],['end',1],['from-bridge','from-bridge'],['across-both-yards','across-both-yards']])for(const on of [false,true]){
  await page.evaluate(([k,on])=>typeof k==='string'?window.westJunctionSceneOverview(k,on):window.westJunctionSceneWalk(k,on),[k,on]);
  await page.screenshot({path:resultDir+'/'+(on?'after':'before')+'-'+key+'.jpg',type:'jpeg',quality:90,timeout:90000});
 }
 assert.deepEqual(err,[]);
 await writeFile(resultDir+'/receipt.json',JSON.stringify({width,height,...receipt},null,2)+'\n');
 if(+rawFrames)await mkdir(resultDir+'/frames',{recursive:true});
 for(let f=0;f<+rawFrames;f++){
  const fn=resultDir+'/frames/frame-'+String(f).padStart(3,'0')+'.jpg';
  if(await stat(fn).catch(()=>null))continue;
  await page.evaluate(t=>window.westJunctionSceneWalk(t,true),f/Math.max(1,+rawFrames-1));
  await page.screenshot({path:fn,type:'jpeg',quality:86,timeout:90000});
  if(err.length)throw Error(err.join('\n'));
 }
 await writeFile(resultDir+'/motion-receipt.json',JSON.stringify({frames:+rawFrames,width,height,generatedFromSource:true},null,2)+'\n');
}finally{await browser.close();}
