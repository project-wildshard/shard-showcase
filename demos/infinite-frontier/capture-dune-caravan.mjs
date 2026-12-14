import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {duneCaravan} from './dune-caravan-data.mjs';
import {caravanLength,caravanNearest} from './dune-caravan-route.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:802,height:452}}),errors=[],steps=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,ms=115000)=>{
  for(const until=Date.now()+ms;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,146));
  }throw Error('The caravan trail checkpoint not reached.');
 };
 const shot=async name=>{
  const bytes=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.953).split(',')[1]);assert(bytes.length>9400);
  await writeFile(out+'/'+name+'.jpg',Buffer.from(bytes,'base64'));
 };
 async function orient(target){
  const p0=(await state()).player,dx=target[0]-p0.x,dz=target[1]-p0.z,turn=Math.atan2(dx,dz)-p0.yaw;
  const D=-Math.atan2(Math.sin(turn),Math.cos(turn))/.005;
  const n=Math.ceil(Math.max(.01,Math.abs(D))/185);
  for(let i=0;i<n;i++){
   await p.mouse.move(399,214);await p.mouse.down();await p.mouse.move(399+D/n,214,{steps:2});await p.mouse.up();
  }
 }
 await p.goto(url+'?entry=dune-caravan-start&graphics=high',{waitUntil:'domcontentloaded',timeout:119000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const initial=await state();
 assert(initial.caravan?.shadeShelters===3);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await orient(duneCaravan[1]);await shot('Coralglass-Caravan-Trace');
 await p.getByLabel('Graphics detail').selectOption('fast');
 for(let j=1;j<duneCaravan.length;j++){
  const target=duneCaravan[j];await orient(target);
  for(const key of ['Shift','w'])await p.keyboard.down(key);
  let end,min=Infinity,slow=false;
  try{
   end=await wait(async()=>{
    const q=await state(),d=Math.hypot(q.player.x-target[0],q.player.z-target[1]);min=Math.min(min,d);
    if(d<16&&!slow){await p.keyboard.up('Shift');slow=true;}
    if(d<3.5)return q;
    if(d>min+9)throw Error('Player overshot a trail turning point.');
    return null;
   },160000);
  }finally{for(const key of ['w','Shift'])await p.keyboard.up(key);}
  const s=caravanNearest(end.player.x,end.player.z);
  assert(s.distance<6&&end.liveChunks===121);
  steps.push({point:j,along:s.along,player:end.player});
  await shot('walk-'+String(j).padStart(2,'0'));
  console.log('Reached posted contour turn',j,Math.round(s.along),end.region);
 }
 const end=await state();
 assert(end.expeditions.completed.includes('dune-caravan-finished')&&end.caravan.progress>caravanLength-10);
 await p.getByLabel('Graphics detail').selectOption('high');
 await shot('Brasswater-Overland-Arrival');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({initial,end,steps,caravanLength,errors,actualInputs:['pointer turns','Shift','W']},null,2)+'\n');
}finally{await b.close();}
