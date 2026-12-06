import * as T from 'three';
import {drafter,prism,surf,tag} from './rebuilt-block.mjs';
const C=v=>new T.Color(v);
const F=n=>{const x=Math.sin(n*54.873+.784)*36238.78;return x-Math.floor(x);};
const kept={tower08:[-16,-9,-18,-7],tower09:[-16,-9,7,18],gateLane:[-18,0,-6.6,6.6]};
const arch=(x,b,w,shoulder)=>{
 const r=w/2,p=[[x-r,b],[x+r,b],[x+r,shoulder]];
 for(let i=1;i<=20;i++){const a=Math.PI*i/20;p.push([x+r*Math.cos(a),shoulder+r*Math.sin(a)]);}
 return p;
};
const stoneTones=['#a09780','#9a8d76','#a99b7d','#938c77','#a29883','#b09b77'];
function elevation(d,{w,h,id,face,frame}){
 const civic=face==='west',lane=id===8?face==='south':face==='north',primary=civic||lane;
 const limestone=C(id===8?'#a39b82':'#a49b89'),shade=C('#6e6654'),oak=C('#494039');
 const door=(lane?[{x:civic?-.28:.56,w:1.58,b:.064,shoulder:1.92,door:true}]:[]);
 const tiers=civic?[[3.15,1.09],[5.77,1.16],[8.36,1.33]]:lane?[[4.37,.84],[7.0,1.04],[9.05,1.06]]:[[3.68,.67],[7.22,.78],[9.06,.73]];
 const openings=door.concat(tiers.flatMap(([b,w],i)=>{
  const xx=civic?(i===2&&id===9?[0]:[-w*1.73,w*1.73]):lane?[-w*1.32,w*1.32]:face==='east'&&i===1?[-1.02,1.02]:[0];
  return xx.map(x=>({x,b,w,shoulder:b+(civic?.99:.78),door:false}));
 }));
 const v=(x,y)=>new T.Vector2(x,y);
 const profile=new T.Shape([v(-w/2,0),v(w/2,0),v(w/2,h),v(-w/2,h)]);
 for(const q of openings)profile.holes.push(new T.Path(arch(q.x,q.b,q.w,q.shoulder).map(p=>v(...p))));
 d.add('limestone',new T.ExtrudeGeometry(profile,{depth:.47,bevelEnabled:false}).translate(0,0,-.48),shade.clone().lerp(limestone,.63),frame,.013);
 const poly=(m,p,a,z,c)=>d.add(m,prism(p,a,z),c,frame,.023);
 const box=(m,w,h,k,x,y,z,c)=>d.box(m,w,h,k,x,y,z,c,frame);
 const soft=(x,y)=>openings.some(q=>{
  if(y<q.b-.037||y>q.shoulder+q.w/2+.18)return false;
  return Math.abs(x-q.x)<q.w/2+.23;
 });
 // Fit real small ashlar courses around all bays. Leave full dark reveal,
 // rather than drawing brick outlines across the aperture.
 const lines=[0,.234,.459,.681,.916,1.173];
 let blocks=0;
 for(let i=0;i<31;i++){
  const y=i<5?lines[i]:1.17+(i-5)*(h-1.17)/26;
  const top=i<5?lines[i+1]:1.17+(i-4)*(h-1.17)/26;
  const seed=i*21+id*71+face.charCodeAt(0)*4;
  for(let x=-w/2+.006,j=0;x<w/2-.044;j++){
   const end=Math.min(w/2-.008,x+(i<5?.49:.397)+.54*F(seed+j*7)+(j===0&&i%2===0?-.21:0));
   if(end-x>.091&&![x,end,(x+end)/2].some(xx=>[y,top,(y+top)/2].some(yy=>soft(xx,yy)))){
    const bevel=.025+.013*F(seed+j);
    const p=[[x+bevel,y+.021],[end-bevel,y+.014],[end,y+.072],[end-.017,top-.021],[x+bevel,top-.014],[x,y+.107]];
    const hue=limestone.clone().lerp(C(stoneTones[Math.floor(F(seed*19+j*8)*stoneTones.length)]),.43).multiplyScalar((i<5?.82:.93)+.17*F(j*116+seed));
    poly('limestone',p,-.016,(i<5?.092:.025)+.040*F(seed*28+j*2),hue);blocks++;
   }
   x=end+.011;
  }
 }
 for(const [j,q] of openings.entries()){
  const {x,b,w,shoulder,door}=q,r=w/2;
  const path=arch(x,b,w,shoulder);
  poly(door?'oak':'glass',path,-.64,-.59,door?oak:C('#2c3837'));
  for(const sign of [-1,1]){
   for(let i=0,n=door?7:4;i<n;i++){
    const y=b+(i+.5)*(shoulder-b)/n,k=(shoulder-b)/n-.014;
    box('limestone',.166,k,.259,x+sign*(r+.079),y,.044,limestone.clone().multiplyScalar(.81+.21*F(i*16+j*7+sign)));
   }
  }
  for(let i=0;i<13;i++){
   const a=Math.PI*i/13+.012,e=Math.PI*(i+1)/13-.012;
   const outer=r+.165+(i===6?.026:0);
   poly('limestone',[[x+r*Math.cos(a),shoulder+r*Math.sin(a)],[x+outer*Math.cos(a),shoulder+outer*Math.sin(a)],[x+outer*Math.cos(e),shoulder+outer*Math.sin(e)],[x+r*Math.cos(e),shoulder+r*Math.sin(e)]],-.080,.14,limestone.clone().multiplyScalar(.79+.24*F(id*12+j*23+i)));
  }
  box('limestone',w+.27,.11,.27,x,b-.044,.069,limestone.clone().multiplyScalar(.94));
  if(!door){
   box('iron',.049,shoulder-b+r,.074,x,(b+shoulder+r)/2,-.39,oak);
   box('iron',w,.046,.079,x,shoulder-.13,-.39,oak);
  }else{
   for(let i=0;i<10;i++)box('oak',w/10-.011,shoulder-b-.016,.062,x+(i-4.5)*w/10,(shoulder+b)/2,-.53,oak.clone().multiplyScalar(.76+.26*F(i+id)));
   box('iron',w-.06,.079,.08,x,b+.38,-.501,C('#727166'));
  }
 }
 for(const y of [1.14,10.51,10.78]){
  const heavy=y<2,dec=heavy?.086:.168;
  box('limestone',w+(heavy?.021:.064),.122,dec,0,y,dec*.48,limestone.clone().multiplyScalar(heavy?.88:1.03));
 }
 return {face,primary,openingCount:openings.length,blocks};
}
function crown(d,{w,k,h,id,frame}){
 const base=C(id===8?'#8d8571':'#968b77'),cap=C(id===8?'#9b9077':'#a89c84');
 const b=(m,w,h,k,x,y,z,c)=>d.box(m,w,h,k,x,y,z,c,frame);
 // Keep the original roof deck and landmark viewpoints in the middle.
 // Merlons occupy only a perimeter strip, with a lower lane-side wall.
 b('limestone',w+.19,.171,k+.19,0,h+.144,0,cap);
 const top=h+.59;
 for(const hand of [-1,1]){
  const x=hand*(w*.5-.14),z=hand*(k*.5-.14);
  b('limestone',.29,.52,k+.10,x,h+.53,0,base);
  b('limestone',w-.30,.52,.29,0,h+.53,z,base);
  for(let i=0;i<6;i++){
   const zz=(i/5-.5)*(k-.67),xx=(i/5-.5)*(w-.68);
   const corner=i%5===0;
   const depth=id===8&&hand===-1?.54:.64;
   const y=top+.40+(corner?.06:0);
   b('limestone',.41,depth,.74,x,y,zz,cap.clone().multiplyScalar(.87+.21*F(i+id*3)));
   b('limestone',.32,.064,.82,x,y+depth*.5+.031,zz,cap);
   if(!corner){
    b('limestone',.62,depth,.41,xx,y,z,cap.clone().multiplyScalar(.82+.23*F(i*53+id)));
    b('limestone',.69,.065,.31,xx,y+depth*.5+.031,z,cap);
   }
  }
 }
}
function aprons(d,floorY){
 const bounds=[[-18.2,-8.6,-8.13,-7.19],[-18.2,-8.6,7.19,8.13]],samples=[];
 let n=0;
 for(const [a,b,z0,z1] of bounds)for(let row=0;row<3;row++){
  const width=(z1-z0)/3,z=z0+(row+.5)*width;
  for(let x=a+.18*(row%2),i=0;x<b-.12;i++){
   const e=Math.min(b,x+.24+.40*F(row*108+i*39+z)),center=(x+e)/2;
   const ps=[[x+.027,z-width*.47],[e-.025,z-width*.47],[e-.011,z-width*.33],[e-.028,z+width*.47],[x+.031,z+width*.47],[x+.008,z+width*.26]];
   const support=ps.map(([x,z])=>floorY(x,z));
   if(support.every(y=>y!==null&&y>-.07&&y<.20)&&Math.max(...support)-Math.min(...support)<.035){
    const top=.016+.010*F(i*93+row),p=[],ix=[];
    for(let j=0;j<2;j++)for(const [k,[px,pz]] of ps.entries())p.push(j?px*.92+center*.08:px,support[k]+(j?top:.005),j?pz*.94+z*.06:pz);
    for(let k=1;k<5;k++)ix.push(6,6+k+1,6+k);
    for(let k=0;k<6;k++){const q=(k+1)%6;ix.push(k,k+6,q,q,k+6,q+6);}
    d.add('road',surf(p,ix),C(stoneTones[Math.floor(F(i*31+row*13)*stoneTones.length)]).multiplyScalar(.84+.17*F(i+row*82)),null,.021);
    if(i%7===0)samples.push([center,floorY(center,z),z]);n++;
   }
   x=e+.013;
  }
 }
 return {bounds,samples,laid:n,maxRaise:.026};
}
export function renovateCivicGatehouses({scene,base,lots,floorY}){
 const ids=new Set([8,9]),d=drafter(),old=[],count=new Map(),built=[],retainedDecks=[];
 base.traverse(o=>{if(!o.isMesh)return;const id=tag(o,base);if(!ids.has(id))return;if(new RegExp('LOT[^0-9]*0?'+id+'_gatehouse_3$', 'i').test(o.name)){
  retainedDecks.push(o.name);return;
 }
 count.set(id,(count.get(id)??0)+1);old.push(o);});
 if(count.size!==2||retainedDecks.length!==2)throw Error('Need both original civic gatehouse lots');
 for(const id of ids){
  const l=lots[id-1],coords=[l.x0,l.x1,l.z0,l.z1];
  if(coords.some((v,i)=>v!==kept['tower0'+id][i]))throw Error('Gatehouse footprint drifted');
  const w=l.x1-l.x0-.77,k=l.z1-l.z0-.75,h=l.h,cx=(l.x0+l.x1)/2,cz=(l.z0+l.z1)/2;
  const faces=[];
  for(const [face,r,x,z,width] of [['north',Math.PI,cx,l.z0+.375,w],['south',0,cx,l.z1-.375,w],['east',Math.PI*.5,l.x1-.385,cz,k],['west',-Math.PI*.5,l.x0+.385,cz,k]]){
   const frame=new T.Matrix4().makeRotationY(r).setPosition(x,0,z);
   faces.push(elevation(d,{w:width,h,id,face,frame}));
  }
  crown(d,{w,k,h,id,frame:new T.Matrix4().makeTranslation(cx,0,cz)});
  built.push({id,masked:count.get(id),faces});
 }
 let supportCount=0;
 for(let x=-23;x<.0;x+=.32)for(const z of [-4.65,-2.3,0,2.3,4.65]){
  const y=floorY(x,z);
  if(y===null||y<-.086||y>.27)throw Error('Original gate passage is unsupported '+[x,y,z]);
  supportCount++;
 }
 const paving=aprons(d,floorY),group=new T.Group();group.name='Paired civic gatehouses with carved masonry';
 const triangles=d.attach(group);scene.add(group);
 old.forEach(o=>o.visible=false);
 return {built,paving,triangles,supportCount,protectedLane:kept.gateLane,gatePortalChanged:false,retainedDecks,monumentChanged:false,collisionTested:false};
}
