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
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Spillway route startup timed out');
  await new Promise(r=>setTimeout(r,450));
 }
 const scenes=['north lip','south lip','road'];
 let proof;
 for(const [i,shot] of scenes.entries())for(const [key,on,time] of [['clear',false,10.5],['moving',true,10.5],['later',true,11.27]]){
  const {f,jpg}=await p.evaluate(([shot,on,time])=>({f:window.shardbreakSpillwayAirReview(shot,on,time),jpg:document.querySelector('canvas').toDataURL('image/jpeg',.9).split(',')[1]}),[shot,on,time]);
  assert.deepEqual(errors,[]);assert(jpg.length>15000);
  proof??={spillwayAir:f.spillwayAir,scenes};
  assert.deepEqual(f.spillwayAir,proof.spillwayAir);
  assert.equal(f.spillwayAir.particles,292);
  if(shot==='road')assert(f.route.totalCameraMeters>120);
  await writeFile(out+'/view-'+i+'-'+key+'.jpg',Buffer.from(jpg,'base64'));
 }
 await writeFile(out+'/receipt.json',JSON.stringify(proof,null,2)+String.fromCharCode(10));
}finally{await b.close();}
