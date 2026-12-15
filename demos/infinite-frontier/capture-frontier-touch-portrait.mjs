import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const ctx=await b.newContext({viewport:{width:393,height:852},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 const p=await ctx.newPage(),cdp=await ctx.newCDPSession(p),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const a=window.frontierState();return {p:a.player,cells:a.liveChunks,region:a.region,active:a.active,lens:a.cameraRig,player:a.travelMode};});
 const dispatch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
 const pause=t=>new Promise(r=>setTimeout(r,t));
 await p.goto(url+'?entry=veilbreak-rain-window&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 await p.locator('#walk').tap();
 await p.waitForFunction(()=>{const z=window.frontierState();return z.active&&z.cameraRig.fov>82&&z.liveChunks===121;},{},{timeout:90000});
 const first=await get(),forward=await p.locator('#touch-drive [data-k="KeyW"]').boundingBox();
 assert(forward&&forward.height>=44&&forward.width>=44&&first.lens.aspect<.55&&!errors.length);
 await dispatch('touchStart',[{x:forward.x+forward.width*.5,y:forward.y+forward.height*.5,id:1,radiusX:3,radiusY:3,force:.71}]);
 let last=first;
 try{
  for(let j=0;j<450;j++){
   last=await get();assert(last.cells===121&&last.player==='walking'&&!errors.length);
   if(Math.hypot(last.p.x-first.p.x,last.p.z-first.p.z)>26)break;
   await pause(190);
  }
 }finally{await dispatch('touchEnd',[]);}
 const walk=Math.hypot(last.p.x-first.p.x,last.p.z-first.p.z);
 assert(walk>25.5);
 const pos=[{x:161,y:493,id:2,radiusX:3,radiusY:3}];
 await dispatch('touchStart',pos);
 try{for(let j=1;j<=7;j++){await dispatch('touchMove',[{...pos[0],x:161+j*9,y:493+Math.round(j*.3)}]);await pause(28);}}
 finally{await dispatch('touchEnd',[]);}
 const after=await get(),yaw=Math.abs(after.p.yaw-last.p.yaw);
 assert(yaw>.23&&after.active&&after.region==='Veilbreak Escarpment'&&!errors.length);
 const safe=await p.evaluate(()=>{
  const a=document.querySelector('#graphics-label').getBoundingClientRect();
  return [...document.querySelectorAll('#controls button:not([hidden])')].every(q=>{
   const b=q.getBoundingClientRect();return a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom;
  });
 });
 assert(safe,'The graphics selector overlaps a touch action');
 const cameraShot=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:93,fromSurface:true, captureBeyondViewport:false});
 const shot=Buffer.from(cameraShot.data,'base64');
 assert(shot.length>22500);
 await writeFile(out+'/Infinite-Frontier-iPhone-Layout-Native.jpg',shot);
 await writeFile(out+'/receipt.json',JSON.stringify({emulatedPortrait:{width:393,height:852},nativeTouchWalkMetres:walk,realDragYaw:yaw,verticalFov:after.lens.fov,buttonPixels:forward.width,controlsDoNotOverlap:safe,cells:after.cells,errors},null,2)+'\n');
}finally{await b.close();}
