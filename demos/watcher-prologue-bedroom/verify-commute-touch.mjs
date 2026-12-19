import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try{
 const p=await browser.newPage({viewport:{width:412,height:860},deviceScaleFactor:1,hasTouch:true,isMobile:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.argv[2]+'?commute');
 const wait=async(fn,arg)=>{try{return await p.waitForFunction(fn,arg,{timeout:70000});}catch(e){console.log(await p.evaluate(()=>({state:window.watcherOpening?.current(), frame:window.watcher?.snapshot().frame})),errors);throw e;}};
 const read=()=>p.evaluate(()=>window.watcherOpening.current());
 await wait(()=>window.watcherOpening?.current().phase==='active');console.log('Wake complete',await read());
 const cdp=await p.context().newCDPSession(p);
 async function hold(name,until,arg){
  const b=await p.getByRole('button',{name,exact:true}).boundingBox();assert(b);
  const touchPoints=[{x:Math.round(b.x+b.width/2),y:Math.round(b.y+b.height/2)}];
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints});
  try{await wait(until,arg);}finally{await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 }
 await hold('Walk back',()=>window.watcherOpening.current().prompt==='door');
 await p.getByRole('button',{name:/Leave for school/}).tap();
 const from=await read();assert.equal(from.area,'route');
 await hold('Walk forward',z=>window.watcherOpening.current().position[2]<z-.23,from.position[2]);
 assert.equal((await read()).rides,false);
 assert.deepEqual(errors,[]);
 console.log('Mobile touch moved through Room 02, tapped the exit, and walked on the neighborhood street.');
}finally{await browser.close();}
