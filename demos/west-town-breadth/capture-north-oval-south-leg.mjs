import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
const frames=[['north-gate',0],['first-field',.15],['joining-the-oval',.385],['start-hall',.50],['deep-infield',.67],['along-the-straight',.83],['approaching-the-far-turn',1]];
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:900,height:506},deviceScaleFactor:1}),issues=[];
 p.on('pageerror',e=>issues.push(e.message));p.on('console',e=>{if(e.type()==='error')issues.push(e.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
 const until=Date.now()+440000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>until)throw Error(issues.join('\n')||'Stable native readiness not observed');
  await new Promise(r=>setTimeout(r,350));
 }
 const proof=await p.evaluate(()=>{const q=window.reviewReceipt();return {signed:q.joinedProof.totalSamples,missing:q.joinedProof.missing,
  approach:q.northStableThroughReveal,oval:q.northOvalSouthLeg,ribbons:q.northPaddockMeadowRibbons,
  infield:q.northOvalInfield,meadow:q.sweptNorthMeadow};});
 assert(proof.signed===1929&&!proof.missing&&proof.approach.meters===76.87&&proof.oval.metres===120.47);
 assert(proof.oval.signedFloorSamples===1524&&proof.oval.geometryClearanceRays===9126&&proof.oval.editedColliders===0);
 const native=[];
 for(const [name,t] of frames){
  const record=await p.evaluate(at=>{
   const r=window.northOvalSouthernReveal(at);
   return {...r,jpeg:document.querySelector('canvas').toDataURL('image/jpeg',.91).split(',')[1]};
  },t);
  const {jpeg,...metrics}=record;
  assert(jpeg?.length>20000);
  native.push({name,t,...metrics});
  await writeFile(out+'/'+name+'.jpg',Buffer.from(jpeg,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...proof,native},null,2)+'\n');
}finally{await b.close();}
