import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const spec=new URL('../../project/layouts/w4a-native-grate-proof.json',import.meta.url);
const {gate,plates,assets:pins}=JSON.parse(await readFile(spec));
assert.equal(createHash('sha256').update(await readFile(spec)).digest('hex'),'da97c8b810876327fd8cccc95869c66679d6e203a25f5b38dafa5eab0c67c420');
for (const [file,expected] of Object.entries(pins)) {
 const b=await readFile(new URL('../../public/assets/wildshard-art/'+file,import.meta.url));
 assert.equal(createHash('sha256').update(b).digest('hex'),expected);
}
pins['w4a-native-grate-proof.json']='da97c8b810876327fd8cccc95869c66679d6e203a25f5b38dafa5eab0c67c420';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Pinned static 2-of-3 W4a plate state. Editorial courtyard, no native puzzle, physics, collision or device pass.',pins,frames:{}};
try{
 for(const view of ['arrival','gate','relay'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:25000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.commonsProof());const k=view+'-'+name;await page.screenshot({path:out+'/'+k+'.png'});
  console.log(k,JSON.stringify(m));
  assert.equal(m.view,view);
  assert.deepEqual(m.plateCenters,plates.map(p=>[p.x,p.z]));
  assert.deepEqual(m.treadTops,[.3225,.3225,.3625]);assert.deepEqual(m.crateBottoms,[.3225,.3225]);
  const expected=[[gate.x-gate.hw,gate.yBottom,gate.z-gate.hd],[gate.x+gate.hw,gate.yTop,gate.z+gate.hd]];
  for(let a=0;a<2;a++)for(let k=0;k<3;k++)assert.ok(Math.abs(m.gateBounds[a][k]-expected[a][k])<.02);
  assert.equal(m.support,465);assert.equal(m.clear,465);assert.equal(m.count,465);
  assert.equal(m.grateSamples,657);assert.ok(m.grateHits>80&&m.grateHits<580);assert.deepEqual(errors,[]);
  assert.ok(m.draws<350&&m.triangles<450000);
  proof.frames[k]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
