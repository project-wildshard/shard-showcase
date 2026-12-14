import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
 const logs=[];p.on('pageerror',e=>logs.push(e.message));p.on('console',m=>{if(m.type()==='error')logs.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+660000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(logs.length)throw Error(logs.join('\n'));if(Date.now()>end)throw Error('North Stable preset did not reach integrated render readiness');
  await new Promise(r=>setTimeout(r,500));
 }
 const facts=await p.evaluate(()=>{
  const e=window.reviewReceipt(),f=window.stablePlayer?.getState();
  return {route:e.joinedProof.totalSamples,missing:e.joinedProof.missing,walk:window.stableTrackProof(),
   artChecks:{piers:e.stableDressedThresholdPiers.modeledCourses,foliage:e.roundedVergePlanting.layers.reduce((a,v)=>a+v.ribbons,0),hay:e.harvestTerraces.hayseats.length,lowBanks:e.stablePastureSightlines.reshapedPastureBanks.every(b=>b.newCrest<.75),cliff:e.shardbreakDolomite.unchangedTerrainVertices},
   mobileInputUsed:!!f,width:globalThis.innerWidth,height:globalThis.innerHeight};
 });
 assert.equal(facts.route,1929);assert.equal(facts.missing,0);assert.equal(facts.width,390);assert.equal(facts.height,844);
 assert.equal(facts.walk.groundSamples,549);assert.equal(facts.walk.testedTrackMeters,45.6);assert(facts.walk.nativeFloorOnly&&facts.mobileInputUsed);
 assert.deepEqual(facts.artChecks,{piers:32,foliage:10315,hay:6,lowBanks:true,cliff:26264});
 const ui=p.getByRole('button',{name:'Walk the North Stable'});
 await ui.tap({timeout:30000});
 await p.waitForFunction(()=>window.stablePlayer.getState().active,{},{timeout:60000,polling:100});
 const move=p.getByRole('button',{name:'Walk forward'});
 await move.waitFor({state:'visible',timeout:60000});
 const rect=await move.boundingBox();
 assert(rect&&rect.width>=44&&rect.height>=44&&rect.x>=0&&rect.y>=0&&rect.x+rect.width<=390&&rect.y+rect.height<=844,
  'Forward control must be a 44px visible touch target: '+JSON.stringify(rect));
 const at={x:rect.x+rect.width/2,y:rect.y+rect.height/2};
 const cdp=await p.context().newCDPSession(p);
 const before=await p.evaluate(()=>window.stablePlayer.getState());
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[at]});
 try{
  await p.waitForFunction(x=>window.stablePlayer.getState().z>x+.18,before.z,{timeout:60000,polling:100});
 }finally{await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 const after=await p.evaluate(()=>window.stablePlayer.getState());
 assert(after.active&&after.z>before.z+.18);
 await p.screenshot({path:out+'/wildshard-stable-390px-touch-controls.png',timeout:90000});
 const exit=p.getByRole('button',{name:'Exit walk'});await exit.tap({timeout:30000});
 const exited=await p.evaluate(()=>!window.stablePlayer.getState().active);
 assert(exited);assert.deepEqual(logs,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...facts,movementMeters:+(after.z-before.z).toFixed(3),touchHeld:true,controlsExited:exited,consoleErrors:logs},null,2)+'\n');
}finally{await b.close();}
