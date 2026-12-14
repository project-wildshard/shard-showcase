import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out,framesArg='0']=process.argv.slice(2);
const frames=Number(framesArg);
assert(Number.isInteger(frames)&&(frames===0||frames>=2)&&frames<=180);
assert.equal(new URL(url).searchParams.get('preset'),'civic-working-watercourse');
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:760,height:428},deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+520000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Working Watercourt did not start');
  await new Promise(r=>setTimeout(r,350));
 }
 let proof;
 for(const [i,t] of [.70,.76,.80,.865].entries())for(const on of [false,true]){
  const {jpeg,receipt}=await p.evaluate(([t,on])=>{
   const {bridges,route}=window.civicWatercourtJoineryReview(t,on);
   return {receipt:{bridges,route},jpeg:document.querySelector('canvas').toDataURL('image/jpeg',.90).split(',')[1]};
  },[t,on]);
  proof??=receipt;assert.deepEqual(proof,receipt);
  assert(receipt.bridges.length===2&&receipt.bridges.every(b=>b.joinery.rings===8&&b.joinery.unchangedDeck&&!b.joinery.additionalColliders));
  assert.equal(receipt.route.traveledMeters,87.46);
  assert(receipt.route.notTeleported&&receipt.route.sluiceReach&&!receipt.route.stalledSteps);
  assert(jpeg.length>20000);
  await writeFile(out+'/seat-'+i+(on?'-dressed':'-base')+'.jpg',Buffer.from(jpeg,'base64'));
 }
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(proof,null,2)+'\n');
 if(frames){
  // Restore the selected bridge styling before the contiguous native route.
  await p.evaluate(()=>window.civicWatercourtJoineryReview(0,true));
  const clip=out+'/frames';await mkdir(clip,{recursive:true});
  for(let start=0;start<frames;start+=4){
   const times=Array.from({length:Math.min(4,frames-start)},(_,i)=>(start+i)/(frames-1));
   const shots=await p.evaluate(times=>times.map(t=>{
    (window.civicFilmView??window.westCivicWatercourseReview)(t);
    return document.querySelector('canvas').toDataURL('image/jpeg',.85).split(',')[1];
   }),times);
   for(const [i,jpg] of shots.entries()){
    assert(jpg.length>20000);
    await writeFile(clip+'/frame-'+String(start+i).padStart(3,'0')+'.jpg',Buffer.from(jpg,'base64'));
   }
   assert.deepEqual(errors,[]);
  }
  await writeFile(clip+'/complete.json',JSON.stringify({frames,continuousNativeRoute:proof.route},null,2)+'\n');
 }

}finally{await b.close();}
