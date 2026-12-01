import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const from=p=>new URL(p,import.meta.url),read=p=>readFile(from(p)),json=async p=>JSON.parse(await read(p)),sha=async p=>createHash('sha256').update(await read(p)).digest('hex');
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'W10b Foxglove Bank browser art staging only. Exact source oval reconstruction; no gameplay or deployment verdict.',pins:{},frames:{}};
const ref='../../project/layouts/w10b-riding-course-study.json',layout=await json(ref);
for(const k of ['ring','gantry','timer','jump','oak','conifer']){
 const donor=layout.donor_meshes[k];p.pins[donor.path]=await sha('../../'+donor.path);assert.equal(p.pins[donor.path],donor.sha256);
}
for(const f of [ref,'../../scripts/blender/west-scene-r02/assemble.py','asset-proof.json'])p.pins[f]=await sha(f);
for(const {file,sha256} of (await json('asset-proof.json')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'["--no-sandbox","--enable-unsafe-swiftshader"]')});
try{
 for(const view of ['shoulder','overview','bells'])for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const err=[];pg.on('pageerror',e=>err.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))err.push(m.text());});
  const u=new URL(url);u.searchParams.set('view',view);await pg.goto(u.href);
  await pg.waitForSelector('html[data-ready="true"]',{timeout:30000}).catch(e=>{throw Error(err.join('; ')+' '+e)});
  const r=await pg.evaluate(()=>window.bankProof());assert.equal(r.view,view);assert.equal(r.laneProbes,704);
  assert.equal(r.trackVertices,384);assert.equal(r.bankProbes,364);assert.ok(r.gradeDelta<.001);assert.ok(r.minSetback>=2.8);assert.deepEqual(err,[]);
  const key=view+'-'+n;p.frames[key]={viewport:[w,h],...r};await pg.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(r));await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
