import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const base=process.argv[2],out=process.argv[3]??'review/four-rooms';
await fs.mkdir(out,{recursive:true});
const launch=()=>chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
let browser=await launch();
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const gray=process.argv.includes('--gray');
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('404'))errors.push(m.text());});
 await page.goto(base+'?clean&qa'+(gray?'&mono':''));await page.waitForFunction(()=>window.watcherRooms?.state().frame>0,null,{timeout:90000});
 let prior=0;const pipelines=new Set();const angles=['entrance','desk','window','reverse','bed'];
 if(gray)assert.equal(await page.locator('#stage canvas').evaluate(e=>getComputedStyle(e).filter),'grayscale(1)');
 for(let i=0;i<4;i++){
  for(const v of (gray?['bed']:angles)){
   await page.evaluate(([i,v])=>{const s=window.watcherRooms;s.choose(i);s.spot(v);},[i,v]);
   await page.waitForFunction(f=>window.watcherRooms.state().frame>f,prior,{timeout:90000});
   const st=await page.evaluate(()=>window.watcherRooms.state());
   assert.equal(st.index,i);assert.equal(st.view,v);assert(st.roomMeshes>100);assert(st.exteriorMeshes>=20);
   pipelines.add(st.pipeline);prior=st.frame;
   await page.screenshot({path:out+'/'+(i+1)+'-'+v+'.jpg',type:'jpeg',quality:94});
   console.log(i+1,v,st.roomMeshes,st.exteriorMeshes,st.frame);
  }
 }
 assert.equal(pipelines.size,4);
 if(gray){assert.deepEqual(errors,[]);console.log('All four matched bed views captured in grayscale.');process.exitCode=0;}
 else {
 await page.evaluate(()=>document.querySelector('[data-mono]').click());
 assert.equal(await page.locator('#stage canvas').evaluate(e=>getComputedStyle(e).filter),'grayscale(1)');
 await page.evaluate(()=>document.querySelector('[data-mono]').click());
 assert.equal(await page.locator('#stage canvas').evaluate(e=>getComputedStyle(e).filter),'none');
 // Exercise the UI camera with actual keyboard input, not a rotation or a
 // programmatic change of view. The world points and the angle must stay fixed.
 await page.evaluate(()=>{const s=window.watcherRooms;s.choose(3);s.spot('window');});
 await page.waitForFunction(f=>window.watcherRooms.state().frame>f,prior,{timeout:90000});
 const probe=()=>page.evaluate(()=>({s:window.watcherRooms.state(),p:window.watcherRooms.depthProbe()}));
 const a=await probe();
 await page.screenshot({path:out+'/4-sidestep-start.jpg',type:'jpeg',quality:94});
 await page.keyboard.down('KeyD');
 await page.waitForFunction(x=>window.watcherRooms.state().camera[0]>x+.56,a.s.camera[0],{timeout:90000});
 await page.keyboard.up('KeyD');
 const b=await probe();
 assert.deepEqual(b.s.heading,a.s.heading);
 assert(b.s.camera[0]-a.s.camera[0]>.53&&b.s.camera[0]-a.s.camera[0]<1);
 assert.deepEqual(a.p.map(x=>x.world),b.p.map(x=>x.world));
 const dx=a.p.map((x,i)=>Math.abs(x.screen[0]-b.p[i].screen[0]));
 assert(dx[0]>dx[1]*1.3&&dx[1]>dx[2]*1.3,JSON.stringify(dx));
 await page.screenshot({path:out+'/4-sidestep-end.jpg',type:'jpeg',quality:94});
 console.log('Parallax from fixed-angle keyboard sidestep (metres, NDC shifts):',b.s.camera[0]-a.s.camera[0],dx);
 assert.deepEqual(errors,[]);
 console.log('Four character-free rooms, each rendered from five distinct 3D camera positions.');
 assert.equal(await page.locator('#touch-step').isVisible(),false);
 await browser.close();
 browser=await launch();
 const phone=await browser.newPage({viewport:{width:402,height:874},deviceScaleFactor:1,hasTouch:true,isMobile:true});
 const mobileErrors=[];phone.on('pageerror',e=>mobileErrors.push(e.message));
 await phone.goto(base+'?qa');
 await phone.waitForFunction(()=>window.watcherRooms?.state().frame>0,null,{timeout:90000});
 await phone.getByRole('button',{name:'04 Cel'}).tap();
 await phone.getByRole('button',{name:'Window',exact:true}).tap();
 await phone.waitForFunction(()=>window.watcherRooms.state().view==='window');
 const mobileProbe=()=>phone.evaluate(()=>({s:window.watcherRooms.state(),p:window.watcherRooms.depthProbe()}));
 const m0=await mobileProbe();assert.equal(m0.s.index,3);
 await phone.screenshot({path:out+'/mobile-window-start.jpg',type:'jpeg',quality:93});
 const right=phone.getByRole('button',{name:/Step right/});
 await right.tap();await right.tap();
 await phone.waitForFunction(f=>window.watcherRooms.state().frame>f,m0.s.frame);
 const m1=await mobileProbe();
 const travel=Math.hypot(...m1.s.camera.map((v,i)=>v-m0.s.camera[i]));
 assert(Math.abs(travel-.60)<.01,JSON.stringify({travel,m0,m1}));
 assert.deepEqual(m1.s.heading,m0.s.heading);
 const shifts=m0.p.map((p,j)=>Math.abs(p.screen[0]-m1.p[j].screen[0]));
 assert(shifts[0]>shifts[1]*1.3&&shifts[1]>shifts[2]*1.3,JSON.stringify(shifts));
 await phone.screenshot({path:out+'/mobile-window-right.jpg',type:'jpeg',quality:93});
 await phone.getByRole('button',{name:/Step left/}).tap();
 await phone.getByRole('button',{name:/Step left/}).tap();
 const m2=await mobileProbe();
 assert(Math.hypot(...m2.s.camera.map((v,i)=>v-m0.s.camera[i]))<.001);
 assert.deepEqual(m2.s.heading,m0.s.heading);
 await phone.goto(base+'?clean&qa');await phone.locator('#touch-step').waitFor({state:'hidden',timeout:90000});assert.equal(await phone.locator('#touch-step').isVisible(),false);
 assert.deepEqual(mobileErrors,[]);
 console.log('Mobile coarse pointer: 2 right taps, fixed heading,',travel,'metres, projected shifts',shifts,'and returned with 2 left taps.');

 }
}finally{await browser.close();}
