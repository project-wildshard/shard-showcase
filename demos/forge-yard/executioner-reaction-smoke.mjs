import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5254/demos/forge-yard/',out='/tmp/executioner-reactions']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[
 '--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const runs=[];
try{
 for(const [name,width,height,touch] of [['desktop',1024,650,false],['portrait',402,874,true]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
  p.setDefaultTimeout(70000);
  await p.addInitScript(()=>{
   globalThis.rows=[];
   function read(){
    const d=document.querySelector('#yard')?.dataset;
    if(d?.reactions==='authored'&&globalThis.rows.length<1200){
     const node=document.querySelector('#win');
     globalThis.rows.push({mode:d.reactionMode??'',w:Number(d.reactionBlend??0),
      y:Number(d.reactionHeadY??0),overlay:node&&!node.hidden});
    }
    requestAnimationFrame(read);
   }requestAnimationFrame(read);
  });
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
  const dest=new URL(origin);
  for(const [k,v] of [['opponent','executioner'],['recovery','step'],['costume','glove'],['gait','stalk'],['reaction','play']])dest.searchParams.set(k,v);
  await p.goto(dest.href);
  await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#yard').dataset.state));
  assert.equal(await p.locator('#yard').getAttribute('data-state'),'ready');
  const variant=dest.searchParams.get('face');
  const face=['recessed','cowl'].includes(variant)?variant:null;
  assert.equal(await p.locator('#yard').getAttribute('data-face'),face);
  const attack=p.locator('#attack');
  const box=touch?await attack.boundingBox():null;
  const fire=()=>touch?p.touchscreen.tap(box.x+box.width/2,box.y+box.height/2):p.keyboard.press('Space');
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.gaitMeters>.46);
  for(const hp of [38,19,0]){
   await fire();
   await p.waitForFunction(x=>+document.querySelector('#enemy-hp').textContent===x,hp);
   if(hp)await p.waitForFunction(()=>!document.querySelector('#yard').dataset.heroStrikePhase);
  }
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.reactionHeadY<1.23);
  await p.screenshot({path:`${out}/${name}-defeat.png`});
  await p.waitForFunction(()=>!document.querySelector('#win').hidden);
  const rows=await p.evaluate(()=>globalThis.rows);
  const hitFrames=rows.filter(x=>x.mode==='hit'&&x.w>.25);
  const fall=rows.filter(x=>x.mode==='defeat'&&x.y>0);
  assert(hitFrames.length>2&&fall.length>8);
  assert(fall.some(x=>x.y>1.5&&!x.overlay));
  assert(fall.some(x=>x.y<1.18&&x.overlay));
  assert.deepEqual(errors,[]);
  runs.push({face:face??'previous',viewport:[width,height],trustedTouch:touch,hitSamples:hitFrames.length,
   firstDefeatHeadM:fall[0].y,lastDefeatHeadM:fall.at(-1).y,overlayWaitedForDefeat:true});
  await p.close();
 }
 console.log(JSON.stringify({localOnly:true,actionNames:['Executioner Hit','Executioner Defeat'],runs},null,2));
}finally{await b.close();}
