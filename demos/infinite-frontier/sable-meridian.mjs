import * as T from 'three';
import {hash,SEED,groundAtWalk} from './world.mjs';
import {meridian,courtY,wheel,meridianDeck,meridianGateAngles,inMeridianGate} from './sable-meridian-field.mjs';
const tau=Math.PI*2,V=(a,b,c)=>new T.Vector3(a,b,c),C=s=>new T.Color(s),mix=T.MathUtils.lerp;
const basin=[C('#574c40'),C('#746658'),C('#918574'),C('#a09382'),C('#82745f')];
const dark=[C('#262625'),C('#50483f'),C('#383631'),C('#524944')];
const sea=[C('#415d51'),C('#577369'),C('#6f7d68'),C('#718c78')];
const stone=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
const brass=new T.MeshStandardMaterial({color:'#8e7646',metalness:.59,roughness:.49});
const obsidian=new T.MeshStandardMaterial({color:'#303634',metalness:.16,roughness:.74});
const patina=new T.MeshStandardMaterial({color:'#4c6d63',metalness:.28,roughness:.68});
const light=new T.MeshBasicMaterial({color:'#f0cd85'});
const tint=(a,b,p=basin)=>p[Math.floor(hash(a,b,SEED+2591)*p.length)].clone().multiplyScalar(.86+.24*hash(b,a,SEED+2592));

