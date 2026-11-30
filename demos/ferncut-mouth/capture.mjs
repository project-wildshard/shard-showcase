import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pin='e0f7aefe417cb554be390bb1fa8044648a939b821014e0f68c385533d296a508';
const file=new URL('../../project/layouts/w9a-rock-squeeze-study.json',import.meta.url);
assert.equal(createHash('sha256').update(await readFile(file)).digest('hex'),pin);
const pins={'w9a-rock-squeeze-study.json':pin};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Rebuilt south W9a liner stations 43 to 60 and editorial approach. Point probes, not native player or physical device.',pins,frames:{}};
try{
 for(const view of ['approach','return','detail'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:25000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.ferncutProof());const k=view+'-'+name;await page.screenshot({path:out+'/'+k+'.png'});
  console.log(k,JSON.stringify(m));
  assert.equal(m.view,view);assert.equal(m.walk,m.walkTotal);assert.equal(m.clear,m.walkTotal);
  assert.equal(m.ramp,m.rampTotal);assert.equal(m.facade,m.facadeTotal);assert.deepEqual(errors,[]);
  assert.ok(m.draws<350&&m.triangles<450000);
  proof.frames[k]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
