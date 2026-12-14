import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,rename,stat,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
const [url,out]=process.argv.slice(2),fs=96,fps=8;
assert.equal(new URL(url).searchParams.get('preset'),'west-junction-copper-reveal');
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:800,height:450},deviceScaleFactor:1}),issues=[];
 p.on('pageerror',e=>issues.push(e.message));p.on('console',e=>{if(e.type()==='error')issues.push(e.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
 const until=Date.now()+440000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>until)throw Error(issues.join('\n')||'Native Range waterline preview readiness not observed');
  await new Promise(r=>setTimeout(r,350));
 }
 const r=await p.evaluate(()=>{const q=window.reviewReceipt();return {
  signed:q.joinedProof.totalSamples,missing:q.joinedProof.missing,route:q.westJunctionCopperReveal,
  wheel:q.westJunctionFlumeWheel,roofs:q.westJunctionStandingSeams};});
 assert(r.signed===1929&&!r.missing&&r.route.nativeRouteMetres===45.38&&r.route.nativeFloorSamples===208&&r.route.noCuts);
 assert(r.wheel.animatedWater&&r.wheel.realPaddles===25&&r.roofs.continuousCopperRoofs===2&&r.roofs.addedColliders===0);
 for(let a=0;a<fs;a+=4){
  const work=[];
  for(let i=a;i<Math.min(fs,a+4);i++){
   const dst=join(out,'frame-'+String(i).padStart(3,'0')+'.jpg');
   if((await stat(dst).catch(()=>null))?.size>18000)continue;
   work.push([i,dst]);
  }
  if(!work.length)continue;
  const jpgs=await p.evaluate(data=>data.map(i=>{
   window.westJunctionCopperReveal(i/95);
   return document.querySelector('canvas').toDataURL('image/jpeg',.86).split(',')[1];
  }),work.map(x=>x[0]));
  assert.deepEqual(issues,[]);
  for(const [j,data] of jpgs.entries()){
   const [i,pth]=work[j];let image=data?Buffer.from(data,'base64'):null;
   if(!image||image.length<16000){
    await p.evaluate(i=>window.westJunctionCopperReveal(i/95),i);
    image=await p.screenshot({type:'jpeg',quality:86,timeout:90000});
   }
   assert(image.length>16000&&image[0]===255&&image[1]===216);
   await writeFile(pth+'.next',image);await rename(pth+'.next',pth);
  }
 }
 await writeFile(join(out,'native.json'),JSON.stringify({...r,sourceFrames:fs,sourceFps:fps,duration:fs/fps,resolution:[800,450],oneRealScene:true},null,2)+'\n');
}finally{await b.close();}
