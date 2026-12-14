import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:852,height:480}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=119000)=>{
  for(let end=Date.now()+t;Date.now()<end;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,137));
  }throw Error('The player’s sky switch did not reach its visual state.');
 };
 async function capture(name){
  const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
  assert(j.length>13000);await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));
 }
 const open=async e=>{
  await p.goto(url+'?entry='+e+'&graphics=high',{waitUntil:'domcontentloaded',timeout:120000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
  return state();
 };
 const day=await open('highfold');assert(!day.blueHour);
 await capture('Highfold-Same-Vantage-Day');
 await p.keyboard.press('t');
 const blue=await wait(async()=>{const q=await state();return q.blueHour&&q.weather==='mountains-blue'?q:null;});
 assert.deepEqual(blue.player,day.player);assert.equal(blue.liveChunks,121);
 await p.waitForTimeout(5000);await capture('Highfold-Player-Blue-Hour');
 const thaw=await open('whitecrown-steam-vista');assert(thaw.blueHour&&thaw.weather.endsWith('-blue'));
 await capture('Whitecrown-Thermals-Beneath-Aurora');
 await p.getByRole('button',{name:'Switch to daylight',exact:true}).click();
 const after=await wait(async()=>{const q=await state();return !q.blueHour?q:null;});
 assert.deepEqual(after.player,thaw.player);
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({switchedAtIdenticalPose:true,playerKey:'t',survivesNavigation:true,coldWeather:blue.weather,second:thaw.weather,live:blue.liveChunks,errors},null,2)+'\n');
}finally{await b.close();}
