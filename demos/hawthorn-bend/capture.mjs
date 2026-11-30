import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={'w08-hook-one-pinned.glb': '9fa87e6ed8b085f29931815515938ae6147d6fdd8f18846c7a54aa72afecc332', '../../public/assets/wildshard-art/w7a-pole-one-perch.glb': '3b50f9befceb6b32e06d6fad638259fa6f6d54adcbe050b1ed7b313140f9a85a', '../../project/layouts/w7a-pole-one-perch-proof.json': '798c79fb17519778dfc98e5902d4a5f31c849df7ebae63af84dc9397bcf1d242'};

for (const [file,expected] of Object.entries(pins)) {
 const b=await readFile(new URL(file,import.meta.url));
 assert.equal(createHash('sha256').update(b).digest('hex'),expected);
}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Extracted W08 pole and candidate perch. Static art, deck, path and sightline geometry probes; not native grapple, collision or phone testing.',pins,frames:{}};
try{
 for(const view of ['path','perch','thorn'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:25000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.hawthornProof());const k=view+'-'+name;await page.screenshot({path:out+'/'+k+'.png'});
  console.log(k,JSON.stringify(m));
  assert.equal(m.view,view);assert.deepEqual(m.anchor,[-150,12,-44]);assert.deepEqual(m.start,[-142,-22]);
  assert.deepEqual(m.deck,{x:-151,y:4.4,z:-46.62,width:3.4,length:2.24});
  assert.equal(m.deckSamples,63);assert.equal(m.deckPass,m.deckSamples);
  assert.equal(m.paths,468);assert.equal(m.floor,m.paths);assert.equal(m.clear,m.paths);
  assert.equal(m.sightSamples,25);assert.equal(m.sights,m.sightSamples);assert.deepEqual(errors,[]);
  assert.ok(m.draws<350&&m.triangles<520000);
  proof.frames[k]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
