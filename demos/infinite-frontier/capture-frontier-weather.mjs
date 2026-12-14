import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1080,height:608}}),errors=[],shots=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.addInitScript(()=>localStorage.setItem('wildshard-blackglass-signal','1'));
 const seats=[
  ['brasswater-shore','Brasswater-Haze','oasis'],
  ['blackglass-signal-vista','Blackglass-Dusk','coast'],
  ['highfold-ice-entry','Highfold-Clouds','mountains'],
  ['reedwater-vista','Reedwater-Clouds','fen'],
  ['blackglass-signal-vista','Blackglass-Legacy','legacy'],
  ['brasswater-shore','Brasswater-Legacy','legacy'],
 ];
 for(const [entry,name,expected] of seats){
  await p.goto(url+'?entry='+entry+'&graphics=high&weather='+(expected==='legacy'?'legacy':'regional'),{waitUntil:'domcontentloaded',timeout:120000});
  for(const t=Date.now()+125000;!await p.evaluate(()=>document.documentElement.dataset.ready==='true');){
   if(Date.now()>t||errors.length)throw Error(errors.join('\n')||'Weather scene did not initialize');
   await new Promise(r=>setTimeout(r,205));
  }
  const q=await p.evaluate(()=>({state:window.frontierState(),jpg:document.querySelector('canvas').toDataURL('image/jpeg',.96).split(',')[1]}));
  assert.equal(q.state.weather,expected);
  assert(q.state.liveChunks===121&&q.jpg.length>24000);
  await writeFile(out+'/'+name+'.jpg',Buffer.from(q.jpg,'base64'));shots.push({entry,name,s:q.state});
 }
 assert.deepEqual(shots[1].s.player,shots[4].s.player);
 assert.deepEqual(shots[0].s.player,shots[5].s.player);
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({shots,errors,sameGeometryAndControls:true,matchedPairs:2},null,2)+'\n');
}finally{await b.close();}
