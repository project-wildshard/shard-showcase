import * as T from 'three';
import {groundAtWalk,WATER,hash} from './world.mjs';
import {siltworks,siltArches,siltWaterSeat,siltTurn,siltWallX} from './ochre-siltworks-field.mjs';
import {tidalTimber,sailWeave} from './frontier-surface-craft.mjs';
const C=x=>new T.Color(x),V=(x,y,z)=>new T.Vector3(x,y,z),tau=Math.PI*2;
const stone=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
const bronze=new T.MeshStandardMaterial({color:'#9d7245',metalness:.64,roughness:.49});
const wood=tidalTimber(new T.MeshStandardMaterial({color:'#865638',roughness:.94}));
const fabric=sailWeave(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.85}));
const hues=['#be875b','#c29568','#a8724f','#daab73','#855943','#b0815f'].map(C);
const color=(a,b)=>hues[Math.floor(hash(a,b,703145)*hues.length)].clone().multiplyScalar(.85+.25*hash(b,a,701611));
stone.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 siltRock;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n siltRock=position;');
 s.fragmentShader=`varying vec3 siltRock;float siltH(vec2 q){vec3 p=fract(q.xyx*vec3(.1033,.1172,.1263));p+=dot(p,p.zxy+31.61);return fract((p.x+p.y)*p.z);}
 float siltN(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(siltH(i),siltH(i+vec2(1.,0.)),f.x),mix(siltH(i+vec2(0.,1.)),siltH(i+1.),f.x),f.y);}
 `+
 s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 {
  vec2 p=vec2(siltRock.x*.71+siltRock.z*.67,siltRock.y);
  float mar=siltN(p*vec2(.43,1.21)+7.0),st=siltN(p*vec2(1.53,4.6)+10.1);
  float light=smoothstep(.56,.81,sin(p.y*5.17+.93*mar+p.x*.29))*.29;
  diffuseColor.rgb*=.77+.34*mar+.21*st+light;
 }
 `);
};
stone.customProgramCacheKey=()=>'ochre-siltworks-stone-v1';
function ribbons(root,mat,name){
 const pos=[],rgb=[],indices=[],u=[];
 const v=(p,c,uv=[0,0])=>{const i=pos.length/3;pos.push(...p.toArray());rgb.push(...c.toArray());u.push(...uv);return i;};
 const f=(a,b,c,d)=>indices.push(a,b,c,a,c,d);
 const mesh=(cast=true)=>{
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3))
  .setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setAttribute('uv',new T.Float32BufferAttribute(u,2)).setIndex(indices);
  g.computeVertexNormals();const p=new T.Mesh(g,mat);p.name=name;p.castShadow=cast;p.receiveShadow=true;root.add(p);return p;
 };
 return {v,f,mesh};
}
function stand(root,g,m,p){const n=new T.Mesh(g,m);n.position.copy(p);n.castShadow=true;n.receiveShadow=true;root.add(n);return n;}
function rod(root,a,b,r,m,taper=1){
 const u=b.clone().sub(a),v=stand(root,new T.CylinderGeometry(r*taper,r,u.length(),9),m,a.clone().addScaledVector(u,.5));
 v.quaternion.setFromUnitVectors(V(0,1,0),u.normalize());return v;
}
function ramparts(root){
 const set=ribbons(root,stone,'Curved shell and raised sediment courses');
 const {x:X,z:Z}=siltworks;
 const levels=[0,.21,.29,.49,.53,.73,.77,1];
 for(let k=0;k<3;k++){
  let last;
  const M=68;
  for(let i=0;i<=M;i++){
   const f=i/M,t=(f-.5)*Math.PI*1.61,z=Z+Math.sin(t)*(59-3*k),x=siltWallX(t,k);
   const h=3.9+1.9*k+2.1*Math.cos(t*.77)+1.7*Math.sin(t*2.5+k*.51);
   const y=groundAtWalk(x,z),row=[];
   for(let j=0;j<levels.length;j++){
    const r=levels[j],lip=j%2===0?.45:.0;
    row.push(set.v(V(x+lip-1.3*r,y-.31+(h+.24)*r,z),color(i,233+k*7+j)));
   }
   if(i)for(let j=1;j<row.length;j++)set.f(last[j-1],row[j-1],row[j],last[j]);
   if(i){
    const a0=set.v(V(x-2.3,y+h-.12,z),color(i,812));
    const val=set.v(V(x+1.24,y+h-.12,z),color(i,814));
    if(last.crown)set.f(last.crown[0],last.crown[1],val,a0);
    row.crown=[a0,val];
   }
   last=row;
  }
 }
 set.mesh();
}
function arches(root){
 const q=ribbons(root,stone,'Individual voussoirs and irregular load-bearing pillars');
 const X=siltworks.x,w=6.2,edge=1.66,H=5.31;
 for(const [idx,z] of siltArches.entries()){
  const y=groundAtWalk(X,z);
  const g=(r,phi,v)=>V(X+Math.cos(phi)*r,y+H+Math.sin(phi)*r,z+v);
  for(let i=0;i<19;i++){
   const a=i/19*Math.PI+.008,b=(i+1)/19*Math.PI-.008,c=color(i,triShift(idx));
   // Visible faces, soffits and shoulders of each individually fitted stone.
   for(const dz of [-1.48,1.48])q.f(q.v(g(w,a,dz),c),q.v(g(w+edge,a,dz),c),q.v(g(w+edge,b,dz),c),q.v(g(w,b,dz),c));
   for(const rad of [w,w+edge])q.f(q.v(g(rad,a,-1.48),c),q.v(g(rad,b,-1.48),c),q.v(g(rad,b,1.48),c),q.v(g(rad,a,1.48),c));
  }
  for(const dir of [-1,1]){
   const ox=X+dir*(w+.88),base=groundAtWalk(ox,z),s=14;
   let last=[];
   for(let j=0;j<=10;j++){
    const f=j/10,step=j%2?.05:0,dy=(y+H-base)*f,row=[];
    for(let i=0;i<s;i++){
     const t=i/s*tau,r=1.45-.38*f+step+(.18*Math.sin(i*1.53+j*.6));
     row.push(q.v(V(ox+Math.cos(t)*r,base-.25+dy,z+Math.sin(t)*r*1.22),color(i+idx*20,j+dir)));
     if(i&&j)q.f(last[i-1],last[i],row[i],row[i-1]);
    }
    if(j)q.f(last[s-1],last[0],row[0],row[s-1]);last=row;
   }
  }
 }
 q.mesh();
}
const triShift=i=>83+i*73;
function windscreens(root){
 const m=ribbons(root,fabric,'Three Ochre siltwork shade sails');
 for(const [k,z] of [-31,0,36].map(q=>q+siltworks.z).entries()){
  const x=siltworks.x-20.5,base=groundAtWalk(x,z);
  const A=V(x-7,base+8.7,z-10.5),B=V(x+3.25,base+5.05,z-11.5),C0=V(x-8.6,base+9.23,z+10),D=V(x+2.6,base+5.8,z+10.4);
  for(const corn of [A,B,C0,D])rod(root,V(corn.x,groundAtWalk(corn.x,corn.z)-.17,corn.z),corn,.145,wood,.65);
  let last=[];
  const tint=C(['#805441','#4e7b76','#ab784f'][k]);
  for(let i=0;i<=22;i++){
   let row=[];
   for(let j=0;j<=10;j++){
    const u=i/22,v=j/10,p=A.clone().lerp(C0,u).lerp(B.clone().lerp(D,u),v);
    p.y-=Math.sin(u*Math.PI)*Math.sin(v*Math.PI)*1.23-.09*Math.sin(u*12+v*5);
    row.push(m.v(p,tint.clone().multiplyScalar(.86+.22*hash(j,i+k*17,4206)),[u,v]));
    if(i&&j)m.f(last[j-1],last[j],row[j],row[j-1]);
   }last=row;
  }
 }
 m.mesh(true);
}
function poweredWheel(root){
 const {x,z}=siltWaterSeat,y=WATER+4.08;
 const rotor=new T.Group();rotor.name='Actual rotating silt wheel';rotor.position.set(x,y,z);root.add(rotor);
 const R=5.22;
 for(const dx of [-.96,.96]){
  const ring=stand(rotor,new T.TorusGeometry(R,.142,10,76),wood,V(dx,0,0));ring.rotation.y=Math.PI/2;
  for(let j=0;j<12;j++){
   const a=j/12*tau;rod(rotor,V(dx,0,0),V(dx,Math.sin(a)*R,Math.cos(a)*R),.102,wood,.84);
  }
 }
 for(let i=0;i<17;i++){
  const a=i/17*tau,q=stand(rotor,new T.BoxGeometry(2.03,.48,.17),wood,V(0,Math.sin(a)*R,Math.cos(a)*R));q.rotation.x=-a;
 }
 rod(root,V(x-4,y,z),V(x+4,y,z),.23,bronze);
 for(const side of [-1,1])for(const d of [-3.4,3.4])
  rod(root,V(x+side*3.3,groundAtWalk(x+side*3.3,z+d)-.32,z+d),V(x+side*3.1,y+.3,z),.45,wood,.71);
 return rotor;
}
function intake(root){
 const nozzle=ribbons(root,stone,'Braced hillside flume'),x=-1245,z=19339;
 const g=(t,v)=>V(x+t*49,12.37-4.97*t+.3*Math.sin(t*Math.PI),z+v);
 let row=[];
 for(let i=0;i<=24;i++){
  const t=i/24;
  const q=[-1.95,-1.48,1.48,1.95].map((v,k)=>nozzle.v(g(t,v).add(V(0,k===0||k===3?.74:-.09,0)),color(i,k)));
  if(i)for(let j=1;j<4;j++)nozzle.f(row[j-1],row[j],q[j],q[j-1]);row=q;
  if(i%4===0&&i<24){
   const u=g(t,0);
   for(const S of [-1,1]){
    const rim=g(t,S*1.8),bed=groundAtWalk(u.x,u.z+S*1.8);
    if(bed<rim.y-.48)rod(root,V(u.x,bed-.31,u.z+S*1.8),rim,.17,wood);
   }
  }
 }
 nozzle.mesh(true);
 const wet=ribbons(root,new T.MeshStandardMaterial({color:'#87ad8d',transparent:true,opacity:.73,roughness:.16,metalness:.23,side:T.DoubleSide}),'Visible mineral current in the historic trough');
 wet.f(wet.v(g(0,-1.14),C('#d3d7a2')),wet.v(g(1,-1.14),C('#afd1a4')),wet.v(g(1,1.14),C('#afd1a4')),wet.v(g(0,1.14),C('#d3d7a2')));
 const sheet=wet.mesh(false);sheet.visible=false;return sheet;
}
export function buildOchreSiltworks(){
 const root=new T.Group();root.name='Ochre Siltworks';
 ramparts(root);arches(root);windscreens(root);
 const wheel=poweredWheel(root),wet=intake(root),p=siltTurn,h=groundAtWalk(p.x,p.z);
 const off=V(p.x+1.7,h+1.35,p.z);rod(root,V(off.x,h-.2,off.z),off,.16,wood);
 const crank=stand(root,new T.TorusGeometry(.47,.049,8,34),bronze,off);
 let spin=.05;
 return {root,receipt:{terraceShells:3,arches:2,shadeSails:3,wheelDiameter:10.44,flumeLength:49},angle:()=>spin,update(t,dt,running){
  if(running)spin+=dt*.74;
  wheel.rotation.x=spin;wet.visible=running;if(running){wet.material.opacity=.62+.13*Math.sin(t*3.1);crank.rotation.z=spin*.13;}
 }};
}
