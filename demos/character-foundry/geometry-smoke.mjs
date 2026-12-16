import {CATALOG} from './catalog.mjs';
import {BODIES} from './appearance.mjs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {resolve} from 'node:path';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:8000/demos/character-foundry/',out='/tmp/wildshard-character-foundry']=process.argv.slice(2);
if(!/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(origin))throw new Error('Point this smoke test at a local HTTP server.');
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const p=await b.newPage({viewport:{width:1150,height:760}});
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack);});p.on('console',m=>{if(m.type()==='error'&&!m.text().includes('404'))errors.push(m.text());});
await p.route('https://cdn.jsdelivr.net/npm/three@0.187.0/**',async route=>{
 const u=new URL(route.request().url());const relative=u.pathname.split('/three@0.187.0/')[1];
 if(!relative||relative.includes('..'))return route.abort();
 try {await route.fulfill({path:resolve('node_modules/three',relative),contentType:'text/javascript'});}catch{await route.abort();}
});
try{
 await p.goto(origin);
 await p.waitForFunction(()=>document.body.dataset.ready==='true',{},{timeout:50000});
 const result=await p.evaluate(async ()=>{
  const {buildAvatar,BODIES}=await import('./avatar.mjs');
  const {CATALOG,CLASSES}=await import('./catalog.mjs');
  const candidates=CATALOG.filter(i=>i.status==='prototype');
  const counts={items:candidates.length,checks:0,meshes:0,instances:0};
  for(const body of Object.keys(BODIES))for(const item of candidates){
   const c=buildAvatar({body,kit:{[item.slot]:item.id}},CATALOG,CLASSES);
   c.pose(.47,true);c.root.updateMatrixWorld(true);
   const problems=[],materials=new Set();
   c.root.traverse(node=>{
    if(!node.isMesh)return;
    counts.meshes++;
    const g=node.geometry,p=g.getAttribute('position');
    if(!p?.count||!p.array.every(Number.isFinite))problems.push('non-finite vector');
    if(g.index?.array.some(v=>v<0||v>=p.count))problems.push('invalid index');
    if(node.isInstancedMesh){
     counts.instances+=node.count;
     const transforms=node.instanceMatrix?.array,colors=node.instanceColor?.array;
     if(!transforms||transforms.length<node.count*16||!transforms.every(Number.isFinite))problems.push('invalid instance transform');
     if(colors&&(colors.length<node.count*3||!colors.every(Number.isFinite)))problems.push('invalid instance tint');
    }
    g.dispose();
    for(const m of Array.isArray(node.material)?node.material:[node.material])materials.add(m);
   });
   for(const mat of materials)mat.dispose();
   if(problems.length)throw Error(body+'/'+item.id+': '+problems.join(','));
   counts.checks++;
  }
  return counts;
 });
 const modeled=CATALOG.filter(item=>item.status==='prototype').length;
 assert.equal(result.items,modeled);assert.equal(result.checks,modeled*Object.keys(BODIES).length);assert(result.meshes>0);assert(result.instances>0,'Expected at least one authored instanced repeat');
 assert.deepEqual(errors,[]);
 console.log('Indexed geometry and walking pose validation:',JSON.stringify(result));
}finally{await b.close();}
