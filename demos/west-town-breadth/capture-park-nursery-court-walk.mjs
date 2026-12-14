import assert from 'node:assert/strict';
import {join} from 'node:path';
import {mkdir,rename,stat,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';

const [url,out]=process.argv.slice(2);assert(url&&out);
const q=new URL(url),preset=q.searchParams.get('preset');
assert(['park-nursery-walk','park-growing-court-reveal'].includes(preset));
assert(preset==='park-growing-court-reveal'||['park-nursery-shelter-courts','park-nursery-back-garden-woods'].every(k=>q.searchParams.has(k)));
const frames=96,sourceFps=8;
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:800,height:450},deviceScaleFactor:1}),bad=[];
 p.on('pageerror',e=>bad.push(e.message));p.on('console',m=>{if(m.type()==='error')bad.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:100000});
 const deadline=Date.now()+540000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(bad.length||Date.now()>deadline)throw Error(bad.join('\n')||'Native Park preview readiness missed');
  await new Promise(r=>setTimeout(r,350));
 }
 const r=await p.evaluate(()=>{const q=window.reviewReceipt();return {
  route:q.parkGardenThroughWalk,shelters:q.parkNurseryShelterCourts,woods:q.parkNurseryBackGardenWoods,
  total:q.joinedProof.totalSamples,missing:q.joinedProof.missing};
 });
 assert.equal(r.total,1929);assert.equal(r.missing,0);
 assert(r.route.sceneryCameraOnly&&!r.route.changesCollision&&r.route.meters===51.44&&
     r.route.reviewedNativeFloorSamples===717&&r.route.checkedGeometryRays===4284&&r.route.plantEdgeContacts===0);
 assert(r.shelters.newNativeGroundedShelterCourts===2&&r.shelters.sourceGlassPanes===29&&r.shelters.originalRouteUnchanged);
 assert(r.woods.supports.length===12&&r.woods.originalRouteAndTerrainUnchanged&&r.woods.nativeSupportProbes===1264);
 for(const t of [.44,.78,.95]){
  const picture=await p.evaluate(t=>{
   window.parkGardenThroughWalk(t);
   return document.querySelector('canvas').toDataURL('image/jpeg',.89).split(',')[1];
  },t);
  assert(picture?.length>16000);
  const f=join(out,`matched-after-${t}.jpg`);
  await writeFile(f+'.next',Buffer.from(picture,'base64'));await rename(f+'.next',f);
 }
 for(let lo=0;lo<frames;lo+=4){
  const missing=[];
  for(let i=lo;i<Math.min(frames,lo+4);i++){
   const f=join(out,`frame-${String(i).padStart(3,'0')}.jpg`);
   if((await stat(f).catch(()=>null))?.size>16000)continue;
   missing.push([i,f]);
  }
  if(!missing.length)continue;
  const jpgs=await p.evaluate(indices=>indices.map(k=>{
   window.parkGardenThroughWalk(Math.min(1,(k+1)/95));
   return document.querySelector('canvas').toDataURL('image/jpeg',.83).split(',')[1];
  }),missing.map(([i])=>i));
  assert.deepEqual(bad,[]);
  for(const [i,payload] of jpgs.entries()){
   const [k,path]=missing[i];
   let jpeg=payload?Buffer.from(payload,'base64'):null;
   if(!jpeg||jpeg.length<12000){
    await p.evaluate(n=>window.parkGardenThroughWalk(Math.min(1,(n+1)/95)),k);
    jpeg=await p.screenshot({type:'jpeg',quality:85,timeout:80000});
   }
   assert(jpeg.length>4800&&jpeg[0]===255&&jpeg[1]===216,'Missing native Park frame '+k);
   await writeFile(path+'.next',jpeg);await rename(path+'.next',path);
  }
 }
 await writeFile(join(out,'park-court-native-proof.json'),JSON.stringify({...r,frames,sourceFps,presentedRouteStartFraction:1/95,resolution:[800,450]},null,2)+'\n');
}finally{await b.close();}
