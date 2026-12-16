import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {chromium} from '../../forge-yard/node_modules/playwright/index.mjs';

const [origin,output]=process.argv.slice(2);
const out=resolve(output);
const flank=process.env.CLEANROOM_FLANK==='left'?'left':'right';
const side=flank==='left'?-1:1, sidestep=side<0?'KeyA':'KeyD';
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try{
 const page=await b.newPage({viewport:{width:1180,height:700},deviceScaleFactor:1}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const q=new URL(origin);q.search=new URLSearchParams({study:'executioner',attempt:'featured',hero:'base'});
 if(process.env.CLEANROOM_SKIN)q.searchParams.set('skin',process.env.CLEANROOM_SKIN);
 const model=process.env.CLEANROOM_BASELINE;
 if(model)await page.route('**/executioner-cleanrooms/featured/attempt.glb',route=>
  route.fulfill({path:resolve(model,'featured.glb'),contentType:'model/gltf-binary'}));
 await page.goto(q.href);
 const data=()=>page.locator('#yard').evaluate(e=>({...e.dataset}));
 await page.waitForFunction(()=>document.querySelector('#yard')?.dataset.state==='ready',{}, {timeout:130000});
 assert.equal((await data()).cleanroom,'featured');
 if(process.env.CLEANROOM_SKIN==='furnace')assert.equal((await data()).executionerSkin,'furnace');
 // The defender tracks continuously while stalking, so wait until it commits
 // to the forward strike. Go around the chosen shoulder while the aim is locked.
 await page.waitForFunction(()=>document.querySelector('#yard').dataset.pose==='windup',{}, {timeout:125000});
 const start=await data();
 await page.keyboard.down(sidestep);await page.keyboard.down('KeyW');
 try {
  await page.waitForFunction(s=>{
   const q=document.querySelector('#yard').dataset;
   return s*(+q.playerX-+q.enemyX)>1.55&&+q.playerZ<+q.enemyZ-.22;
  },side,{timeout:85000});
 }finally{await page.keyboard.up(sidestep);await page.keyboard.up('KeyW');}
 const at=await data();console.log('flank reached',at.playerX,at.playerZ,at.enemyX,at.enemyZ,at.pose);
 try{
  await page.waitForFunction(()=>document.querySelector('#yard').dataset.turnCompleteYaw!==undefined,{}, {timeout:225000});
 }catch(error){
  console.error('turn timeout',JSON.stringify({start,at,latest:await data(),hp:await page.locator('#hero-hp').textContent(),errors}));
  throw error;
 }
 const proof=await data();
 assert(Math.abs(+proof.turnCompleteYaw-side*Math.PI/2)<.01&&!errors.length,JSON.stringify({proof,errors}));
 assert(Number(proof.gaitMeters)>.6);
 await writeFile(resolve(out,'feature-turn-proof.json'),JSON.stringify({
  appearance:'featured',flank,viewport:[1180,700],nativeKeyboard:true,gaitMetres:+proof.gaitMeters,startedDuringPose:start.pose,
  completedTurnRadians:+proof.turnCompleteYaw,visibleModelPixels:+proof.enemyModelHeightPx,pose:proof.pose,...(proof.mantleDrag?{mantleAfterTurn:+proof.mantleDrag}:{}),errors,
 },null,2)+'\n');
 await page.screenshot({path:resolve(out,'executioner-flank-gameplay.png'),timeout:110000});
}finally{await b.close();}
