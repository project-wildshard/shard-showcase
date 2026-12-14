import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:760,height:428},deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+480000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Riding-yard timber failed to initialize');
  await new Promise(r=>setTimeout(r,400));
 }
 const poses=[];
 for(const s of ['approach','farRamps','springBackdrop','ridge'])for(const on of [false,true]){
  const {r,jpg}=await p.evaluate(([s,on])=>({r:window.hoverTimberWorklanesReview(s,on),
   jpg:document.querySelector('canvas').toDataURL('image/jpeg',.93).split(',')[1]}),[s,on]);
  assert(r.lanes.finishedRoles.enamel>=6&&r.lanes.finishedRoles.birch===3&&r.lanes.finishedRoles.wall>=12&&r.lanes.threeNativeRideRunups&&r.lanes.addedColliders===0&&!r.geometryChanged);
  assert(jpg.length>15_000);assert.deepEqual(errors,[]);
  await writeFile(out+'/'+s+(on?'-timber.jpg':'-base.jpg'),Buffer.from(jpg,'base64'));
  poses.push({s,on,r});
 }
 await writeFile(out+'/receipt.json',JSON.stringify({poses,errors},null,2)+'\n');
}finally{await b.close();}
