import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={
 '../../project/layouts/e4-cover-bay-proof.json':'f19f25b01ec15ab8edd81fb0954eac4457dffe29d81df6f55bad73d20c38880b',
 '../vault-forecourt/causeway.mjs':'a6e2c63d65d87485429351b925e6d2f943c612e62ba0f7e50fc800ee36d783f7',
 '../../public/assets/wildshard-art/e4-cover-bay-shell.glb':'f58972a6d877906fa16f28527e8b0e46c78750a5c04aad9a45c641821228cdc9',
 '../../public/assets/wildshard-art/wsc-prop-057-foundry-furnace.glb':'0c47183c8f38699661f527d01b8e85a4891e03ec898cabd028b07568e32b8530'
};
for(const [file,hash] of Object.entries(pins))
 assert.equal(createHash('sha256').update(await readFile(new URL(file,import.meta.url))).digest('hex'),hash);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Static E04 landscape dressing and original causeway clearance. No native placement, collision, fluid simulation or physical iPhone.',pins,frames:{}};
try{
 for(const view of ['arrival','waterline','detail'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  await page.goto(url+'?view='+view);await page.waitForSelector('html[data-ready="true"]',{timeout:20000}).catch(e=>{throw Error(errors.join('; '),{cause:e})});
  const m=await page.evaluate(()=>window.seepProof());const key=view+'-'+name;
  await page.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(m));
  assert.equal(m.view,view);assert.deepEqual(m.arch,[224,-122]);
  assert.ok(Math.abs(m.worldBay[0]-186.43627261251038)<1e-7&&Math.abs(m.worldBay[1]+116.5796015237363)<1e-7);
  assert.ok(Math.abs(m.markerDistance-37.95279087080579)<1e-7&&Math.abs(m.path-32.56018057229056)<1e-7);
  assert.equal(m.checks,567);assert.equal(m.supported,m.checks);assert.equal(m.extraHits,0);
  assert.equal(m.span,243);assert.equal(m.clear,m.span);assert.equal(m.sceneClear,m.span);
  assert.equal(m.reedCount,7);assert.ok(m.draws<380&&m.triangles<240000);assert.deepEqual(errors,[]);
  proof.frames[key]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await b.close()}
