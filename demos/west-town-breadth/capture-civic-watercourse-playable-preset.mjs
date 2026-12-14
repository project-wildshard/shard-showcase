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
  if(logs.length)throw Error(logs.join('\n'));if(Date.now()>end)throw Error('Civic preset did not reach integrated render readiness');
  await new Promise(r=>setTimeout(r,500));
 }
 const facts=await p.evaluate(()=>{
  const e=window.reviewReceipt(),f=window.watercourtPlayer?.getState();
  return {route:e.joinedProof.totalSamples,missing:e.joinedProof.missing,walk:e.westCivicWatercourse,
   artChecks:{meridian:e.civicMeridianInlay.addedDrawCalls,orchard:e.eastValleyTerraceOrchards.rootedTrees,
   bank:e.watercourtBankGardens.rootedPockets,cliff:e.shardbreakCrestAndSaddle.protectedVertexCount,
   sky:e.basinWideWeatherSky.distinctCloudBodies,charts:e.watercourtKeepersCeramics.ceramicPanels.length,crown:e.civicArmillaryBeacon.independentMetalRings},
   mobileInputUsed:!!f,width:globalThis.innerWidth,height:globalThis.innerHeight};
 });
 assert.equal(facts.route,1929);assert.equal(facts.missing,0);assert.equal(facts.width,390);assert.equal(facts.height,844);
 assert.equal(facts.walk.stalledSteps,0);assert(facts.walk.sluiceReach&&facts.mobileInputUsed);
 assert.deepEqual(facts.artChecks,{meridian:0,orchard:86,bank:71,cliff:23103,sky:9,charts:2,crown:4});
 const ui=p.getByRole('button',{name:'Walk from West Gate'});
 await ui.tap({timeout:30000});
 await p.waitForFunction(()=>window.watercourtPlayer.getState().active,{},{timeout:60000,polling:100});
 const move=p.getByRole('button',{name:'Walk forward'});
 await move.waitFor({state:'visible',timeout:60000});
 const rect=await move.boundingBox();
 assert(rect&&rect.width>=44&&rect.height>=44&&rect.x>=0&&rect.y>=0&&rect.x+rect.width<=390&&rect.y+rect.height<=844,
  'Forward control must be a 44px visible touch target: '+JSON.stringify(rect));
 const at={x:rect.x+rect.width/2,y:rect.y+rect.height/2};
 const cdp=await p.context().newCDPSession(p);
 const before=await p.evaluate(()=>window.watercourtPlayer.getState());
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[at]});
 try{
  await p.waitForFunction(x=>window.watercourtPlayer.getState().x>x+.18,before.x,{timeout:60000,polling:100});
 }finally{await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 const after=await p.evaluate(()=>window.watercourtPlayer.getState());
 assert(after.active&&after.x>before.x+.18);
 await p.screenshot({path:out+'/wildshard-390px-touch-controls.png',timeout:90000});
 const exit=p.getByRole('button',{name:'Exit walk'});await exit.tap({timeout:30000});
 const exited=await p.evaluate(()=>!window.watercourtPlayer.getState().active);
 assert(exited);assert.deepEqual(logs,[]);
 await p.evaluate(()=>window.westCivicWatercourseReview(.395));
 await p.screenshot({path:out+'/wildshard-390px-playable-preset.png',timeout:90000});
 await writeFile(out+'/receipt.json',JSON.stringify({...facts,movementMeters:+(after.x-before.x).toFixed(3),touchHeld:true,controlsExited:exited,consoleErrors:logs},null,2)+'\n');
}finally{await b.close();}
