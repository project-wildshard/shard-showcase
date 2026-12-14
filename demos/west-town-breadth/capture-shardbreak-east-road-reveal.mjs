import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile,stat} from 'node:fs/promises';
const [url,out,framesArg='0',w='900',h='506']=process.argv.slice(2);
const count=Number(framesArg),width=+w,height=+h;
if(!url||!out||!Number.isInteger(count)||count<0||count>320)throw Error('Usage: URL OUTPUT [FRAMES] [WIDTH] [HEIGHT]');
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width,height},deviceScaleFactor:1});
 const error=[];p.on('pageerror',e=>error.push(String(e)));p.on('console',m=>{if(m.type()==='error')error.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+600000;
 while(!(await p.evaluate(()=>document.documentElement.dataset.ready==='true'))){
  if(error.length||Date.now()>end)throw Error('East Road camera startup: '+error.join('\n'));await new Promise(r=>setTimeout(r,450));
 }
 const baseline=await p.evaluate(()=>{const a=window.reviewReceipt();return {walk:a.shardbreakEastRoadReveal,joined:a.joinedProof.totalSamples,
  originalEastRoadProbes:a.eastOutside.eastRoadGroundProbes,missing:a.joinedProof.missing};});
 assert(baseline.joined===1929&&!baseline.missing&&baseline.originalEastRoadProbes>=240);
 assert(baseline.walk.routeMeters>87&&baseline.walk.checkedGeometryRays>7000);
 const views=[];
 for(const [i,t] of [0,.145,.319,.473,.61,.737,.863,1].entries()){
  const view=await p.evaluate(t=>window.shardbreakEastRoadReveal(t),t);views.push(view);
  await p.screenshot({path:out+'/beat-'+i+'.jpg',type:'jpeg',quality:88,timeout:90000});
 }
 assert.deepEqual(error,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({viewport:{width,height},...baseline,views},null,2)+'\n');
 if(count)await mkdir(out+'/frames',{recursive:true});
 for(let k=0;k<count;k++){
  const name=out+'/frames/frame-'+String(k).padStart(3,'0')+'.jpg';
  if(await stat(name).catch(()=>null))continue;
  await p.evaluate(t=>window.shardbreakEastRoadReveal(t),k/Math.max(1,count-1));
  await p.screenshot({path:name,type:'jpeg',quality:86,timeout:90000});
  if(error.length)throw Error(error.join('\n'));
 }
 await writeFile(out+'/motion.json',JSON.stringify({viewport:{width,height},frames:count,pathMeters:baseline.walk.routeMeters,source:'staged in-engine still sequence'})+'\n');
}finally{await b.close();}
