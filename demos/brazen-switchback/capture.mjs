import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={
 '../../public/assets/wildshard-art/wsc-kit-003-hover-funbox.glb':'8ca1480074d3641c126ea154268de36705c81495d078fd2d3dbb020bf4d57ebf',
 '../../public/assets/wildshard-art/wsc-kit-003-hover-bowl-24m.glb':'bc914064823498a59ab74252ad034378d5cb16d87f3fe3b8e98e8914edb7deb1',
 '../../public/assets/wildshard-art/wsc-plan-009-grind-rail-flat.glb':'c02b66a68cce2584774e5d1ece699ef110269db53d34f16354d5a80c24dc281a',
 '../../public/assets/wildshard-art/wsc-plan-009-grind-rail-down.glb':'bb93659d6ef511914a2f12f36df7f2c0fd097634dd4d8a7612e6580cfc3f9124',
 '../../public/assets/wildshard-art/wsc-plan-009-grind-rail-kink.glb':'8138b9b6cd67e7b04a71ce8d02f52497024caadf8c9c49807c2fb8e481b69297',
 '../../public/assets/wildshard-art/wsc-prop-032-hoverboard.glb':'b52b733aecf641b084e9d2729aa5dcd9849b993553cc687fd4bb0fd1c77730b3',
 '../../public/assets/wildshard-art/wsc-prop-032-hoverboard-cache-finishes.glb':'11228a7b7921ea5f73aa37a7f2d6d1fe05bad947e2a2ad5c8904ee869648d2a1',
};
for(const [file,hash] of Object.entries(pins))
 assert.equal(createHash('sha256').update(await readFile(new URL(file,import.meta.url))).digest('hex'),hash);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Isolated art fit-up of unchanged rail/terrain donors. No stock map changes, runtime catch, grind, trick scoring or real-device testing.',pins,frames:{}};
try{
 for(const view of ['park','switch','kink','rack'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:20000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.switchbackProof());
  const key=view+'-'+name;console.log(key,JSON.stringify(m));
  assert.equal(m.view,view);assert.equal(m.funbox.max[1],1.8);assert.equal(m.bowl.max[1],3.5);
  assert.equal(m.flat.crownX,12);assert.ok(m.descent.peak>2.08&&m.kink.peak>3.74);
  assert.ok(m.foot===90&&m.foot===m.footPass&&m.lane===729&&m.lane===m.lanePass);
  assert.ok(m.draws<145&&m.triangles<145000);
  assert.deepEqual(errors,[]);
  await page.screenshot({path:out+'/'+key+'.png'});
  proof.frames[key]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await b.close()}
