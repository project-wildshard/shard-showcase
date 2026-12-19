import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const url=process.argv[2],out=process.argv[3]??'review/commute-verified';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const errors=[];
try{
 const page=await browser.newPage({viewport:{width:1120,height:690}});
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('404'))errors.push(m.text());});
 for(const ride of [false,true]){
  await page.goto(url+'?commute&manual');
  await page.waitForFunction(()=>window.watcherOpening?.current().shown&&window.watcher?.snapshot().frame>0,null,{timeout:90000});
  const read=()=>page.evaluate(()=>window.watcherOpening.current());
  const adv=(n,x=0,z=0)=>page.evaluate(([n,x,z])=>window.watcherOpening.advance(n,x,z),[n,x,z]);
  const view=(yaw,pitch)=>page.evaluate(([yaw,pitch])=>window.watcherOpening.viewAt(yaw,pitch),[yaw,pitch]);
  async function interact(id){
   assert.equal((await read()).prompt,id,JSON.stringify(await read()));await page.keyboard.press('KeyE');
  }
  async function shot(name,yaw,pitch=.04){
   const frame=await page.evaluate(()=>window.watcher.snapshot().frame);
   await view(yaw,pitch);await page.waitForFunction(f=>window.watcher.snapshot().frame>f,frame,{timeout:70000});
   assert(await page.locator('#game-objective').isVisible());
   await page.screenshot({path:out+'/'+name+'.jpg',type:'jpeg',quality:94});
  }
  async function along(axis,to){
   const j=axis==='x'?0:2;
   for(let k=0;k<60;k++){
    const s=await read(),delta=to-s.position[j],direction=Math.sign(delta);
    if(Math.abs(delta)<.13)return;
    const count=Math.max(1,Math.min(100,Math.round(Math.abs(delta)/(s.rides?4.65/30:1.52/30))));
    const here=await adv(count,j===0?direction:0,j===2?direction:0);
    assert(Math.abs(here.position[j]-s.position[j])>.01,'Route blocked at '+JSON.stringify(s));
   }
   throw Error('Target never reached');
  }
  await page.evaluate(()=>window.watcherOpening.wakeAt(4.67));
  await adv(10,1,0);await adv(43,0,1);
  if(!ride)await shot('01-room-2',.0,.0);
  await interact('door');assert.equal((await read()).area,'route');
  if(!ride)await shot('02-home-frontage',2.55,.01);
  if(ride){await adv(10,1,0);await interact('bike');await adv(30);assert((await read()).rides);}
  await along('x',-.05);
  await along('z',-12.59);
  await along('x',-5.85);
  assert.equal((await read()).waypoint,1);
  if(!ride)await shot('03-walking-to-the-corner',-1.52,.07);
  await along('x',-29.96);
  if(ride)await shot('04-cycling-at-the-park',-1.63,.09);
  await along('z',-16.00);assert.equal((await read()).waypoint,2);
  if(ride){await along('z',-23.12);await shot('05-cycling-to-school',3.10,.06);}
  await along('z',-34.4);
  assert.equal((await read()).rides,ride);
  await shot(ride?'07-bike-at-school-gate':'06-walk-at-school-gate',3.10,.08);
  await interact('school');assert((await read()).reached);
  assert.match(await page.locator('#note-text').innerText(),ride?/ride/:/long way/);
  console.log(ride?'Bike reached school':'Walk reached school',JSON.stringify(await read()));
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close();}
