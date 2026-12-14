import {makeExpeditionLedger} from './frontier-expeditions.mjs';
const key='wildshard-frontier-expeditions-v1';
export function attachExpeditions(atlas){
 let snapshot={};
 try{snapshot=JSON.parse(localStorage.getItem(key)||'{}')??{};}catch{}
 const ledger=makeExpeditionLedger(snapshot),pop=document.querySelector('#expeditions'),
 list=document.querySelector('#expedition-list'),hint=document.querySelector('#expedition-hud');
 function draw(){
  list.replaceChildren();
  const state=ledger.state();
  for(const r of state.routes){
   const card=document.createElement('section'),h=document.createElement('h3'),blurb=document.createElement('p'),track=document.createElement('button'),help=document.createElement('p');
   h.textContent=r.title;blurb.textContent=r.complete?'Expedition recorded.':(r.next?.name??r.brief);
   track.type='button';track.dataset.route=r.id;
   track.textContent=r.complete?'Complete':r.id===state.active?'Tracking '+r.routesDone+'/'+r.goals.length:'Track '+r.routesDone+'/'+r.goals.length;
   track.disabled=r.complete;
   track.onclick=()=>{if(ledger.track(r.id))save();apply();pop.close();};
   help.textContent=r.next?.hint??'';help.style.opacity='.74';
   card.append(h,blurb);if(help.textContent)card.append(help);card.append(track);list.append(card);
  }
 }
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(ledger.serial()));}catch{}};
 function apply(){
  const r=ledger.current();
  hint.hidden=!r;
  if(!r){atlas.clearTarget();return;}
  hint.textContent=r.complete?r.title+' complete':r.title+' · '+r.next.name;
  if(r.next?.mark)atlas.selectWaypoint(r.next.mark);
  else {
   const prev=atlas.target();
   if(prev&&r.goals.some(g=>g.mark?.id===prev.id))atlas.clearTarget();
  }
 }
 function show(){
  if(pop.open){pop.close();return;}
  atlas.closeMap();draw();pop.showModal();
 }
 document.querySelector('#open-expeditions').onclick=show;
 document.querySelector('#close-expeditions').onclick=()=>pop.close();
 document.querySelector('#clear-expeditions').onclick=()=>{ledger.track(null);save();apply();draw();};
 window.addEventListener('keydown',e=>{if(e.code==='KeyJ'&&!e.repeat){e.preventDefault();show();}});
 if(ledger.current())apply();
 return {
  complete(id){
   const old=ledger.current()?.next?.id;
   if(!ledger.complete(id))return false;
   save();if(old!==ledger.current()?.next?.id)apply();if(pop.open)draw();return true;
  },
  open:()=>pop.open,state:()=>ledger.state(),close:()=>pop.close()
 };
}
