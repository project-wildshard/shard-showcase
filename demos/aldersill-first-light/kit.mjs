import * as T from 'three';
import {batch,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
const palette=['#405c31','#586b39','#6e834a','#879450'].map(color=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.74}));
const petal=['#d4a137','#f0c555','#bc8c31'].map(color=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.73}));
const vein=mat('#9f6822',.88),stem=mat('#5f6d39',.88);
const V=(...p)=>new T.Vector3(...p);
function blade(angle,height,k,base){
 const p=[],i=[],steps=9;
 for(let j=0;j<=steps;j++){
  const t=j/steps,r=(.095*t+.51*t*t)*k,w=.043*k*(.31+.84*Math.sin(Math.PI*t)**.62)*(1-t**3);
  const h=height*(t-.28*t**3),x=base[0]+r*Math.cos(angle),z=base[1]+r*Math.sin(angle);
  for(const col of [-1,0,1])p.push(x+col*w*Math.sin(angle),h+.016*(1-col*col)*Math.sin(Math.PI*t),z-col*w*Math.cos(angle));
  if(j)for(const h of [0,1]){const a=(j-1)*3+h;i.push(a,a+3,a+1,a+1,a+3,a+4);}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(i);g.computeVertexNormals();return g;
}
function fall(angle,rise,k,upright){
 const p=[],i=[],steps=10,cols=6,sa=Math.sin(angle),ca=Math.cos(angle);
 for(let j=0;j<=steps;j++){
  const t=j/steps;
  const r=k*(upright?.086*t:.205*t),h=rise+k*(upright?.176*t+.029*Math.sin(Math.PI*t):.12*Math.sin(Math.PI*t)-.095*t*t);
  const w=k*(upright?.046:.069)*Math.sin(Math.PI*(t*.935+.037))**.78;
  for(let q=0;q<=cols;q++){const s=2*q/cols-1,kink=.009*k*Math.cos(s*7+t*14)*Math.abs(s)**3; p.push(r*ca+s*w*sa,h+kink+.023*k*(1-s*s)*t,r*sa-s*w*ca);}
  if(j)for(let q=0;q<cols;q++){const a=(j-1)*(cols+1)+q,b=a+(cols+1);i.push(a,b,a+1,a+1,b,b+1);}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(i);g.computeVertexNormals();return g;
}
export function flagIris(){
 const g=new T.Group();g.name='WSC-PROP-144 Alder flag iris';
 for(let i=0;i<31;i++){
  const a=i*2.399963,r=.27*seed(i*11+17),h=.52+seed(i*53+4)*.66,k=.6+seed(i*37+2)*.62;
  mesh(g,blade(a,h,k,[Math.cos(a)*r,Math.sin(a)*r]),palette[i%4]);
 }
 for(const [b,[x,z,h,k,a]] of [[-.22,.12,1.02,.85,.34],[.13,.18,1.24,1,.64],[.25,-.17,.91,.67,.1],[-.19,-.21,.84,.76,1.6]].entries()){
  const end=[x+.073,h,z+.022];
  rod(g,stem,[x,0,z],[x,h*.58,z],.018,.014,9);
  rod(g,stem,[x,h*.58,z],end,.014,.008,9);
  for(let i=0;i<3;i++){
   const theta=a+i*6.2832/3;
   mesh(g,fall(theta,0,k,false),petal[(b+i)%3],...end);
   mesh(g,fall(theta+1.047,0,k,true),petal[1],...end);
   const v=V(Math.cos(theta),0,Math.sin(theta));
   for(const sign of [-1,1]){
    const n=V(v.z,0,-v.x).multiplyScalar(sign*.013);
    rod(g,vein,V(...end).addScaledVector(v,.048*k).add(n).add(V(0,.077*k,0)).toArray(),V(...end).addScaledVector(v,.093*k).addScaledVector(n,2.2).add(V(0,.103*k,0)).toArray(),.0019,.0013,5);
   }
  }
  rod(g,stem,end,[end[0]+.016,h+.045,end[2]],.025,.036,12);
 }
 return batch(g);
}
