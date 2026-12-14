import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:826,height:466}}),errors=[],checked=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const entry of ['skyshard-vista','whitecrown-steam-vista','coralglass-wind-vista']){
  const states=[];
  for(const mode of ['legacy','wide']){
   await p.goto(url+'?entry='+entry+'&horizon='+mode+'&graphics=high',{waitUntil:'domcontentloaded',timeout:120000});
   await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:126000});
   const w=await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(window.frontierState())))));
   assert.deepEqual(errors,[]);assert.equal(w.horizon.visible,mode==='wide');assert.equal(w.liveChunks,121);
   states.push(w);const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
   assert(f.length>17500);await writeFile(out+'/'+entry+'-'+mode+'.jpg',Buffer.from(f,'base64'));
  }
  assert.deepEqual(states[0].player,states[1].player);checked.push({entry,identicalPose:true,...states[1].horizon});
 }
 await writeFile(out+'/receipt.json',JSON.stringify({checked,errors},null,2)+'\n');
}finally{await b.close();}
