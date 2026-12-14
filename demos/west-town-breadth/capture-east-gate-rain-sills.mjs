import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:760,height:428}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+480000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Civic to Shardbreak did not initialize');
  await new Promise(r=>setTimeout(r,450));
 }
 let proof;
 for(const [i,t] of [.075,.105,.141,.175,.216,.254].entries())for(const on of [false,true]){
  const {f,jpg}=await p.evaluate(([t,on])=>({f:window.eastGateRainSillsReview(t,on),jpg:document.querySelector('canvas').toDataURL('image/jpeg',.89).split(',')[1]}),[t,on]);
  assert.deepEqual(errors,[]);
  proof??={route:f.route,rainSills:f.rainSill,gateMasonry:f.gateMasonry};assert.deepEqual(proof.route,f.route);
  assert(proof.route.totalCameraMeters>120&&proof.route.nativePrologueMeters>33&&proof.route.floorSamples>730&&proof.route.clearanceRays>4400);
  assert(jpg.length>15000);assert(f.rainSill.collectors.length===2&&f.rainSill.minToOriginalCenter>=4.5&&f.rainSill.noRouteOrColliderChanges&&f.gateMasonry===12);
  await writeFile(out+'/view-'+i+(on?'-rain-sills':'-base')+'.jpg',Buffer.from(jpg,'base64'));
 }
 await writeFile(out+'/receipt.json',JSON.stringify(proof,null,2)+String.fromCharCode(10));
}finally{await b.close();}
