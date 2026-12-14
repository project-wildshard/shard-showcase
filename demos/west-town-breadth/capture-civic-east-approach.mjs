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
 for(const [i,t] of [0,.075,.15,.213,.265,.31,.55,.78,.98].entries()){
  const {f,jpg}=await p.evaluate(t=>({f:window.civicEastApproachReview(t),jpg:document.querySelector('canvas').toDataURL('image/jpeg',.89).split(',')[1]}),t);
  assert.deepEqual(errors,[]);
  proof??=f.route;assert.deepEqual(proof,f.route);
  assert(proof.totalCameraMeters>120&&proof.nativePrologueMeters>33&&proof.floorSamples>730&&proof.clearanceRays>4400);
  assert(jpg.length>15000);await writeFile(out+'/view-'+i+'.jpg',Buffer.from(jpg,'base64'));
 }
 await writeFile(out+'/receipt.json',JSON.stringify(proof,null,2)+String.fromCharCode(10));
}finally{await b.close();}
