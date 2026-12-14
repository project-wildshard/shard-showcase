import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:760,height:428}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+560000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Native indexed floor preview did not initialize');
  await new Promise(r=>setTimeout(r,500));
 }
 const report=await p.evaluate(()=>{
  const inputs=[[-130.27,.21],[-115,.35],[-74.83,.31],[-35.37,5.07],[-39.77,12.1],[-37.47,34.02],[-40,34.02],
   [-45.19,27.83],[-38.01,-38.95],[-35.13,90.3],[-98,102],[-117.2,-82.6],[-8.6,.1],[2.95,1.14],[663,769]];
  const checked=inputs.map(([x,z])=>({x,z,...window.nativeFloorGridReview(x,z)}));
  const shot=window.westToShardbreakTour(.408);
  const jpg=document.querySelector('canvas').toDataURL('image/jpeg',.89).split(',')[1];
  return {checked,lastShot:shot.eye,jpg};
 });
 assert.deepEqual(errors,[]);
 assert(report.checked.length===15&&report.checked.every(row=>row.exact&&row.grid.replacedTriangles===0));
 assert(report.checked.filter(row=>row.authored!==null).length>=12);
 assert(report.jpg.length>18000);
 await writeFile(out+'/native-grid-route.jpg',Buffer.from(report.jpg,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({exactMatchingInputs:report.checked,routeCamera:report.lastShot,errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
