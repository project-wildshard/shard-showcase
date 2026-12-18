import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const base=process.argv[2],out=process.argv[3]??'review/four-rooms';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('404'))errors.push(m.text());});
 await page.goto(base+'?clean&qa');await page.waitForFunction(()=>window.watcherRooms?.state().frame>0,null,{timeout:90000});
 let prior=0;const angles=['entrance','desk','window','reverse'];
 for(let i=0;i<4;i++){
  for(const v of angles){
   await page.evaluate(([i,v])=>{const s=window.watcherRooms;s.choose(i);s.spot(v);},[i,v]);
   await page.waitForFunction(f=>window.watcherRooms.state().frame>f,prior,{timeout:90000});
   const st=await page.evaluate(()=>window.watcherRooms.state());
   assert.equal(st.index,i);assert.equal(st.view,v);assert(st.roomMeshes>100);assert(st.exteriorMeshes>=20);
   prior=st.frame;
   await page.screenshot({path:out+'/'+(i+1)+'-'+v+'.jpg',type:'jpeg',quality:94});
   console.log(i+1,v,st.roomMeshes,st.exteriorMeshes,st.frame);
  }
 }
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
 console.log('Four character-free rooms, each rendered from four distinct 3D camera positions.');
}finally{await browser.close();}
