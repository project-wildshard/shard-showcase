import * as T from 'three';
import {mat,mesh,box,rod,batch,seed} from '../bracken-deck/kit.mjs';
const ash=['#ada69a','#8f8e88','#b3afa4','#9c9b91','#c0b7a8','#878b88'].map(c=>mat(c,.91));
const seam=mat('#545956',.94),metal=mat('#293c43',.58,.45),silver=mat('#829a9b',.55,.42);
const light=mat('#bdebf0',.38);light.emissive.set('#63c1db');light.emissiveIntensity=.83;
const blue=mat('#416f81',.65,.24),enamel=mat('#9bb4af',.6,.15);
// One small tile is shared across the six limestone shades. Bake the marked stone
// grain into the portable material rather than depending on a Three-only shader.
function stoneGrain(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=192;
 const ctx=canvas.getContext('2d'),px=ctx.createImageData(192,192);
 for(let y=0;y<192;y++)for(let x=0;x<192;x++){
  const low=Math.sin(.098*x+Math.sin(y*.051))*Math.sin(.06*y+.021*x);
  const band=Math.sin(y*.28+2*Math.sin(x*.048));
  const grain=seed(x+y*192);
  const pin=grain<.035?29:0;
  const v=228+low*12+band*8+(grain-.5)*19-pin,o=(x+192*y)*4;
  px.data.set([v+4,v+1,v-2,255],o);
 }
 ctx.putImageData(px,0,0);
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;
 for(const m of ash)m.map=tex;
}
const blade=(g,m,p,d,z,b=.03)=>{const o=mesh(g,new T.ExtrudeGeometry(new T.Shape(p.map(a=>new T.Vector2(...a))),{depth:d,bevelEnabled:!!b,bevelSize:b,bevelThickness:b,bevelSegments:1,curveSegments:4}),m);o.position.z=z-d/2;return o};
function wedge(g,m,a,b,r,R,y,d,z){
 const p=[];for(let i=0;i<=5;i++){const t=a+(b-a)*i/5;p.push([R*Math.cos(t),y+R*Math.sin(t)])}
 for(let i=5;i>=0;i--){const t=a+(b-a)*i/5;p.push([r*Math.cos(t),y+r*Math.sin(t)])}
 return blade(g,m,p,d,z,.042);
}
function pier(g,s){
 const x=s*8.61;
 for(let i=0;i<9;i++){
  const taper=1-i/30;
  const w=(i===0?2.28:1.82)*taper,d=(i===0?3.34:2.89)*taper;
  const y=.37+i*.71;
  const B=blade(g,ash[(i+4*(s>0))%ash.length],[[x-w/2,y-.336],[x+w/2,y-.336],[x+w/2-.035,y+.333],[x-w/2+.055,y+.333]],d,0,.04);
  B.position.x=(seed(i+38*s)-.5)*.025;
  for(const side of [-1,1]){
   box(g,seam,x+(i%2?.17:-.25),y,side*(d/2+.01),.019,.64,.023);
   if(i%3===1)box(g,metal,x-s*.22,y,side*(d/2+.032),.42,.12,.061);
  }
 }
 for(const y of [.83,5.98])box(g,metal,x,y,0,1.98,.18,3.13);
 for(const k of [-1,1])rod(g,silver,[x+s*.63,1.0,k*.82],[x+s*.65,5.82,k*.82],.035,.033,10);
}
export function arch(){
 stoneGrain();
 const g=new T.Group();g.name='WSC-MODULE-075 Frostline limestone signal arch';
 pier(g,-1);pier(g,1);
 for(let i=0;i<23;i++){
  const a=(i+.03)*Math.PI/23,b=(i+.97)*Math.PI/23;
  wedge(g,ash[(i*7+Math.floor(i/4))%6],a,b,7.66,9.04+(i===11?.23:seed(i)*.094),5.94,2.21,0);
  for(const side of [-1,1]){
   wedge(g,i%7===0?enamel:blue,a,b,8.48,8.78,5.94,.09,side*1.15);
   const t=(a+b)/2;
   rod(g,silver,[8.91*Math.cos(t),5.94+8.91*Math.sin(t),side*1.135],[8.91*Math.cos(t),5.94+8.91*Math.sin(t),side*1.20],.044,.033,9);
  }
 }
 for(const side of [-1,1]){
  for(let i=0;i<17;i++)wedge(g,i%4?metal:silver,(i+.031)*Math.PI/17,(i+.972)*Math.PI/17,7.65,7.82,5.94,.18,1.115*side);
  for(const sign of [-1,1]){
   const x=sign*8.6;
   blade(g,metal,[[x-.49,2.10],[x+.49,2.10],[x+.49,4.01],[x,4.38],[x-.49,4.01]],.14,side*1.27);
   for(let i=0;i<3;i++)box(g,i===1?light:enamel,x+(i-1)*.21,3.26,side*1.355,.054,1.0+(i===1?.27:0),.025);
  }
 }
 return batch(g);
}
export function beacon(){
 const g=new T.Group();g.name='WSC-PROP-126 Frostline enamel wayfinder';
 for(const z of [-.12,.12]){
  blade(g,metal,[[-.62,.12],[-.62,1.01],[-.48,1.26],[.48,1.26],[.62,1.01],[.62,.12],[.40,0],[-.40,0]],.11,z,.048);
  blade(g,blue,[[-.52,.23],[-.52,.96],[-.38,1.15],[.38,1.15],[.52,.96],[.52,.23],[.32,.09],[-.32,.09]],.04,z*1.59,.027);
  const s=z<0?-1:1;
  for(let i=0;i<3;i++)blade(g,light,[[-.37,.46+.18*i],[0,.24+.18*i],[.37,.46+.18*i],[.37,.53+.18*i],[0,.34+.18*i],[-.37,.53+.18*i]],.025,s*.228,.013);
  for(const x of [-.453,.453])for(const y of [.28,.93])rod(g,silver,[x,y,s*.201],[x,y,s*.235],.035,.026,9);
 }
 for(const x of [-.49,.49])rod(g,metal,[x,.34,-.23],[x,.34,.23],.051,.051,10);
 return batch(g);
}
