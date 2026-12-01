import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={
 '../rook-parade/commons.mjs':'539c7ef752bb04b3948f540b9352128c5c5638ea17b92d6e048e3d415780090e',
 '../../public/assets/wildshard-art/quest-board.glb':'84b82ec701da4529f5d9403e137d10a28ea370b87ada4ba28f837dc0ba1472aa'
};
for(const [file,hash] of Object.entries(pins))
 assert.equal(createHash('sha256').update(await readFile(new URL(file,import.meta.url))).digest('hex'),hash);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Static Brasswick Commons fixture and civic approach study. No publishing interaction, workshop gameplay, native collision or physical iPhone.',pins,frames:{}};
try{
 for(const view of ['court','workshop','detail'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  await page.goto(url+'?view='+view);await page.waitForSelector('html[data-ready="true"]',{timeout:20000}).catch(e=>{throw Error(errors.join('; '),{cause:e})});
  const m=await page.evaluate(()=>window.pressProof());const key=view+'-'+name;
  await page.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(m));
  assert.equal(m.view,view);assert.deepEqual(m.questWorld,[-36,17]);assert.deepEqual(m.otherCivic,[[-36,17],[-26,-17],[-42,-18],[-54,-12]]);
  assert.equal(m.empty,12);assert.deepEqual(m.plaza,[40,40]);
  assert.equal(m.samples,703);assert.equal(m.samples,m.supports);assert.equal(m.newHits,0);assert.equal(m.lanesClear,81);
  assert.ok(m.draws<570&&m.triangles<530000);assert.deepEqual(errors,[]);
  proof.frames[key]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await b.close()}
