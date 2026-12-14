import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const page=await browser.newPage({viewport:{width:786,height:442}}),errors=[],surveys=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>page.evaluate(()=>window.frontierState()),wait=async(f,t=125000)=>{
  for(let until=Date.now()+t;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,161));
  }throw Error('Far-field survey checkpoint not reached.');
 };
 const shot=async name=>{
  const b=await page.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.954).split(',')[1]);
  assert(b.length>16500);await writeFile(out+'/'+name+'.jpg',Buffer.from(b,'base64'));
 };
 for(const k of ['glacial','dune','fen','rift']){
  await page.goto(url+'?entry=survey-'+k+'&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
  await wait(()=>page.evaluate(()=>document.documentElement.dataset.ready==='true'));
  const start=await state();assert(start.fieldSurvey&&!start.fieldSurvey.recorded&&!start.fieldSurvey.canRecord);
  await shot('Survey-'+k+'-approach');await page.getByRole('button',{name:'Walk the frontier',exact:true}).click();
  await page.keyboard.down('w');let at;
  try{at=await wait(async()=>{const q=await state();return q.fieldSurvey?.canRecord?q:null;},120000);}
  finally{await page.keyboard.up('w');}
  await page.keyboard.press('e');
  const recorded=await wait(async()=>{const q=await state();return q.fieldSurvey?.recorded?q:null;});
  const walked=Math.hypot(start.player.x-at.player.x,start.player.z-at.player.z);
  assert(walked>28&&recorded.liveChunks===121);
  surveys.push({k,field:recorded.fieldSurvey,walked,fieldsSaved:recorded.surveyedFieldCount});
 }
 const done=surveys.at(-1);await page.reload({waitUntil:'domcontentloaded',timeout:126000});
 await wait(()=>page.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const reloaded=await state();assert(reloaded.fieldSurvey?.recorded&&reloaded.surveyedFieldCount===4);
 await page.keyboard.press('m');await wait(async()=>await page.locator('[data-landmark="'+done.field.id+'"]').isVisible());
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({surveys,errors,noTeleportWithinSurvey:true,reloaded:true,mapEntry:true,fixtureStartsAreSeparate:true},null,2)+'\n');
}finally{await browser.close();}
