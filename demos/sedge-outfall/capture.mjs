import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={'public/assets/wildshard-art/wsc-prop-041-industrial-tank.glb':'d23b541afae7415a170f00782047fd1761558df7148fd396e2495d7544e5feed','demos/plumb-intake/scene.mjs':'470759cbc195996cef843d1bd23d15da368bd942'};
for(const [n,sha] of Object.entries(pins)){
 const bytes=await readFile(new URL('../../'+n,import.meta.url));
 if(n.endsWith('.mjs'))assert.equal(createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),sha);
 else assert.equal(createHash('sha256').update(bytes).digest('hex'),sha,n);
}
pins['demos/plumb-intake/scene.mjs']='470759cbc195996cef843d1bd23d15da368bd942 (Git blob)';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Editorial East E03 stormwater outfall. Surface continuity only; no world placement, traversal, water physics, or physical device.',pins,frames:{}};
try{
 for(const view of ['outlet','bank','crossing'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:25000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  await page.evaluate(()=>window.outfallTick(.9));const m=await page.evaluate(()=>window.outfallProof());const k=view+'-'+name;await page.screenshot({path:out+'/'+k+'.png'});
  console.log(k,JSON.stringify(m));
  assert.equal(m.view,view);assert.equal(m.deckHits,m.deckProbes);assert.equal(m.bridgeHits,m.bridgeProbes);
  assert.deepEqual(m.preservedChannelX,[-7.64,7.64]);assert.equal(m.clock,.9);assert.deepEqual(errors,[]);
  assert.ok(m.draws<600&&m.triangles<800000);
  if(view==='outlet'&&name==='desktop'){
   const a=await page.screenshot();await page.evaluate(()=>window.outfallTick(2.17));const b=await page.screenshot();
   assert.notDeepEqual(a,b);proof.distinctWaterFrames=true;
  }
  proof.frames[k]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
