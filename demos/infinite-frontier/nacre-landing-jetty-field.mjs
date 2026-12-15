import {STAVEHAVEN} from './nacre-stavehaven-field.mjs';
import {nacreSeat,nacreLocal,nacreShore,smoothNacre as sm} from './nacre-sound-field.mjs';
export const landingJetties=[{s:-1527,key:'west',name:'Salt Landing',w:2.9,start:46,end:-103},{s:-825,key:'east',name:'Glass Beach Jetty',w:2.62,start:49,end:-94},
 {s:STAVEHAVEN.s-173,shore:STAVEHAVEN.v+214,axis:-1,key:'stavehaven',name:'Stavehaven Landing',w:2.70,start:20,end:-55}]
 .map(a=>({...a,shore:a.shore??nacreShore(a.s),id:'nacre-landing-'+a.key,...nacreSeat(a.s,(a.shore??nacreShore(a.s))-23*(a.axis??1))}));
export function nacreJettySeat(a,d,l=0){const k=a.axis??1;return nacreSeat(a.s+k*l,a.shore+k*d);}
export const nacreJettyDeck=(a,d)=>a.key==='stavehaven'?8.57+3.43*sm(-18,19,d):8.57+(a.key==='west'?1.62:1.42)*sm(-54,41,d);
export function landingJettyFor(x,z,range=480){
 return landingJetties.find(a=>Math.hypot(a.x-x,a.z-z)<range);
}
export function nacreJettyFloor(x,z,native,feet){
 const p=nacreLocal(x,z);
 for(const a of landingJetties){
  const u=(p.v-a.shore)*(a.axis??1);
  if(Math.abs(p.s-a.s)>a.w||u>a.start+.18||u<a.end-.12)continue;
  const h=nacreJettyDeck(a,u);
  if(feet<h-1.11)continue;
  return Math.max(native,h);
 }
 return native;
}
export function nacreJettyClear(s,x,z){
 const a=landingJettyFor(s.x,s.z,150);if(!a)return true;
 const p=nacreLocal(s.x,s.z),d=(p.v-a.shore)*(a.axis??1);
 if(d>a.start-12||d<a.end+.84||Math.abs(p.s-a.s)>a.w+.14||s.y<nacreJettyDeck(a,d)-.39)return true;
 const q=nacreLocal(x,z),u=(q.v-a.shore)*(a.axis??1);return (u>a.start-11||u<a.end+.55)||Math.abs(q.s-a.s)<a.w-.18;
}
export function landingJettyEntry(which=0){
 const a=landingJetties[which],p=nacreJettySeat(a,a.start+3),q=nacreJettySeat(a,a.end);
 return {...p,yaw:Math.atan2(q.x-p.x,q.z-p.z),pitch:-.067};
}
