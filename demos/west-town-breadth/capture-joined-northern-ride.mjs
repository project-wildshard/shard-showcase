import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,rename,stat,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
const [url,out]=process.argv.slice(2),frames=360,sourceFPS=10;
const preset=new URL(url).searchParams.get('preset');
assert(['north-oval-working-gates','north-riding-longlight'].includes(preset));
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:960,height:540},deviceScaleFactor:1}),issues=[];
 p.on('pageerror',e=>issues.push(e.message));p.on('console',e=>{if(e.type()==='error')issues.push(e.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
 const until=Date.now()+440000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>until)throw Error(issues.join('\n')||'Native connected ride readiness not observed');
  await new Promise(r=>setTimeout(r,350));
 }
 const r=await p.evaluate(()=>{const q=window.reviewReceipt();return {
  signed:q.joinedProof.totalSamples,missing:q.joinedProof.missing,approach:q.northStableThroughReveal,
  oval:q.northOvalSouthLeg,gates:q.ovalTimingGateSurrounds,lighting:q.northRidingLight,
  watershed:q.northPastureWatershed,windbreak:q.stableFieldWindbreak};});
 assert(r.signed===1929&&!r.missing&&r.approach.nativeFloorSamples===1128&&r.oval.signedFloorSamples===1524);
 assert(r.oval.editedColliders===0&&r.lighting.fixedWorldShadow&&r.watershed.visualOnly);
 if(preset==='north-oval-working-gates')assert(r.gates.originalCueMeshesRetained===32&&r.gates.newBronzeGateSurrounds===8&&r.gates.addedColliders===0);
 for(let lo=0;lo<frames;lo+=4){
  const shots=[];
  for(let i=lo;i<Math.min(frames,lo+4);i++){
   const file=join(out,'frame-'+String(i).padStart(3,'0')+'.jpg');
   if((await stat(file).catch(()=>null))?.size>18000)continue;
   shots.push([i,file]);
  }
  if(!shots.length)continue;
  const snaps=await p.evaluate(indices=>indices.map(i=>{
   window.northOvalSouthernReveal(i/359);
   return document.querySelector('canvas').toDataURL('image/jpeg',.86).split(',')[1];
  }),shots.map(x=>x[0]));
  assert.deepEqual(issues,[]);
  for(let j=0;j<shots.length;j++){
   const [idx,path]=shots[j];
   let jpg=snaps[j]?Buffer.from(snaps[j],'base64'):null;
   if(!jpg?.length||jpg.length<18000){
    await p.evaluate(i=>window.northOvalSouthernReveal(i/359),idx);
    jpg=await p.screenshot({type:'jpeg',quality:86,timeout:80000});
   }
   assert(jpg.length>18000&&jpg[0]===255&&jpg[1]===216,'Invalid native frame '+idx);
   await writeFile(path+'.next',jpg);await rename(path+'.next',path);
  }
 }
 const lengths=[r.approach.meters,r.oval.metres];
 await writeFile(join(out,'connected-ride-native-proof.json'),JSON.stringify({...r,preset,sourceFrames:frames,sourceFPS,
  durationSeconds:frames/sourceFPS,viewport:[960,540],totalNativeMetres:+lengths.reduce((a,b)=>a+b,0).toFixed(2),
  nativeFloorSamples:r.approach.nativeFloorSamples+r.oval.signedFloorSamples,
  checkedGeometryRays:r.approach.geometryClearanceRays+r.oval.geometryClearanceRays,
  oneScene:true,usesCuts:false},null,2)+'\n');
}finally{await b.close();}
