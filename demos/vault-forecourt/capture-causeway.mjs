import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Rendered E04 route between archived landmarks. Local geometry and scripted camera only, not game physics or portal transport.',frames:{},walk:{}};
const config=[[1320,800,false,'desktop'],[402,874,true,'portrait']];
function check(p){
 assert.ok(p.route);
 assert.ok(Math.abs(p.route.markerDistance-37.9528)<.003,JSON.stringify(p));
 assert.ok(p.route.routeLength>32&&p.route.routeLength<34,JSON.stringify(p));
 assert.equal(p.route.floorSamples,567);
 assert.equal(p.route.supports,567,JSON.stringify(p));
 assert.equal(p.route.clearanceSamples,243);
 assert.equal(p.route.obstacles,0,JSON.stringify(p));
 assert.ok(Math.abs(p.route.coverBay[0]-186.43627261251038)<1e-7);
 assert.ok(Math.abs(p.route.coverBay[1]+116.5796015237363)<1e-7);
 assert.ok(Math.abs(p.route.coverBayYaw-1.6166407742660256)<1e-7);
 assert.equal(p.apertureHits,0);
 assert.ok(p.draws<690&&p.triangles<340000,JSON.stringify(p));
}
try{
 for(const [width,height,isMobile,device] of config){
  const page=await browser.newPage({viewport:{width,height},isMobile,hasTouch:isMobile});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('/favicon.ico'))errors.push(r.status()+' '+r.url())});
  for(const view of ['bay','lane','overview']){
   await page.goto(url+'?route&still&view='+view);
   await page.waitForSelector('html[data-ready=true]');
   const state=await page.evaluate(()=>window.galleryProof());
   check(state);assert.equal(state.view,view);
   proof.frames[view+'-'+device]={viewport:[width,height],...state};
   await page.screenshot({path:out+'/'+view+'-'+device+'.png'});
  }
  await page.goto(url+'?route&view=walk');
  await page.waitForSelector('html[data-ready=true]');
  const slider=page.getByRole('slider',{name:'Cover bay to Vault steps'});
  assert.equal(await slider.count(),1);
  const cams=[];
  for(let u=0;u<=8;u++){
   await slider.fill(String(u*12.5));
   const frame=await page.evaluate(()=>window.galleryProof());
   assert.ok(Math.abs(frame.routeT-u/8)<.006);
   cams.push(frame.camera);
  }
  for(let i=1;i<cams.length;i++){
   assert.ok(cams[i][2]<cams[i-1][2]-.5);
   assert.ok(Math.abs(cams[i][1]-1.71)<1e-8);
  }
  assert.ok(Math.abs(cams.at(-1)[2]-3.32)<1e-5);
  proof.walk[device]=cams;assert.deepEqual(errors,[]);
  await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
