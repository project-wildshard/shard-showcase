import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
assert.equal(new URL(url).searchParams.get('preset'),'civic-west-working-walk');
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
 const issues=[];
 p.on('pageerror',e=>issues.push(e.message));p.on('console',m=>{if(m.type()==='error')issues.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const until=Date.now()+600000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(issues.length||Date.now()>until)throw Error(issues.join('\n')||'The West playable preview did not load');
  await new Promise(r=>setTimeout(r,420));
 }
 const facts=await p.evaluate(()=>{
  const r=window.reviewReceipt();
  return {walk:r.westCivicWatercourse,sample:r.joinedProof.totalSamples,inner:[innerWidth,innerHeight],
   hasControls:!!window.watercourtPlayer,hasTradeClock:typeof window.advanceWestStreetTrades==='function'};
 });
 assert.deepEqual(facts.inner,[390,844]);
 assert(facts.hasControls&&facts.hasTradeClock&&facts.walk.sluiceReach);
 assert.equal(facts.walk.traveledMeters,141.31);
 assert.equal(facts.walk.stalledSteps,0);
 assert.equal(facts.sample,1929);
 await p.getByRole('button',{name:'Walk from West Gate'}).tap({timeout:60000});
 await p.waitForFunction(()=>window.watercourtPlayer.getState().active,{},{timeout:120000,polling:200});
 const orig=await p.evaluate(()=>window.watercourtPlayer.getState());
 assert(orig.x<-125);
 const btn=p.getByRole('button',{name:'Walk forward'});
 await btn.waitFor({state:'visible',timeout:60000});
 const r=await btn.boundingBox();assert(r.width>=44&&r.height>=44&&r.y+r.height<=844);
 const cdp=await p.context().newCDPSession(p);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2}]});
 try{
  await p.waitForFunction(x=>window.watercourtPlayer.getState().x>x+1.0,orig.x,{timeout:120000,polling:250});
 }finally{await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 const touched=await p.evaluate(()=>window.watercourtPlayer.getState());
 await writeFile(out+'/touch-witness.json',JSON.stringify({facts,orig,touched,moved:Math.abs(touched.x-orig.x),heldTouch:true},null,2)+String.fromCharCode(10));
 await p.keyboard.down('Shift');await p.keyboard.down('w');
 try{
  await p.waitForFunction(()=>window.watercourtPlayer.getState().x>-115.4,null,{timeout:180000,polling:250});
 }finally{
  await p.keyboard.up('w');await p.keyboard.up('Shift');
 }
 const shop=await p.evaluate(()=>window.watercourtPlayer.getState());
 assert(shop.active&&shop.x>touched.x&&Math.abs(shop.z-orig.z)<.50);
 const movement={...facts,original:orig,touch:touched,shop,actualInteractiveTravel:+(shop.x-orig.x).toFixed(3),touchHeld:true,keyboardHeld:true};
 assert.deepEqual(issues,[]);
 // Persist verified input before optional compositor calls on slow software viewers.
 await writeFile(out+'/movement-witness.json',JSON.stringify(movement,null,2)+String.fromCharCode(10));
 await p.keyboard.press('Escape');
 await p.waitForFunction(()=>!window.watercourtPlayer.getState().active,null,{timeout:90000,polling:250});
 assert.deepEqual(issues,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({...movement,exited:true,consoleErrors:0},null,2)+String.fromCharCode(10));
 // The drawing buffer is the actual phone-size WebGL view, independent of the page compositor.
 const frame=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.9).split(',')[1]);
 if(frame.length>25000)await writeFile(out+'/West-Gate-working-walk-390px.jpg',Buffer.from(frame,'base64'));
}finally{await b.close();}
