import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const chromiumBrowser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await chromiumBrowser.newPage({viewport:{width:760,height:428},deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const deadline=Date.now()+660000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(Date.now()>deadline||errors.length)throw Error(errors.join('\n')||'South Range was not ready');
  await new Promise(r=>setTimeout(r,450));
 }
 const seats=[],phases=[[false,0],[true,0],[true,1.7]];
 for(const [i,t] of [.14,.54,.88].entries())for(const [on,sec] of phases){
  const {pose,jpg}=await p.evaluate(([t,on,sec])=>({pose:window.rangeSpringCourtReview(t,on,sec),
   jpg:document.querySelector('canvas').toDataURL('image/jpeg',.94).split(',')[1]}),[t,on,sec]);
  assert(pose.springCourt.nativeFootings===54&&pose.springCourt.minimumPathSetback>6.7&&pose.springCourt.addedColliders===0&&pose.branch.nativeBranchMeters>15&&pose.branch.sourceGroundChecks>270);
  assert(jpg.length>16_000);assert.deepEqual(errors,[]);
  await writeFile(out+'/spring-'+i+(on?(sec?'-moving':'-court'):'-original')+'.jpg',Buffer.from(jpg,'base64'));
  seats.push({t,on,sec,pose});
 }
 await writeFile(out+'/receipt.json',JSON.stringify({seats,errors,sceneryOnly:true},null,2)+'\n');
}finally{await chromiumBrowser.close();}
