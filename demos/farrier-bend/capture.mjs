import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={
 '../../project/layouts/w10b-riding-course-study.json':'2e5470d81f6a525194da2c143720c5d245cfb871dcc609a46e747ae2403c868f',
 '../../public/assets/wildshard-art/wsc-prop-043-riding-ring.glb':'55b6d449492bcdff75631b7c55e8b6a8211986552dd050e37c4a147758668813',
 '../../public/assets/wildshard-art/wsc-module-011-riding-fence.glb':'4b080d634287a167eba8cc4690b7fbedd0323244154a7bb96402262b71c4afe0'
};
for(const [file,hash] of Object.entries(pins))
 assert.equal(createHash('sha256').update(await readFile(new URL(file,import.meta.url))).digest('hex'),hash);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'W10b infield static fit. Original 12 m riding geometry, archived checkpoint poses and original fence donors. No riding physics, course triggers, or physical iPhone.',pins,frames:{}};
try{
 for(const view of ['ride','curve','detail'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  await page.goto(url+'?view='+view);await page.waitForSelector('html[data-ready="true"]',{timeout:20000}).catch(e=>{throw Error(errors.join('; '),{cause:e})});
  const m=await page.evaluate(()=>window.farrierProof());const key=view+'-'+name;
  await page.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(m));
  assert.equal(m.view,view);assert.deepEqual(m.origin,[-62,0,-186]);assert.equal(m.radius,38);assert.equal(m.width,12);
  assert.deepEqual(m.slots,[[-28.01471,169,.69791],[-28.01471,203,.69791]]);
  assert.equal(m.samples,1869);assert.equal(m.trackFloor,m.samples);assert.equal(m.trackAddonsClear,m.samples);
  assert.ok(m.minMargin>1.7&&m.verts>8000&&m.fenceCount>60);
  assert.ok(m.draws<250&&m.triangles<525000);assert.deepEqual(errors,[]);
  proof.frames[key]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await b.close()}
