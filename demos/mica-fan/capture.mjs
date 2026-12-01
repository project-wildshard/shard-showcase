import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const [url,out,receipt]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const p={scope:'W8b retained art-only south pitches and cedar rests. No climb simulation.',pins:{},frames:{}};
const sha=async f=>createHash('sha256').update(await readFile(new URL(f,import.meta.url))).digest('hex');
for(const f of ['./asset-proof.json','./w8b-context.glb','../../scripts/blender/rock-scramble/build.py','../../scripts/blender/west-climb-rock/expected.json'])p.pins[f]=await sha(f);
p.rebuild=JSON.parse(await readFile(receipt,'utf8'));assert.equal(p.rebuild.nodes,7);assert.equal(p.rebuild.pitches.length,3);
for(const {file,sha256} of JSON.parse(await readFile(new URL('./asset-proof.json',import.meta.url),'utf8')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of ['foot','ridge','fronds'])for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile});
  const errors=[];pg.on('pageerror',e=>errors.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))errors.push(m.text());});
  await pg.goto(url+'?view='+view);await pg.waitForSelector('html[data-mica="ready"]',{timeout:25000}).catch(e=>{throw Error(errors.join('; ')+' '+e)});
  const r=await pg.evaluate(()=>window.micaProof());assert.equal(r.retainedPitchMatches,585);assert.equal(r.retainedRestSamples,42);assert.equal(r.newClearCrosschecks,351);
  assert.ok(r.minimumFanAndFernBBoxMargin>3);assert.equal(r.rootedPlacementCount,10);assert.equal(r.view,view);assert.deepEqual(errors,[]);
  const key=view+'-'+n;await pg.screenshot({path:out+'/'+key+'.png'});p.frames[key]={viewport:[w,h],...r};console.log(key,r);await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
} finally{await b.close()}
