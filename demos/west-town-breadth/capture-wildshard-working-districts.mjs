import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [base,out,...only]=process.argv.slice(2);
if(!base||!out)throw Error('Usage: local review URL and output directory');
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
const rows=[
 ['shardbreak-watershed',['shardbreakRoadReveal' /* browser key below */, 'eastIronwash','eastContinuousWatershed','eastGrownFloor','shardbreakCliffFinish'],false],
 ['north-stable-workgrounds',['stableCurtainFrontages','stableWorkingLane'],true],
 ['north-oval-workgrounds',['northOvalInfield','northOvalClearGround','northOvalTurfAndHardwood','sweptNorthMeadow'],false],
 ['park-nursery-walk',['parkGardenThroughWalk','parkOrchardProcession','parkLivingNursery'],false],
 ['west-junction',['westJunctionApproach','westJunctionCollectors','westJunctionLiftWorks'],false],
 ['range-exercise-grounds',['rangeExercisePromenade','rangePromenadeLandscape','rangeCanopyBeds','rangeTerracedCommons','rangeWayfarerPavilions'],false]
];
rows[0][1][0]='shardbreakEastRoadReveal';
const result={};
try{
 for(const [preset,keys,interactive] of rows){
  if(only.length&&!only.includes(preset))continue;
  const p=await browser.newPage({viewport:{width:850,height:478}});
  try{
   const err=[];p.on('pageerror',e=>err.push(String(e)));p.on('console',m=>{if(m.type()==='error')err.push(m.text());});
   const url=new URL(base);url.searchParams.set('preset',preset);
   await p.goto(String(url),{waitUntil:'domcontentloaded',timeout:120000});
   const end=Date.now()+210000;
   while(!(await p.evaluate(()=>document.documentElement.dataset.ready==='true'))){
    if(err.length||Date.now()>end)throw Error(preset+' startup: '+err.join('\n'));await new Promise(r=>setTimeout(r,300));
   }
   const observed=await p.evaluate(keys=>{
    const r=window.reviewReceipt();
    return {signed:r.joinedProof?.totalSamples??null,missing:r.joinedProof?.missing??null,active:keys.filter(k=>r[k]),interactive:typeof window.stableTrackProof==='function'};
   },keys);
   assert.deepEqual(observed.active,keys,preset);assert.equal(observed.interactive,interactive,preset);
   if(interactive)assert.equal(observed.signed,1929);
   if(preset==='range-exercise-grounds')await p.evaluate(()=>window.rangeExercisePromenade(.49));
   if(preset==='park-nursery-walk')await p.evaluate(()=>window.parkGardenThroughWalk(.77));
   if(preset==='north-oval-workgrounds')await p.evaluate(()=>window.northOvalInfieldReview('over-the-whole-oval',true));
   if(preset==='shardbreak-watershed')await p.evaluate(()=>window.shardbreakEastRoadReveal(.73));
   await p.screenshot({path:out+'/'+preset+'.jpg',type:'jpeg',quality:86,timeout:90000});
   assert.deepEqual(err,[],preset);result[preset]=observed;console.log(preset,JSON.stringify(observed));
   await writeFile(out+'/receipt.json',JSON.stringify(result,null,2)+'\n');
  }finally{await p.close();}
 }
}finally{await browser.close();}
