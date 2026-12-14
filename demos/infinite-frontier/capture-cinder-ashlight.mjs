import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:942,height:530}}),errors=[],checks=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const entry of ['cinder-arch-approach','cinder-fault-low']){
  const q=[];
  for(const [name,opt] of [['Neutral','&cinderLight=legacy'],['Ashlight','']]){
   await p.goto(url+'?entry='+entry+'&graphics=high'+opt,{waitUntil:'domcontentloaded',timeout:125000});
   await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
   const a=await p.evaluate(()=>window.frontierState());
   assert(a.liveChunks===121);q.push(a);
   const px=await p.evaluate(()=>{const gl=document.querySelector('canvas'),c=document.createElement('canvas');c.width=gl.width;c.height=gl.height;const ctx=c.getContext('2d'),x=c.width*.54,y=c.height*.04;ctx.drawImage(gl,0,0);return [...ctx.getImageData(x,y,1,1).data].slice(0,3);});
   assert(px.length===3&&px.every(Number.isFinite));
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.956).split(',')[1]);
   assert(j.length>14500);await writeFile(out+'/'+entry+'-'+name+'.jpg',Buffer.from(j,'base64'));
  }
  assert.deepEqual(q[0].player,q[1].player);assert(q[0].weather!=='ashlight'&&q[1].weather==='ashlight');
  checks.push({entry,before:q[0].weather,after:q[1].weather,cameraUnchanged:true});
 }
 assert(errors.length===0,JSON.stringify(errors).slice(0,2000));
 await writeFile(out+'/receipt.json',JSON.stringify({checks,errors},null,2)+'\n');
}finally{await b.close();}
