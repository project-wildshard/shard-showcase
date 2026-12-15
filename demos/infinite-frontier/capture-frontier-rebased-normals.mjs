import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1100,height:620}}),errors=[],phases=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const v of ['legacy','rebased']){
  await p.goto(url+`?entry=fernreach-lower-rapid&graphics=high&terrain-normals=${v}`,{waitUntil:'domcontentloaded',timeout:125000});
  await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
  const state=await p.evaluate(()=>window.frontierState());
  assert(state.weather==='fernbreak'&&state.fernreachWhitewater?.sprayLayers===24&&state.liveChunks===121);
  let img='';
  for(let j=0;j<23&&img.length<22000;j++){
   img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.970).split(',')[1]);
   if(img.length<22000)await new Promise(r=>setTimeout(r,260));
  }
  assert(img.length>22000&&errors.length===0);
  await writeFile(out+'/Fernreach-Terrain-Normals-'+v+'.jpg',Buffer.from(img,'base64'));
  phases.push({mode:v,camera:state.player});
 }
 assert.deepEqual(phases[0].camera,phases[1].camera);
 await writeFile(out+'/receipt.json',JSON.stringify({phases,unchangedPose:true,errors},null,2)+'\n');
}finally{await b.close();}
