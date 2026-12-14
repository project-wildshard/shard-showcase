import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
assert.equal(new URL(url).searchParams.get('preset'),'shardbreak-copper-morning');
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:900,height:506},deviceScaleFactor:1}),issues=[];
 p.on('pageerror',e=>issues.push(e.message));p.on('console',e=>{if(e.type()==='error')issues.push(e.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
 const until=Date.now()+432000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>until)throw Error(issues.join('\n')||'Copper morning scene not ready');
  await new Promise(r=>setTimeout(r,360));
 }
 const r=await p.evaluate(()=>{const q=window.reviewReceipt();return {
  signed:q.joinedProof.totalSamples,missing:q.joinedProof.missing,route:q.shardbreakEastRoadReveal,cliff:q.shardbreakIronwashCliff,
  tone:q.shardbreakWideCompositionLight,independentWorkstations:!q.eastIronwashWorkstations};});
 assert(r.signed===1929&&!r.missing&&r.independentWorkstations&&r.route.routeMeters===87.23&&r.route.checkedGeometryRays===7950);
 assert(r.cliff.originalCliffGeometryRetained&&r.tone.lightingTreatment==='copper-morning'&&r.tone.frameSceneSunCount===1&&r.tone.shaderPostPasses===0);
 for(const t of [.72,.95]){
  const data=await p.evaluate(q=>{
   window.shardbreakEastRoadReveal(q);
   return document.querySelector('canvas').toDataURL('image/jpeg',.91).split(',')[1];
  },t);
  assert(data.length>20000);
  await writeFile(out+'/copper-morning-'+t+'.jpg',Buffer.from(data,'base64'));
 }
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(r,null,2)+'\n');
}finally{await b.close();}
