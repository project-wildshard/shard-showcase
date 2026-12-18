import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const out=process.argv[3]??'review/opening-proof';
await fs.mkdir(out,{recursive:true});
const launch={executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]};
const browser=await chromium.launch(launch);
const base=process.argv[2];
try{
 const page=await browser.newPage({viewport:{width:1120,height:686}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('404'))errors.push(m.text());});
 const broken=new Promise((_,r)=>page.once('pageerror',r));
 const go=async()=>{await page.goto(base+'?play&manual');await Promise.race([broken,page.waitForFunction(()=>window.watcherOpening?.current().shown&&window.watcher?.snapshot().frame>0,null,{timeout:85000})]);};
 const state=()=>page.evaluate(()=>window.watcherOpening.current());
 const wake=t=>page.evaluate(t=>window.watcherOpening.wakeAt(t),t);
 const advance=(n,x,z)=>page.evaluate(([n,x,z])=>window.watcherOpening.advance(n,x,z),[n,x,z]);
 const camera=(yaw,pitch=0)=>page.evaluate(([yaw,pitch])=>window.watcherOpening.viewAt(yaw,pitch),[yaw,pitch]);
 async function action(expect){
   const s=await state();assert.equal(s.prompt,expect,JSON.stringify(s));
   await page.keyboard.press('KeyE');
 }
 async function shot(n){
  const b=await page.evaluate(()=>window.watcher.snapshot().frame);
  await page.evaluate(()=>{const g=window.watcherOpening;g.advance(1);});
  await page.waitForFunction(f=>window.watcher.snapshot().frame>f,b,{timeout:40000});
  const s=await state();
  assert(s.shown);assert(await page.locator('#game-objective').isVisible());
  await page.screenshot({path:out+'/'+n+'.jpg',type:'jpeg',quality:94});console.log(n,JSON.stringify(s));
 }
 await go();assert.equal((await state()).phase,'wake');
 await wake(.20);await shot('01-wake');
 await wake(2.54);await shot('02-sit');
 await wake(4.64);await shot('03-stand');
 assert.equal((await state()).phase,'active');
 await advance(12,0,-1);await camera(2.94,.0);await shot('04-school-bag');await action('bag');
 assert.equal((await state()).inspect,'bag');await action('close');
 await advance(23,0,1);await advance(21,1,0);await camera(.99,.0);await shot('05-notebook');await action('notebook');
 assert.equal((await state()).inspect,'notebook');await action('close');
 await advance(16,-1,0);await advance(22,0,1);await camera(-.23,.02);await shot('06-door');await action('door');
 assert.equal((await state()).area,'route');await camera(2.83,.02);await shot('07-outside');
 await advance(10,1,0);await camera(2.34,.01);await shot('08-bicycle');await action('bike');assert((await state()).rides);
 await advance(36,0,-1);await camera(2.99,.08);await shot('09-riding');
 for(let j=0;j<5;j++)await advance(29,0,-1);
 await advance(5,-1,0);await camera(2.86,.12);await shot('10-school-gate');await action('school');assert((await state()).reached);

 // From an independent run, walk past the bike without mounting.
 await go();await wake(4.65);await advance(10,1,0);await advance(43,0,1);await action('door');
 for(let j=0;j<18;j++)await advance(30,0,-1);
 const pedestrian=await state();assert(!pedestrian.rides);assert.equal(pedestrian.prompt,'school',JSON.stringify(pedestrian));await action('school');
 assert((await state()).reached);assert.deepEqual(errors,[]);
 console.log('VERIFIED: 10 live HUD frames, wake-up and movement, two inspections, door transition, ride path, independent walk path; no renderer errors.');
}finally{await browser.close();}
