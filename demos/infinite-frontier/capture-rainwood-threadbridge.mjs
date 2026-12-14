import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {thread} from './rainwood-thread-route.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:820,height:462},deviceScaleFactor:1}),errors=[],samples=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,ms=115000)=>{
  for(const t=Date.now()+ms;Date.now()<t;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,158));
  }throw Error('Threadbridge browser checkpoint did not arrive.');
 };
 const open=async entry=>{
  await p.goto(url+'?entry='+entry+'&graphics=high',{waitUntil:'domcontentloaded',timeout:123000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 };
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);assert(f.length>20000);
  await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 await open('rainwood-thread');
 const initial=await state();assert(initial.threadbridge.spanMetres===128&&!initial.threadbridge.onDeck);
 await shot('Rainwood-Threadbridge-Approach');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 for(const k of ['Shift','w'])await p.keyboard.down(k);
 let end,occupied=false;
 try{await wait(async()=>{
  end=await state();const moved=end.player.x-initial.player.x;
  occupied=occupied||end.threadbridge.onDeck;
  if(moved>samples.length*18+2){await shot('walk-'+String(samples.length).padStart(2,'0'));samples.push({moved,state:end.player,onDeck:end.threadbridge.onDeck});}
  return end.player.x>thread.east+15;
 },190000);}finally{for(const k of ['Shift','w'])await p.keyboard.up(k);}
 assert(occupied&&!end.threadbridge.onDeck&&end.liveChunks===121);
 const crossed=end.player.x-initial.player.x;assert(crossed>159);
 await shot('Rainwood-Threadbridge-Egress');
 await open('rainwood-thread-lookout');await shot('Rainwood-Threadbridge-Cascade-View');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({initial,end,samples,crossed,errors,liveKeyboard:['Shift+w'],view:'lookout screenshot after crossing'},null,2)+'\n');
}finally{await b.close();}
