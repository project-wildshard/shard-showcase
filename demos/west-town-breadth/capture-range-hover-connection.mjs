import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:760,height:428},deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+660000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Range/Hover art connection failed to initialize');
  await new Promise(r=>setTimeout(r,450));
 }
 const results=[];
 for(const s of ['springView','behindSpring','arrival','publicCourt'])for(const on of [false,true]){
  const {r,jpg}=await p.evaluate(([s,on])=>({r:window.rangeHoverConnectionReview(s,on),
   jpg:document.querySelector('canvas').toDataURL('image/jpeg',.93).split(',')[1]}),[s,on]);
  assert(r.courts.unchangedNativeRidingFloor&&r.courts.allThreeRunupsRetained&&r.courts.governedTrialMeshes>=45);
  assert(r.mainSpringRemains&&r.courts.courts.length>=3&&r.courts.addedColliders===0);
  assert(jpg.length>15_000);assert.deepEqual(errors,[]);
  await writeFile(out+'/'+s+(on?'-working.jpg':'-base.jpg'),Buffer.from(jpg,'base64'));
  results.push({seat:s,on,recipe:r});
 }
 await writeFile(out+'/receipt.json',JSON.stringify({results,errors,sceneryOnly:true},null,2)+'\n');
}finally{await b.close();}
