import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const p={scope:'Art-only lane crossing on archived G3 junction; exact donor geometry retained. No southern full plaza, Titan gate replacement or native gameplay.',round5:{commit:'ce1cf050b3',layoutBlob:'5d019a020361c47187ec889f2bc947f82cd9f98a',labBlob:'51a3b4bef1f2d4891172164d10893d98d450a3b9'},pins:{},frames:{}};
const sha=async f=>createHash('sha256').update(await readFile(new URL(f,import.meta.url))).digest('hex');
for(const f of ['./asset-proof.json','../../project/layouts/g3-titan-junction-proof.json','../../scripts/blender/showcase-studies/g3_titan_junction.py','../../public/assets/wildshard-art/g3-titan-lane-junction.glb'])p.pins[f]=await sha(f);
for(const {file,sha256} of JSON.parse(await readFile(new URL('./asset-proof.json',import.meta.url),'utf8')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of ['lane','sweep','enamel'])for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile});
  const errors=[];pg.on('pageerror',e=>errors.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))errors.push(m.text());});
  await pg.goto(url+'?view='+view);await pg.waitForSelector('html[data-frostline="ready"]',{timeout:25000}).catch(e=>{throw Error(errors.join('; ')+' '+e)});
  const r=await pg.evaluate(()=>window.frostlineProof());assert.equal(r.preservedFloorProbes,537);assert.equal(r.newBodyClearRays,495);assert.equal(r.axes,4);
  assert.equal(r.maxFloorStep,.05);assert.ok(r.minimumSampledSoffit>10);assert.equal(r.view,view);assert.deepEqual(errors,[]);
  const key=view+'-'+n;await pg.screenshot({path:out+'/'+key+'.png'});p.frames[key]={viewport:[w,h],...r};console.log(key,r);await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
} finally{await b.close()}
