import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const p={scope:'E4 Band 4 archived art envelope with an addition behind the rear wall. No installed path, cover, combat, VFX, or gameplay.',pins:{},frames:{}};
const sha=async f=>createHash('sha256').update(await readFile(new URL(f,import.meta.url))).digest('hex');
const donors=['e4-cover-bay-shell.glb','wsc-prop-057-foundry-furnace.glb','e4-ground-slag-decal.glb'];
for(const f of ['./asset-proof.json','../../project/layouts/e4-cover-bay-proof.json','../../scripts/blender/showcase-studies/band4_cover_bay.py',...donors.map(a=>'../../public/assets/wildshard-art/'+a)])p.pins[f]=await sha(f);
for(const {file,sha256} of JSON.parse(await readFile(new URL('./asset-proof.json',import.meta.url),'utf8')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of ['mouth','cut','damper'])for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile});
  const errors=[];pg.on('pageerror',e=>errors.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))errors.push(m.text());});
  await pg.goto(url+'?view='+view);await pg.waitForSelector('html[data-ashlace="ready"]',{timeout:25000}).catch(e=>{throw Error(errors.join('; ')+' '+e)});
  const r=await pg.evaluate(()=>window.ashlaceProof());assert.equal(r.retainedFloorMatches,851);assert.equal(r.mouthRays,12);assert.equal(r.addedClearRays,155);assert.equal(r.foundationHits,8);
  assert.ok(r.rearSeparation>.10);assert.equal(r.cycleQuaternionX[0],r.cycleQuaternionX[4]);assert.ok(r.cycleQuaternionX[2]>.27);assert.equal(r.view,view);assert.deepEqual(errors,[]);
  const key=view+'-'+n;await pg.screenshot({path:out+'/'+key+'.png'});p.frames[key]={viewport:[w,h],...r};console.log(key,r);await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
} finally{await b.close()}