stone.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 chisel;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n chisel=position;');
 s.fragmentShader=`varying vec3 chisel;
  float merHash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
  float merN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(merHash(i),merHash(i+vec2(1.,0.)),f.x),mix(merHash(i+vec2(0.,1.)),merHash(i+1.),f.x),f.y);}
  `+s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  {
    vec3 p=chisel,n=normalize(cross(dFdx(p),dFdy(p)));
    vec2 r=vec2(p.x*.74+p.z*.60,mix(p.y,p.z*.57-p.x*.36,abs(n.y)));
    float l=merN(r*.39),s=merN(r*3.31+4.5),crack=abs(fract((r.y+.64*l)*1.72)-.5);
    float px=max(length(dFdx(p)),length(dFdy(p)));
    float weather=1.-smoothstep(.02,.16,crack);
    diffuseColor.rgb*=.72+.25*l+.22*s-.10*weather*(1.-smoothstep(.055,.26,px));
  }
  `);
};
stone.customProgramCacheKey=()=>'meridian-worn-ashstone-1';
function geo(root,mat,name){
 const P=[],C=[],I=[];
 const v=(q,c)=>{const n=P.length/3;P.push(...q);C.push(...c.toArray());return n;};
 const quad=(a,b,c,d,t)=>{const i=v(a,t),j=v(b,t),k=v(c,t),l=v(d,t);I.push(i,j,k,i,k,l);};
 const triangle=(a,b,c,t)=>{const i=v(a,t),j=v(b,t),k=v(c,t);I.push(i,j,k);};
 const bake=(cast=false)=>{
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();const m=new T.Mesh(g,mat);m.name=name;root.add(m);m.castShadow=cast;m.receiveShadow=true;return m;
 };
 return {quad,triangle,bake};
}
const polar=(r,a,y)=>[r*Math.sin(a),y,r*Math.cos(a)];
const lay=(r,a,y)=>polar(r,a,y);
const gateAngles=meridianGateAngles,gateSectors=inMeridianGate;
const deck=(u,v)=>meridianDeck(u+meridian.x,v+meridian.z,groundAtWalk(u+meridian.x,v+meridian.z))-courtY;
function ringBlock(g,a,b,inner,outer,lo,hi,t,bevel=.082){
 const f=Math.min(bevel,(hi-lo)/4),trim=Math.min((b-a)*.21,f/outer);
 const layers=[[a+trim,b-trim,inner+f,outer-f,lo],[a,b,inner,outer,lo+f],[a,b,inner,outer,hi-f],[a+trim,b-trim,inner+f,outer-f,hi]];
 let former=null;
 for(let j=0;j<layers.length;j++){
  const [x,z,r,R,y]=layers[j],next=[lay(r,x,y),lay(R,x,y),lay(R,z,y),lay(r,z,y)];
  if(j)for(let i=0;i<4;i++){const q=(i+1)%4;g.quad(former[i],former[q],next[q],next[i],t.clone().multiplyScalar(j===2?1:.79));}
  if(j===3)g.quad(...next,t.clone().multiplyScalar(1.12));
  former=next;
 }
}
function floorwork(root){
 const g=geo(root,stone,'Alternating ashstone rings and astronomical inlay');
 for(let band=0;band<23;band++){
  const r=7.16+1.34*band,r1=r+1.33,count=Math.max(21,Math.floor(r*3.13));
  for(let j=0;j<count;j++){
   const a=(j+(band%2)*.49)*tau/count,b=a+tau/count-.006;
   const h=.052+(hash(j,band,SEED+2594)-.5)*.036,t=tint(j,band,band%5===2?dark:basin),gap=.026;
   g.quad(polar(r+gap,a,h),polar(r1-gap,a,h),polar(r1-gap,b,h),polar(r+gap,b,h),t);
  }
 }
 for(let j=0;j<48;j++){
  const z=mix(meridian.r,meridian.r+16.5,j/48),Z=mix(meridian.r,meridian.r+16.5,(j+1)/48)-.009;
  for(let i=0;i<14;i++){
   const x=mix(-4.45,4.45,i/14),X=mix(-4.45,4.45,(i+1)/14)-.018;
   const t=tint(i,j);
   g.quad([x,deck(x,z)+.054,z],[X,deck(X,z)+.054,z],[X,deck(X,Z)+.054,Z],[x,deck(x,Z)+.054,Z],t);
  }
 }
 g.bake();
}
function wallwork(root){
 const g=geo(root,stone,'Segmented ring wall, piers, and open galleries');
 let seats=0,blocks=0;
 for(let i=0;i<44;i++){
  const a=i/44*tau,b=a+tau/44-.006,centre=(a+b)*.5;
  if(gateSectors(centre))continue;
  const inner=30.9+(i%2?.31:.0),outer=33.45+(i%2?.31:0);
  let low=0;
  for(const angle of [a,b,centre])for(const r of [inner,outer]){
   low=Math.min(low,groundAtWalk(meridian.x+r*Math.sin(angle),meridian.z+r*Math.cos(angle))-courtY-.25);
   seats++;
  }
  const top=3.13+6.7*hash(i,432,SEED+2577)**1.90;
  const yN=Math.ceil((top-low)/.84);
  for(let j=0;j<yN;j++){
   const l=mix(low,top,j/yN)+.009,h=mix(low,top,(j+1)/yN)-.013,p=(j%2)*.019;
   ringBlock(g,a+p,b,inner+.045*j,outer-.050*j,l,h,tint(i*887,j),.09);blocks++;
  }
  if(i%3===2)ringBlock(g,a-.017,b+.020,inner-.30,outer+.34,top,top+.37,tint(2,i,sea),.14);
 }
 for(let i=0;i<gateAngles.length;i++){
  const a=gateAngles[i],centre=32.1,at=(u,y,w=0)=>[centre*Math.sin(a)+u*Math.cos(a)+w*Math.sin(a),y,centre*Math.cos(a)-u*Math.sin(a)+w*Math.cos(a)];
  for(const k of [-1,1]){
   const x=k*4.58;
   for(let j=0;j<12;j++){
    const h=j*.76,l=x-(.64+.31*Math.exp(-j*.51)),r=x+.64+.31*Math.exp(-j*.51);
    const t=tint(i,j, j%4===0?sea:basin);
    for(const w of [-.97,.97])g.quad(at(l,h,w),at(r,h,w),at(r,h+.745,w),at(l,h+.745,w),t);
    for(const u of [l,r])g.quad(at(u,h,-.97),at(u,h,.97),at(u,h+.745,.97),at(u,h+.745,-.97),t);
   }
  }
  const R=4.58,H=8.68;
  for(let j=0;j<23;j++){
   const a=j/23*Math.PI+.002,b=(j+1)/23*Math.PI-.004,inner=R-.59,outer=R+.61,T=tint(i*77,j,basin);
   const c=(r,a,w)=>at(r*Math.cos(a),H+r*Math.sin(a),w);
   for(const w of [-1.06,1.06])g.quad(c(inner,a,w),c(outer,a,w),c(outer,b,w),c(inner,b,w),T);
   g.quad(c(inner,a,-1.06),c(inner,b,-1.06),c(inner,b,1.06),c(inner,a,1.06),T.clone().multiplyScalar(.67));
   g.quad(c(outer,a,-1.06),c(outer,b,-1.06),c(outer,b,1.06),c(outer,a,1.06),T.clone().multiplyScalar(1.14));
  }
 }
 g.bake(true);return {wallBlocks:blocks,footingsSeated:seats,gates:gateAngles.length};
}
function assembleOrrery(root){
 const base=geo(root,stone,'Astrarium plinth and sweep markings');
 for(const [r,y] of [[7.03,0],[6.75,.41],[6.35,.84],[6.11,1.26],[4.77,1.65]]){
  for(let i=0;i<38;i++){
   const a=i/38*tau+.002,b=(i+1)/38*tau-.002;
   ringBlock(base,a,b,Math.max(.2,r-1.26),r,y,y+.416,tint(i,y*213,i%5?basin:sea),.105);
   if(y>1.3)base.triangle([0,y+.41,0],polar(r-.81,a,y+.41),polar(r-.81,b,y+.41),tint(i,52,dark));
  }
 }
 base.bake(true);
 const pillar=new T.Mesh(new T.LatheGeometry([[0,1.6],[2.63,1.62],[2.18,2.01],[1.38,3.27],[.84,4.32],[.69,6.2],[.58,8.12],[0,8.12]].map(([x,y])=>new T.Vector2(x,y)),64),patina);
 pillar.castShadow=true;root.add(pillar);
 const frame=new T.Group();frame.position.y=9.7;root.add(frame);
 const shadows=[[-.28,.08,0],[.75,.19,.36],[.0,1.10,.35]];
 const rims=[6.77,5.88,5.14].map((r,k)=>{
  const g=new T.Group();g.rotation.set(...shadows[k]);frame.add(g);
  const wheel=new T.Mesh(new T.TorusGeometry(r,.10+.058*(2-k),10,96),k%2?obsidian:brass);g.add(wheel);
  const far=new T.Mesh(new T.TorusGeometry(r+.24,.058,8,96),patina);g.add(far);
  for(let i=0;i<19;i++){
   const a=i/19*tau,t=new T.Mesh(new T.BoxGeometry(i%4?.056:.127,.43,.113),i%4?brass:light);
   t.position.set(Math.cos(a)*(r+.113),Math.sin(a)*(r+.113),0);t.rotation.z=a+Math.PI*.5;g.add(t);
  }
  return g;
 });
 const orb=new T.Mesh(new T.SphereGeometry(.53,24,16),brass);frame.add(orb);const halo=new T.Mesh(new T.SphereGeometry(.75,30,20),new T.MeshBasicMaterial({color:'#ffe39a',transparent:true,opacity:.13,depthWrite:false}));frame.add(halo);
 const lantern=new T.Group();root.add(lantern);lantern.position.set(wheel.x-meridian.x,0,wheel.z-meridian.z);
 const mount=new T.Mesh(new T.CylinderGeometry(.21,.42,1.35,12),brass);mount.position.y=.66;lantern.add(mount);
 const crank=new T.Mesh(new T.TorusGeometry(.38,.051,8,30),patina);crank.position.set(0,1.39,.08);lantern.add(crank);
 let lift=0;
 function tick(t,dt,active){
  lift=mix(lift,+active,Math.min(1,dt*2.1));
  frame.rotation.y=(.31+.13*t)*lift;
  for(let k=0;k<rims.length;k++){
   rims[k].rotation.z=shadows[k][2]+Math.sin(.16*t+k*.7)*.27*lift;
   rims[k].rotation.x=shadows[k][0]+Math.sin(.24*t+.6*k)*.19*lift;
  }
  halo.visible=lift>.36;halo.scale.setScalar(.96+.18*Math.sin(t*3.1));
  crank.rotation.z=lift*1.23;
 }
 tick(0,0,false);return {tick};
}
export function buildSableMeridian(){
 const root=new T.Group();root.name='Sable Meridian Court';root.position.set(meridian.x,courtY,meridian.z);
 floorwork(root);const walls=wallwork(root),orrery=assembleOrrery(root);
 return {root,orrery,receipt:{...walls,courtDiameter:meridian.r*2,ringCount:3}};
}
