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
 const results=await p.evaluate(async ()=>{
  const foundry=await import('./avatar.mjs'),g=await import('./catalog.mjs'),T=await import('three');
  const point=new T.Vector3(),answer=[];
  for(const body of Object.keys(foundry.BODIES)){
   for(const boots of ['', 'ironward-boots-0']){
    const {root,pose}=foundry.buildAvatar({body,kit:boots?{boots}:{}},g.CATALOG,g.CLASSES);
    for(const walking of [false,true]){
     const plant=[];
     for(let step=0;step<(walking?24:1);step++){
      pose(step/24*Math.PI*2,walking);root.updateMatrixWorld(true);let low=Infinity;
      root.traverse(o=>{
       if(!o.geometry)return;
       const bare=o.geometry.getAttribute('shortRest'),isShoe=o.parent?.name.startsWith('foot');
       if((boots&&!isShoe)||(!boots&&!bare))return;
       const verts=o.geometry.getAttribute('position');
       for(let i=0;i<verts.count;i++){
        point.fromBufferAttribute(verts,i).applyMatrix4(o.matrixWorld);
        low=Math.min(low,point.y);
       }
      });
      plant.push(low);
     }
     answer.push({body,boots:Boolean(boots),walking,yMin:Math.min(...plant),yMax:Math.max(...plant)});
    }
   }
  }
  return answer;
 });
 console.log(JSON.stringify(results));
 for(const {yMin,yMax} of results){assert(yMin>-.012);assert(yMax<.006);}
 assert.deepEqual(errors,[]);
}finally{await b.close();}
