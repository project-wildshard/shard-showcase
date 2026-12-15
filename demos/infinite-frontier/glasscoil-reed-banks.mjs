// The living shoreline is located by the same height field that controls
// swimming. Eddies leave staggered stands and gaps, not a fence around water.
import * as T from 'three';
import {glassCoilSeat,GLASSCOIL} from './glasscoil-caldera.mjs';
import {groundAtWalk,hash,WATER} from './world.mjs';
const M=Math.PI*2,SEED=210873;
const H=(u,v)=>{const s=glassCoilSeat(u,v);return groundAtWalk(s.x,s.z)};
const lakes=[[-530,-420,1560,1055,0],[1425,-1140,1060,724,.609]];
const limits=[[.18,.76],[1.06,2.31],[2.51,3.81],[4.1,5.77]];
const colors=['#353c2b','#505837','#6c633b','#958055','#c69d6c','#75422f','#b5946b'].map(c=>new T.Color(c));
export function surveyReedBanks(){
 const beds=[];
 for(const [lake,[x,z,rx,rz,bearing]] of lakes.entries()){
  const co=Math.cos(bearing),si=Math.sin(bearing);
  for(let j=0;j<80;j++){
   const k=j+lake*80,a=(j+.26)*M/80,foot=limits.findIndex(([l,r])=>a>l&&a<r);
   if(foot<0||hash(j,lake,SEED)<.23)continue;
   const xx=rx*Math.cos(a),zz=rz*Math.sin(a),rx0=co*xx-si*zz,rz0=si*xx+co*zz,r=Math.hypot(rx0,rz0);
   const dx=rx0/r,dz=rz0/r;
   let low=.34,high=.86;
   if(H(x+rx0*low,z+rz0*low)>WATER||H(x+rx0*high,z+rz0*high)<WATER)continue;
   for(let m=0;m<11;m++){
    const mid=(low+high)*.5;
    if(H(x+rx0*mid,z+rz0*mid)<WATER+.3)low=mid;else high=mid;
   }
   const X=x+rx0*high,Z=z+rz0*high;
   if(Math.abs(X+550)<41&&Z>67)continue; // south shelf walking / swimming corridor
   const spread=11+29*hash(j,lake,SEED+1);
   for(let m=0;m<22;m++){
    const ratio=(m+.5)/22*2-1,across=ratio*spread;
    const inside=(hash(k,m,SEED+2)-.26)*(6+16*Math.cos(ratio*1.36));
    const u=X+dx*inside-dz*across,v=Z+dz*inside+dx*across,y=H(u,v);
    if(y<WATER-2.4||y>WATER+3.8||Math.abs(u+550)<39&&v>67)continue;
    if(!beds[k])beds[k]={k,lake,foot,x:X,z:Z,sites:[]};
    beds[k].sites.push({u,v,y,m});
   }
  }
 }
 return beds.filter(Boolean);
}
export const glassReedBankNear=(x,z)=>Math.hypot(x-GLASSCOIL.x,z-GLASSCOIL.z)<2830;
export function buildGlassReedBanks(){
 const beds=surveyReedBanks(),root=new T.Group(),bays=new Map();
 root.name='Glasscoil · amber reedbanks and rush beds';root.position.set(GLASSCOIL.x,0,GLASSCOIL.z);root.rotation.y=GLASSCOIL.yaw;
 const time={value:0},mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.93});
 mat.onBeforeCompile=s=>{s.uniforms.basinBreeze=time;s.vertexShader='attribute float pliant; uniform float basinBreeze;\n'+s.vertexShader;
  s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float wind=(.17*sin(basinBreeze*1.86-position.z*.063+position.x*.098)+.065*sin(basinBreeze*2.82+position.x*.22))*pliant;
   transformed.x+=wind; transformed.z+=wind*.43; transformed.y-=abs(wind)*.25;`);};
 const groups=[];let stems=0,heads=0;
 for(const {k,lake,x,z,sites} of beds){
  const key=lake+':'+Math.floor(k/5);
  if(!bays.has(key))bays.set(key,{v:[],c:[],f:[],i:[],x,z});
  const b=bays.get(key);
  const add=(x,y,z,col,flex)=>{const j=b.v.length/3;b.v.push(x,y,z);b.c.push(...col.toArray());b.f.push(flex);return j;};
  for(const {u,v,y,m} of sites)for(let q=0;q<7;q++){
   const n=m*7+q,p=M*hash(k,n,SEED+4),co=Math.cos(p),si=Math.sin(p),rich=hash(k,n,SEED+5);
   const x=u+co*.55*rich,z=v+si*.55*rich,h=1.14+1.26*rich+(y<WATER?.48:0);
   const w=.034+.03*rich,tone=colors[q%3+1],base=colors[0],grow=.31+.31*rich;
   const plant=(t,l,col)=>add(x+t*t*co*grow-si*l,y-.14+t*h,z+t*t*si*grow+co*l,col,t*t*h);
   for(let s=0;s<3;s++){
    const a=s/3,t=(s+1)/3,lo=base.clone().lerp(tone,a),hi=base.clone().lerp(tone,t);
    const j=plant(a,-w*(1-a*.74),lo);plant(a,w*(1-a*.74),lo);plant(t,w*(1-t*.83),hi);plant(t,-w*(1-t*.83),hi);
    b.i.push(j,j+1,j+2,j,j+2,j+3);
   }
   stems++;
   const a=.42+.22*rich,ey=y+a*h,ex=x+a*a*co*grow,ez=z+a*a*si*grow;
   const j=add(ex,ey,ez,base,.3*h);
   add(ex+.35*co-.085*si,ey+.29,ez+.35*si+.085*co,tone,.45*h);
   add(ex+.68*co,ey+.51,ez+.68*si,colors[3],.68*h);
   add(ex+.35*co+.050*si,ey+.45,ez+.35*si-.05*co,tone,.39*h);
   b.i.push(j,j+1,j+2,j,j+2,j+3);
   if(q%3===1){
    const color=colors[5].clone().lerp(colors[4],rich),tipx=x+co*grow,tipz=z+si*grow,tipy=y+h-.1;
    for(let s=0;s<4;s++){
     const a=s*M/4,b0=(s+1)*M/4,r=.104+.038*rich;
     const j=add(tipx+r*Math.cos(a),tipy-.05,tipz+r*Math.sin(a),color,h);
     add(tipx+r*Math.cos(b0),tipy-.05,tipz+r*Math.sin(b0),color,h);
     add(tipx+.09*co,tipy+.37,tipz+.09*si,colors[6],h*1.19);
     b.i.push(j,j+1,j+2);
    }
    heads++;
   }
  }
 }
 for(const b of bays.values()){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(b.v,3))
   .setAttribute('color',new T.Float32BufferAttribute(b.c,3)).setAttribute('pliant',new T.Float32BufferAttribute(b.f,1)).setIndex(b.i);
  g.computeVertexNormals();g.computeBoundingSphere();g.boundingSphere.radius+=.9;
  const m=new T.Mesh(g,mat);m.receiveShadow=true;root.add(m);groups.push({...glassCoilSeat(b.x,b.z),m});
 }
 let active=0;
 return {root,receipt:{reedBeds:beds.length,reeds:stems,amberHeads:heads,reedBatches:groups.length,reedLakes:new Set(beds.map(x=>x.lake)).size},
  tick(t,x,z){time.value=t;active=0;for(const a of groups){a.m.visible=(a.x-x)**2+(a.z-z)**2<1060**2;if(a.m.visible)active++;}},
  state(){return active;},
  dispose(){for(const a of groups)a.m.geometry.dispose();mat.dispose();}};
}
export function glassReedBankReviewSeat(){
 const a=glassCoilSeat(-466,155),b=glassCoilSeat(-495,121);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.04};
}
