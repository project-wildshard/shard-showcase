import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:950,height:534}}),errors=[],captures=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [entry,name] of [['blackglass-pier&light=day','Blackglass-Timber-and-Sail'],['reedwater-vista','Reedwater-Tidal-Timber']]){
  await p.goto(url+'?entry='+entry,{waitUntil:'domcontentloaded',timeout:120000});
  for(const dl=Date.now()+120000;!await p.evaluate(()=>document.documentElement.dataset.ready==='true');){
   if(Date.now()>dl||errors.length)throw Error(errors.join('\n')||'Material scene startup expired');
   await new Promise(r=>setTimeout(r,225));
  }
  const q=await p.evaluate(()=>({state:window.frontierState(),photo:document.querySelector('canvas').toDataURL('image/jpeg',.96).split(',')[1]}));
  assert(q.state.liveChunks===121&&q.photo.length>26000);
  await writeFile(out+'/'+name+'.jpg',Buffer.from(q.photo,'base64'));captures.push({entry,name,q:q.state});
 }
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({captures,errors,sameGeometryAndPoses:true},null,2)+'\n');
}finally{await b.close();}
