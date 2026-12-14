import assert from 'node:assert/strict';
import {join} from 'node:path';
import {mkdir,rename,stat,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';

const [url,out]=process.argv.slice(2);
assert(url&&out,'Pass the local staged Shardbreak URL and output directory');
const q=new URL(url);
const isNamed=['shardbreak-ironwash-reveal','shardbreak-ironwash-sidelight'].includes(q.searchParams.get('preset'));
assert(isNamed||q.searchParams.get('preset')==='shardbreak-watershed');
const needed=['east-road-coppice-canopy','east-road-shoulder-stonework','braided-weir-weathered-masonry'];
assert(isNamed||needed.every(k=>q.searchParams.has(k)));
const W=800,H=450,frames=128,fps=8;
await mkdir(out,{recursive:true});
const b=await chromium.launch({
 executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']
});
try {
 const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:1}),issues=[];
 p.on('pageerror',e=>issues.push(e.message));
 p.on('console',e=>{if(e.type()==='error')issues.push(e.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:100000});
 const stop=Date.now()+540000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>stop)throw Error(issues.join('\n')||'Native Shardbreak stage did not start');
  await new Promise(r=>setTimeout(r,375));
 }
 const proof=await p.evaluate(()=>{
  const r=window.reviewReceipt();
  return {joined:r.joinedProof.totalSamples,missing:r.joinedProof.missing,route:r.shardbreakEastRoadReveal,
   trees:r.eastRoadCoppiceCanopy,paving:r.eastRoadShoulderStonework,weir:r.braidedWeirMasonry,
   water:r.dynamicEastWater,weatherHoods:r.shardbreakGalleryHoods,light:r.shardbreakWideCompositionLight};
 });
 assert.equal(proof.joined,1929);assert.equal(proof.missing,0);
 assert(proof.route.originalRouteUnchanged&&proof.route.checkedGeometryRays>=7900&&proof.route.routeMeters>87);
 assert(proof.trees.rootedNearTrees===16&&proof.paving.nativeRoadUnchanged&&proof.weir.originalGeometryUnchanged);
 assert(proof.water?.originalFalls>=2,'Named watershed preset must retain live spillways');
 assert(proof.weatherHoods?.rows?.length===4,'Keep the four gallery weather hoods active');
 assert(proof.light?.lightingTreatment==='long-shadow'&&proof.light.optionalStaticShadowForProofFilm,
  'Use the fixed, world-space proof shadow for the verified side-lit route');
 for(const t of [.11,.28,.43,.65,.82]){
  const still=await p.evaluate(t=>{
   window.shardbreakEastRoadReveal(t);
   return document.querySelector('canvas').toDataURL('image/jpeg',.89).split(',')[1];
  },t);
  assert(still?.length>18000);
  const file=join(out,`fixed-shadow-${t}.jpg`);
  await writeFile(file+'.next',Buffer.from(still,'base64'));await rename(file+'.next',file);
 }
 for(let i=0;i<frames;i+=4){
  const jobs=[];
  for(let j=i;j<Math.min(i+4,frames);j++){
   const destination=join(out,`frame-${String(j).padStart(3,'0')}.jpg`);
   if((await stat(destination).catch(()=>null))?.size>18000)continue;
   jobs.push([j,destination]);
  }
  if(!jobs.length)continue;
  const data=await p.evaluate(indices=>indices.map(k=>{
   window.shardbreakEastRoadReveal(k/127);
   return document.querySelector('canvas').toDataURL('image/jpeg',.82).split(',')[1];
  }),jobs.map(([i])=>i));
  assert.deepEqual(issues,[]);
  for(const [j,payload] of data.entries()){
   const file=jobs[j][1];
   assert(payload?.length>18000);
   await writeFile(file+'.next',Buffer.from(payload,'base64'));
   await rename(file+'.next',file);
  }
 }
 const manifest={...proof,frames,sourceFps:fps,width:W,height:H,sceneryCameraOnly:true};
 await writeFile(join(out,'shardbreak-native-proof.json'),JSON.stringify(manifest,null,2)+'\n');
} finally {
 await b.close();
}
