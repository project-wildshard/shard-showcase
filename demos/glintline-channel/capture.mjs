import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const p={scope:'Static W5a catalogue rendering using exact D7 walls, flat channel and contact cues. Foundation and line samples are mesh checks only; no native or live ride claim.',pins:{},frames:{}};
const sha=async f=>createHash('sha256').update(await readFile(new URL(f,import.meta.url))).digest('hex');
const layout='../../project/layouts/',donor='../../public/assets/wildshard-art/';
const proof=JSON.parse(await readFile(new URL(layout+'w5a-launch-channel-proof.json',import.meta.url)));
const inlay=JSON.parse(await readFile(new URL(layout+'w5a-launch-channel-inlay.json',import.meta.url)));
for(const pin of ['./asset-proof.json', layout+'w5a-launch-channel-proof.json', layout+'w5a-launch-channel-inlay.json', ...[proof.file,inlay.file,'wsc-prop-032-hoverboard.glb','wsc-prop-012-deciduous-tree-far.glb'].map(f=>donor+f)])p.pins[pin]=await sha(pin);
assert.equal(p.pins[donor+proof.file],proof.sha);assert.equal(p.pins[donor+inlay.file],inlay.sha256);assert.equal(p.pins[donor+'wsc-prop-032-hoverboard.glb'],'b52b733aecf641b084e9d2729aa5dcd9849b993553cc687fd4bb0fd1c77730b3');
for(const {file,sha256} of JSON.parse(await readFile(new URL('./asset-proof.json',import.meta.url),'utf8')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of ['arrival','cradle','hardware'])for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const errors=[];pg.on('pageerror',e=>errors.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))errors.push(m.text());});
  const u=new URL(url);u.searchParams.set('view',view);
  await pg.goto(u.href);await pg.waitForSelector('html[data-ready="true"],#error:not(:empty)',{timeout:25000});assert.deepEqual(errors,[]);
  const r=await pg.evaluate(()=>window.glintProof());assert.equal(r.view,view);assert.deepEqual(r.kept,{floor:819,wall:1274,cues:78,entrySections:85});assert.deepEqual(r.exactWalls,proof.rows);assert.deepEqual(r.exactFloor,proof.floor);assert.deepEqual(errors,[]);
  const key=view+'-'+n;await pg.screenshot({path:out+'/'+key+'.png'});p.frames[key]={viewport:[w,h],...r};console.log(key,JSON.stringify(r.kept),r.triangles);
  await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
