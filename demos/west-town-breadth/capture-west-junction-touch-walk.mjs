import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 const p=await ctx.newPage();const cdp=await ctx.newCDPSession(p),errors=[];
 p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const deadline=Date.now()+600000;
 while(!(await p.evaluate(()=>document.documentElement.dataset.ready==='true'))){
  if(errors.length||Date.now()>deadline)throw Error('Junction phone preview startup failure: '+errors.join('\n'));
  await new Promise(r=>setTimeout(r,420));
 }
 const r=await p.evaluate(()=>{const a=window.reviewReceipt();return {player:a.westJunctionPlayer,joined:a.joinedProof.totalSamples,missing:a.joinedProof.missing};});
 assert(r.player.routeMeters>45&&r.joined===1929&&!r.missing);
 const s0=await p.evaluate(()=>window.westJunctionPlayer.getState());
 assert(!s0.active);
 await p.getByRole('button',{name:'Walk to the reservoir'}).tap();
 const btn=p.getByRole('button',{name:'Walk forward'}),bounds=await btn.boundingBox();
 assert(bounds.width>=44&&bounds.height>=44&&bounds.x+bounds.width<=390&&bounds.y+bounds.height<=844);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:bounds.x+bounds.width/2,y:bounds.y+bounds.height/2,id:1}]});
 let s=s0;
 try{
  const stop=Date.now()+20500;
  while(Date.now()<stop){
   s=await p.evaluate(()=>window.westJunctionPlayer.getState());
   if(Math.hypot(s.x-s0.x,s.z-s0.z)>=1.05)break;
   if(errors.length)throw Error(errors.join('\n'));
   await new Promise(q=>setTimeout(q,250));
  }
 }finally{await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 assert(s.active&&Math.hypot(s.x-s0.x,s.z-s0.z)>.68);
 await p.screenshot({path:out+'/west-junction-iphone-walk.jpg',type:'jpeg',quality:90,timeout:85000});
 await p.getByRole('button',{name:'Exit walk'}).tap();
 const t=await p.evaluate(()=>window.westJunctionPlayer.getState());
 assert(!t.active);assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({view:{width:390,height:844},testedUsing:'mobile-emulated Chromium touch input',start:s0,afterTouch:s,exited:t.active===false,touchMovedMeters:+Math.hypot(s.x-s0.x,s.z-s0.z).toFixed(3),...r},null,2)+'\n');
}finally{await b.close();}
