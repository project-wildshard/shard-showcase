import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {groundAtWalk} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:764,height:444}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>{const q=window.frontierState();return {player:q.player,mode:q.travelMode,air:q.airTravelBudget,vertices:q.drawnTerrainVertices,live:q.liveChunks,region:q.region,cache:q.terrainLatticeCache};});
 const wait=async(f,t=125000)=>{
  for(let until=Date.now()+t;Date.now()<until;){if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,140));}
  throw Error('The airborne terrain budget did not switch as expected.');
 };
 await p.goto(url+'?entry=ochre-fold-rim&graphics=fast',{waitUntil:'domcontentloaded',timeout:120000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const base=await state(),bed=groundAtWalk(base.player.x,base.player.z);
 assert(base.live===121&&!base.air&&base.mode==='walking');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('g');await p.keyboard.down('Space');let up;
 try{up=await wait(async()=>{const q=await state();if(q.player.y>bed+184){await p.keyboard.up('Space');return q;}return null;});}
 finally{await p.keyboard.up('Space');}
 assert(up.air&&up.live===121&&up.vertices<base.vertices*.58&&up.mode==='survey sail');
 const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.944).split(',')[1]);
 await writeFile(out+'/Fast-Airborne-Draw-Budget.jpg',Buffer.from(f,'base64'));
 await p.keyboard.down('c');let down;
 try{down=await wait(async()=>{const q=await state();if(q.player.y<bed+2.55){await p.keyboard.up('c');return q;}return null;});}
 finally{await p.keyboard.up('c');}
 assert(!down.air&&down.vertices===base.vertices);
 await p.keyboard.press('g');
 const land=await wait(async()=>{const q=await state();return q.mode==='walking'&&Math.abs(q.player.y-bed)<.46?q:null;});
 assert(land.live===121&&land.vertices===base.vertices&&land.player.x===base.player.x&&land.player.z===base.player.z);
 assert(land.cache.samples<=land.cache.limit&&land.cache.hits>base.cache.hits);
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({base,up,down,land,percentFewerTerrainVertices:(1-up.vertices/base.vertices)*100,keys:['g','Space','c','g'],errors,noFpsClaim:true},null,2)+'\n');
}finally{await b.close();}
