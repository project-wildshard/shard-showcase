import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const fit=JSON.parse(await readFile(new URL('../../project/layouts/e9-beacon-ground-control-proof.json',import.meta.url)));
const pins={...fit.pins,'wsc-kit-007-storm-beacon-control.glb':fit.sha256};
for(const [name,sha] of Object.entries(pins)){
  const bytes=await readFile(new URL('../../public/assets/wildshard-art/'+name,import.meta.url));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),sha);
}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Round 5 anchors in a local art rehearsal; no native weather, device performance, quest or physics result.',pins,frames:{}};
try{
 for(const view of ['court','switch','runoff'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:18000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.stormProof());const k=view+'-'+name;
  await page.screenshot({path:out+'/'+k+'.png'});
  assert.equal(m.view,view);assert.equal(m.hit,m.checked);assert.equal(m.blocked,0,JSON.stringify(m.blockedAt));
  assert.deepEqual(m.entries.map(x=>x.control),[[127,1.32,16],[231,1.32,16],[231,1.32,116],[127,1.32,116]]);
  assert.deepEqual(m.entries.map(x=>x.pedestal),[[126,14],[232,14],[232,118],[126,118]]);
  assert.deepEqual(m.entries.map(x=>x.lit),[true,false,true,false]);
  assert.deepEqual(errors,[]);assert.ok(m.draws<900&&m.triangles<2e6);
  proof.frames[k]={viewport:[w,h],...m};
  if(name==='desktop'&&view==='switch'){
    await page.goto(url+'?view=switch&unlit');await page.waitForSelector('html[data-ready="true"]');
    const s=await page.evaluate(()=>window.stormProof());assert.deepEqual(s.entries.map(x=>x.lit),[false,false,false,false]);
    assert.deepEqual(s.activeLenses,[.35,.35,.35,.35]);
    proof.allReady={activeLenses:s.activeLenses};
  }
  await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close();}
