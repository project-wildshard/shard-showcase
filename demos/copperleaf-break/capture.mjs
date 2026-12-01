import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const p={scope:'Art-only Band 2 copperline study; preserves archived E02 assets and both lanes. No new native traversability or gameplay verdict.',pins:{},frames:{}};
const sha=async f=>createHash('sha256').update(await readFile(new URL(f,import.meta.url))).digest('hex');
for(const f of ['./asset-proof.json','../copperline-yard/kit.mjs','../copperline-yard/proof.json',...['wsc-prop-053-e02-dock-face','wsc-prop-054-yard-shed','wsc-prop-009-stacked-pallets','wsc-prop-058-shipping-container','wsc-prop-020-cable-spool','wsc-prop-046-conifer-tree-far'].map(n=>'../../public/assets/wildshard-art/'+n+'.glb')])p.pins[f]=await sha(f);
for(const {file,sha256} of JSON.parse(await readFile(new URL('./asset-proof.json',import.meta.url),'utf8')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of ['shoulder','canopy','coppercaps'])for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const errors=[];pg.on('pageerror',e=>errors.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))errors.push(m.text());});
  const u=new URL(url);u.searchParams.set('habitat',view);
  await pg.goto(u.href);await Promise.race([pg.waitForSelector('html[data-ready="true"]',{timeout:25000}),pg.waitForEvent('pageerror',{timeout:25000}).then(e=>{throw e})]).catch(e=>{throw Error(errors.join('; ')+' '+e)});
  const r=await pg.evaluate(()=>window.copperProof());assert.equal(r.hits,810);assert.equal(r.habitat.view,view);assert.equal(r.habitat.retainedFloorSamples,810);assert.equal(r.habitat.unchangedLaneSections,243);assert.equal(r.habitat.poses.length,2);assert.deepEqual(errors,[]);
  const key=view+'-'+n;await pg.screenshot({path:out+'/'+key+'.png'});p.frames[key]={viewport:[w,h],...r};console.log(key,JSON.stringify(r.habitat));
  await pg.close();
 }
 const pg=await b.newPage();await pg.goto(url);await pg.waitForSelector('html[data-ready="true"]');
 assert.equal(await pg.evaluate(()=>window.copperProof().habitat),null);
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
