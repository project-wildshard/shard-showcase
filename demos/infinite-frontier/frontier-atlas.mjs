import {chartedSurveySites} from './frontier-survey-cells.mjs';
import {atlasToPixel,atlasToWorld,atlasSpans,landmarks,bearingTo} from './frontier-atlas-model.mjs';
const format=m=>m<1000?Math.round(m)+' m':(m/1000).toFixed(1)+' km';
export function attachFrontierAtlas(player,showCompass,fieldSurvey=()=>[]){
 const pop=document.querySelector('#frontier-atlas'),plot=document.querySelector('#atlas-canvas'),ctx=plot.getContext('2d'),markers=document.querySelector('#atlas-landmarks');
 const note=document.querySelector('#atlas-note'),left=document.querySelector('#atlas-out'),right=document.querySelector('#atlas-in'),open=document.querySelector('#open-atlas');
 let zoom=3,generation=0,origin=null,target=null,worker,lastImage=null,lastLayout=null,traces=[],localKnown=[],rumors=[],rumorsReady=false;
 const pin=(a,s,label)=>{
  const p=atlasToPixel(origin,a.x,a.z),scale=plot.width/origin.width;
  if(p.u<4||p.v<4||p.u>origin.width-4||p.v>origin.height-4)return;
  const [x,y]=[p.u*scale,p.v*scale];
  ctx.fillStyle=s;ctx.beginPath();
  if(a.unrecorded){ctx.moveTo(x,y-4.5);ctx.lineTo(x+4.5,y);ctx.lineTo(x,y+4.5);ctx.lineTo(x-4.5,y);ctx.closePath();}
  else if(a.rumor){ctx.moveTo(x-4.8,y+3.6);ctx.lineTo(x,y-5.1);ctx.lineTo(x+4.8,y+3.6);ctx.closePath();}
  else ctx.arc(x,y,label?4.2:3,0,Math.PI*2);
  ctx.fill();
  ctx.strokeStyle='#ece4ce';ctx.lineWidth=1.13;ctx.stroke();
  if(label&&p.u*scale+118<plot.width){
   ctx.fillStyle='#181c19';ctx.font='600 13px system-ui';ctx.fillText(label,x+8,y-3);
  }
 };
 function finishCanvas(){
  if(!lastImage||!origin||!lastLayout||lastLayout.span!==origin.span)return;
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(lastImage,0,0,plot.width,plot.height);
  for(const a of landmarks)pin(a,'#a07843',zoom<=1?a.name:null);
  for(const a of localKnown)pin(a,'#4f7668',zoom<=1?a.name:null);
  for(const a of traces)pin(a,'#6d859e',null);
  for(const a of rumors)pin(a,'#795749',zoom<=1?a.name:null);
  pin(player(),'#eac763','You');
  if(target)pin(target,'#a33a36','Marker');
 }
 function listMarkers(){
  const p=player();
  markers.replaceChildren();
  for(const a of [...landmarks,...localKnown,...traces,...rumors].map(a=>({...a,m:bearingTo(p,a).walk})).sort((a,b)=>a.m-b.m)){
   const b=document.createElement('button');b.type='button';b.dataset.landmark=a.id;
   if(a.unrecorded)b.dataset.trace='untouched';
   if(a.rumor)b.dataset.rumor='exchange';
   b.textContent=a.name+(a.rumor?' (unvisited)':'')+' · '+format(a.m);
   b.onclick=()=>{setTarget(a);pop.close();};markers.append(b);
  }
 }
 function view(){
  if(!worker){
   worker=new Worker(new URL('./frontier-atlas-worker.mjs',import.meta.url),{type:'module'});
   worker.onmessage=({data})=>{
    if(data.generation!==generation)return;
    if(data.error){note.textContent=data.error;return;}
    if(data.rumors){
     rumors=data.rumors;rumorsReady=true;finishCanvas();listMarkers();
     note.textContent=(origin.span/1000)+' km across · diamonds are field traces · triangles are unvisited exchanges';
     return;
    }
    lastLayout=data.layout;
    const c=document.createElement('canvas');c.width=origin.width;c.height=origin.height;
    const tx=c.getContext('2d'),colour=new Uint8ClampedArray(data.result);
    tx.putImageData(new ImageData(colour,c.width,c.height),0,0);
    lastImage=c;finishCanvas();
    note.textContent=(origin.span/1000)+' km across · diamonds are field traces · charting exchanges…';
   };
   worker.onerror=()=>{note.textContent='Terrain map could not be drawn.';};
  }
  const p=player(),width=298,height=180,span=atlasSpans[zoom];
  origin={x:p.x,z:p.z,width,height,span};
  localKnown=fieldSurvey();traces=chartedSurveySites(origin,localKnown);rumors=[];rumorsReady=false;
  note.textContent='Drawing a local terrain survey…';
  generation++;worker.postMessage({generation,layout:origin,known:localKnown.map(o=>o.id)});
  left.disabled=zoom===atlasSpans.length-1;right.disabled=zoom===0;
  listMarkers();
 }
 function setTarget(a){target=a;update();finishCanvas();}
 function update(){
  if(!target){showCompass(null);return;}
  const b=bearingTo(player(),target),heading=((b.bearing*180/Math.PI)%360+360)%360;
  showCompass({name:target.name,heading:Math.round(heading)%360,relative:b.relative,distance:b.walk,text:format(b.walk),x:target.x,z:target.z});
 }
 const show=()=>{
  if(pop.open)pop.close();else{document.querySelector('#expeditions')?.close();pop.showModal();view();}
 };
 open.onclick=show;
 left.onclick=()=>{if(zoom<atlasSpans.length-1){zoom++;view();}};
 right.onclick=()=>{if(zoom>0){zoom--;view();}};
 document.querySelector('#close-atlas').onclick=()=>pop.close();
 document.querySelector('#clear-atlas').onclick=()=>{target=null;update();finishCanvas();};
 plot.onclick=e=>{
  if(!origin||!lastLayout||lastLayout.span!==origin.span)return;
  const b=plot.getBoundingClientRect(),q=atlasToWorld(origin,(e.clientX-b.left)/b.width*origin.width,(e.clientY-b.top)/b.height*origin.height);
  let nearest=null,dist=12*origin.span/b.width;
  for(const a of [...traces,...localKnown,...landmarks,...rumors]){
   const r=Math.hypot(a.x-q.x,a.z-q.z);
   if(r<dist){nearest=a;dist=r;}
  }
  setTarget(nearest??{name:'Survey pin',...q});pop.close();
 };
 window.addEventListener('keydown',e=>{if(e.code==='KeyM'&&!e.repeat){e.preventDefault();show();}});
 return {update,isOpen:()=>pop.open,target:()=>target,mapReady:()=>lastImage!==null,rumorCount:()=>rumors.length,rumorsReady:()=>rumorsReady,span:()=>atlasSpans[zoom],closeMap:()=>pop.close(),selectWaypoint:setTarget,clearTarget:()=>setTarget(null)};
}
