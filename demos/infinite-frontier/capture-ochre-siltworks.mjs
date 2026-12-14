import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:824,height:466}}),errors=[],way=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=127000)=>{
  for(let until=Date.now()+t;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,125));
  }throw Error('Siltworks native checkpoint not reached.');
 };
 const open=async e=>{
  await p.goto(url+'?entry='+e+'&graphics=high',{waitUntil:'domcontentloaded',timeout:126000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 };
 const shot=async name=>{
  const a=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.953).split(',')[1]);
  assert(a.length>8800);await writeFile(out+'/'+name+'.jpg',Buffer.from(a,'base64'));
 };
 await open('ochre-siltworks-entry');const initial=await state();
 assert(initial.siltworks?.terraceShells===3&&!initial.siltworks.working);
 await shot('Ochre-Siltworks-Approach');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel('Graphics detail').selectOption('fast');
 await p.keyboard.down('Shift');await p.keyboard.down('w');let approach,slow=false;
 try{approach=await wait(async()=>{
  const q=await state(),m=q.player.z-initial.player.z;
  if(q.siltworks?.canTurn){await p.keyboard.up('w');return q;}
  if(m>111&&!slow){slow=true;await p.keyboard.up('Shift');}
  if(m>way.length*25+2&&m<110){await shot('foot-'+way.length);way.push({m,position:q.player});}
  return null;
 },160000);}
 finally{await p.keyboard.up('Shift');await p.keyboard.up('w');}
 assert((await state()).siltworks.canTurn);
 await p.keyboard.press('e');
 const on=await wait(async()=>{const q=await state();return q.siltworks?.working&&q.siltworks.wheelAngle>approach.siltworks.wheelAngle+.24?q:null;});
 assert(on.expeditions.completed.includes('ochre-siltworks-running')&&on.liveChunks===121);
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Ochre-Siltworks-Intake');
 await open('ochre-siltworks-court');const court=await state();assert(court.siltworks.working);
 await shot('Ochre-Siltworks-Sunlit-Court');
 await open('ochre-siltworks-wheel-view');
 await wait(async()=>{const q=await state();return q.siltworks?.wheelAngle>.13;});
 await shot('Ochre-Siltworks-Working-Wheel');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({initial,approach,on,way,walk:approach.player.z-initial.player.z,errors,keys:['Shift+w','w','e'],courtAndWheelInspection:true},null,2)+'\n');
}finally{await b.close();}
