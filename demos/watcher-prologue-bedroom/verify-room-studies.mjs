import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const base=process.argv[2],out=process.argv[3]??'review/four-rooms';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('404'))errors.push(m.text());});
 await page.goto(base+'?clean');await page.waitForFunction(()=>window.watcherRooms?.state().frame>0,null,{timeout:90000});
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
 assert.deepEqual(errors,[]);
 console.log('Four character-free rooms, each rendered from four distinct 3D camera positions.');
}finally{await browser.close();}
