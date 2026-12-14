import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:760,height:428},deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+650000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Civic Square review timed out');
  await new Promise(r=>setTimeout(r,500));
 }
 const indexedFloorControl=await p.evaluate(()=>{
  if(!window.nativeFloorGridReview)return null;
  const coords=[[-130.27,.21],[-115,.35],[-75.1,.26],[-58.76,.42],[-45.27,.35],[-40.7,3.85],[-36.76,3.85],
   [-34,2.5],[-33.8,3.86],[-30.1,3.89],[-26.9,3.88],[-18.97,.43],[-37.47,34.02],[-44.7,25.88],
   [-35.4,-39.18],[-98,102],[2.95,1.14],[663,769]];
  return coords.map(([x,z])=>({x,z,...window.nativeFloorGridReview(x,z)}));
 });
 if(indexedFloorControl){
  assert(indexedFloorControl.length===18&&indexedFloorControl.every(x=>x.exact&&x.grid.replacedTriangles===0));
  assert(indexedFloorControl.filter(x=>x.authored!==null).length>=14);
 }
 let proof;
 for(const id of ['walkWest','courts','nearBeacon','easternBack'])for(const mode of id==='nearBeacon'?['base','stone','both']:['base','both']){
  const {pose,img}=await p.evaluate(([id,mode])=>({pose:window.civicGardenSquareReview(id,mode),img:document.querySelector('canvas').toDataURL('image/jpeg',.92).split(',')[1]}),[id,mode]);
  proof??=pose.squareArt;assert.deepEqual(proof,pose.squareArt);
  assert.equal(proof.coveredTrees.rootedPlaneCourts,2);assert(proof.coveredTrees.matureCanopy&&proof.coveredTrees.nativeCivicPathUnchanged);
  assert(proof.stone.groundSamples>180&&!proof.stone.collisionChanged&&proof.stone.oldMeshesStay);
  assert(img.length>15_000);assert.deepEqual(errors,[]);
  await writeFile(out+'/'+id+'-'+mode+'.jpg',Buffer.from(img,'base64'));
 }
 await writeFile(out+'/in-engine-visual-and-floor-receipt.json',JSON.stringify({square:proof,indexedFloorControl,consoleErrors:errors},null,2)+'\n');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({square:proof,indexedFloorControl,consoleErrors:errors},null,2)+'\n');
}finally{await b.close();}
