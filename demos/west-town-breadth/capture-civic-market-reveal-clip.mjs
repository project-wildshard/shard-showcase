import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,readFile,stat,writeFile} from 'node:fs/promises';
import {join} from 'node:path';

const [raw,output,rawFrames='144',rawWidth='800',rawFps='8']=process.argv.slice(2);
if(!raw||!output)throw Error('Usage: node capture-civic-market-reveal-clip.mjs URL DIRECTORY [FRAMES] [WIDTH] [FPS]');
const url=new URL(raw),count=Number(rawFrames),width=Number(rawWidth),fps=Number(rawFps);
assert(url.searchParams.get('preset')==='civic-market-reveal'&&!url.searchParams.has('autoplay-reveal'));
assert(Number.isInteger(count)&&count>=6&&count<=240&&Number.isInteger(width)&&width>=640&&width<=1600&&Number.isInteger(fps)&&fps>=4&&fps<=16);
const height=2*Math.round(width*9/32),planPath=join(output,'plan.json'),plan={url:raw,count,width,height,fps};
await mkdir(output,{recursive:true});
const prior=await readFile(planPath,'utf8').catch(e=>{if(e.code==='ENOENT')return null;throw e;});
if(prior)assert.deepEqual(JSON.parse(prior),plan,'Do not resume frames with a different scene, clock or view');
else await writeFile(planPath,JSON.stringify(plan,null,2)+'\n');
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width,height},deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(raw,{waitUntil:'domcontentloaded',timeout:120000});const timeout=Date.now()+660000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>timeout)throw Error(errors.join('\n')||'Civic reveal startup deadline');
  await new Promise(r=>setTimeout(r,400));
 }
 const proof=await p.evaluate(()=>{
  const r=window.reviewReceipt();
  return {route:r.westCivicWatercourse,joined:r.joinedProof.totalSamples,missing:r.joinedProof.missing,
   cloth:r.wardAwningWind.pinPreservingSheets,roofs:r.mainStreetRoofLanterns.lanterns.length,paving:r.civicAvenueMaterials.civicFlagstoneIncluded,
   swifts:r.civicRooflineSwifts.birdInstances};
 });
 assert(proof.route.notTeleported&&proof.route.sluiceReach&&proof.route.stalledSteps===0&&proof.route.traveledMeters>87);
 assert(proof.joined===1929&&proof.missing===0&&proof.cloth===7&&proof.roofs===3&&proof.paving&&proof.swifts===13);
 await writeFile(join(output,'route-proof.json'),JSON.stringify(proof,null,2)+'\n');
 for(let low=0;low<count;low+=5){
  const missing=[];
  for(let i=low;i<Math.min(count,low+5);i++){
   const file=join(output,'frame-'+String(i).padStart(3,'0')+'.jpg');
   if(!(await stat(file).catch(()=>null))?.size)missing.push({i,file});
  }
  if(!missing.length)continue;
  const data=await p.evaluate(([items,count])=>items.map(i=>{
   window.westCivicWatercourseReview(i/(count-1));
   return document.querySelector('canvas').toDataURL('image/jpeg',.81).split(',')[1];
  }),[missing.map(x=>x.i),count]);
  for(const [i,row] of missing.entries()){
   assert(data[i]?.length>18000);await writeFile(row.file,Buffer.from(data[i],'base64'));
  }
  assert.deepEqual(errors,[]);
 }
 await writeFile(join(output,'complete.json'),JSON.stringify({...proof,frames:count,fps,stageAnimationSeconds:count/fps},null,2)+'\n');
}finally{await b.close();}
