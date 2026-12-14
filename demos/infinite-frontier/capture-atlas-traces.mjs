import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:870,height:560}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=125000)=>{
  for(let until=Date.now()+t;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,142));
  }throw Error('Expected native discovery checkpoint not reached.');
 };
 await p.goto(url+'?entry=survey-glacial&graphics=fast',{waitUntil:'domcontentloaded',timeout:127000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const start=await state(),id=start.fieldSurvey.id;
 assert(!start.fieldSurvey.recorded);
 await p.keyboard.press('m');await wait(async()=>{const q=await state();return q.atlas.open&&q.atlas.ready?q:null;});
 const unknown=p.locator('button[data-landmark="'+id+'"][data-trace]');
 assert(await unknown.isVisible());
 const count=await p.locator('button[data-trace]').count();assert(count>=3&&count<=9);
 await p.screenshot({path:out+'/Frontier-Atlas-Unsurveyed.jpg',type:'jpeg',quality:92});
 await unknown.click();
 const compass=await state();
 assert(!compass.atlas.open&&compass.atlas.target.id===id&&compass.atlas.target.unrecorded);
 assert(Math.hypot(compass.player.x-start.player.x,compass.player.z-start.player.z)<.0001);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('w');let near;
 try{near=await wait(async()=>{
  const q=await state();if(q.fieldSurvey.canRecord){await p.keyboard.up('w');return q;}return null;
 },85000);}finally{await p.keyboard.up('w');}
 assert((await state()).fieldSurvey.canRecord);
 await p.keyboard.press('e');
 const finish=await wait(async()=>{
  const q=await state();return q.fieldSurvey.recorded&&q.atlas.target.id===id&&!q.atlas.target.unrecorded?q:null;
 });
 assert(finish.atlas.target.name===start.fieldSurvey.name&&finish.surveyedFieldCount===1);
 await p.keyboard.press('m');
 await wait(async()=>((await state()).atlas.ready&&!await unknown.count()));
 const recorded=p.locator('button[data-landmark="'+id+'"]:not([data-trace])');
 assert(await recorded.isVisible());
 await p.screenshot({path:out+'/Frontier-Atlas-Named-Survey.jpg',type:'jpeg',quality:92});
 assert.deepEqual(errors,[]);
 const metres=Math.hypot(near.player.x-start.player.x,near.player.z-start.player.z);assert(metres>27);
 await writeFile(out+'/receipt.json',JSON.stringify({id,locatedBeforeVisit:true,unknownCount:count,focusedTarget:compass.atlas.target,recordedTarget:finish.atlas.target,walkedMetres:metres,errors,keys:['m','select trace','w','e','m']},null,2)+'\n');
}finally{await b.close();}
