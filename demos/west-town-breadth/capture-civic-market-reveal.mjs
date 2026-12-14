import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);assert.equal(new URL(url).searchParams.get('preset'),'civic-market-reveal');
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await browser.newPage({viewport:{width:800,height:450},deviceScaleFactor:1});
 const issues=[];p.on('pageerror',e=>issues.push(e.message));p.on('console',m=>{if(m.type()==='error')issues.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});const end=Date.now()+660000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>end)throw Error(issues.join('\n')||'Unified Civic reveal did not initialize');
  await new Promise(r=>setTimeout(r,400));
 }
 const r=await p.evaluate(()=>{
  const b=window.reviewReceipt();
  return {route:b.westCivicWatercourse,joined:b.joinedProof.totalSamples,missing:b.joinedProof.missing,wind:b.wardAwningWind,
   roof:b.mainStreetRoofLanterns,canvas:b.mainStreetLoomPalette,stone:b.civicAvenueMaterials,swifts:b.civicRooflineSwifts,
   interactiveControls:[...document.querySelectorAll('button')].map(x=>x.textContent.trim()).filter(t=>/walk from west|use sluice/i.test(t))};
 });
 assert(r.joined===1929&&!r.missing&&r.route.notTeleported&&r.route.sluiceReach&&r.route.stalledSteps===0&&r.route.traveledMeters>87);
 assert(r.wind.pinPreservingSheets===7&&r.roof.lanterns.length===3&&r.canvas.loomSails===4&&r.stone.civicFlagstoneIncluded&&r.swifts.birdInstances===13);
 assert.equal(r.interactiveControls.length,0);
 for(const [i,t] of [0,.16,.32,.53,.75,1].entries()){
  const jpeg=await p.evaluate(t=>{
   window.westCivicWatercourseReview(t);return document.querySelector('canvas').toDataURL('image/jpeg',.87).split(',')[1];
  },t);
  assert(jpeg.length>19000);await writeFile(out+'/beat-'+i+'.jpg',Buffer.from(jpeg,'base64'));
 }
 assert.deepEqual(issues,[]);await writeFile(out+'/receipt.json',JSON.stringify(r,null,2)+'\n');
}finally{await browser.close();}
