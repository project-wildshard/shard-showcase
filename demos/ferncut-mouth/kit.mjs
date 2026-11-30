import * as T from 'three';
import {batch,box,mat,mesh,rod,seed,extrude} from '../bracken-deck/kit.mjs';
const sand=mat('#8d7960',.94), wet=mat('#575e58',.91), black=mat('#393d36',.92), copper=mat('#aa7654',.68,.42);
const glyph=mat('#c69a5c',.81,.25), blue=mat('#466e64',.73,.28);
export function shard(w,h,d,seedOffset=0){
 const v=[],idx=[],n=9;
 for(let j=0;j<5;j++)for(let i=0;i<n;i++){
  const a=2*Math.PI*i/n+(j-2)*.042;
  const f=[.71,1,.97,.91,.67][j]*(.81+.3*seed(i*13+seedOffset));
  v.push(Math.cos(a)*w*.5*f+h*j*.023, h*j/4+(seed(i*5+seedOffset+j*33)-.5)*h*.11,Math.sin(a)*d*.5*f);
 }
 for(let j=0;j<4;j++)for(let i=0;i<n;i++){
  const a=j*n+i,b=j*n+(i+1)%n;
  if((i+j)%2)idx.push(a,b,b+n,a,b+n,a+n);else idx.push(a,b,a+n,b,b+n,a+n);
 }
 for(let i=1;i<n-1;i++){idx.push(0,i+1,i);idx.push(n*4,n*4+i,n*4+i+1)}
 for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);
 const f=g.toNonIndexed();f.computeVertexNormals();
 return f;
}
export function runnel(){
 const g=new T.Group();g.name='WSC-MODULE-058 Ferncut sandstone runnel';
 // Open floor and bevelled bank stones; no closed pipe or invisible bottom.
 const section=[[-.61,.07],[-.60,.28],[-.50,.35],[-.38,.30],[-.29,.12],[-.18,.08],[.18,.08],[.31,.14],[.37,.29],[.51,.33],[.59,.27],[.61,.07],[.47,0],[-.47,0]];
 for(let j=0;j<6;j++){
  const z=(j-2.5)*.66;
  const a=extrude(g,j%3===0?wet:sand,section,.62,.016);
  a.position.z=z-.31;a.rotation.y=(seed(j+36)-.5)*.018;
 }
 for(const z of [-1.28,1.28])for(const x of [-.41,.41]){
  const pin=rod(g,copper,[x,.281,z],[x,.346,z],.033,.029,8);pin.rotation.y=z*.3;
 }
 return batch(g);
}
export function trailpost(){
 const g=new T.Group();g.name='WSC-PROP-107 Ferncut trail marker';
 mesh(g,shard(.78,.31,.63,35),wet,0,.018,0);
 const body=extrude(g,black,[[-.26,.17],[-.30,1.48],[-.20,1.78],[.09,1.84],[.28,1.66],[.23,.20]],.20,.031);
 body.position.z=-.10;body.rotation.z=.042;
 const plaque=extrude(g,blue,[[-.241,1.00],[-.25,1.52],[-.17,1.64],[.14,1.65],[.22,1.52],[.21,1.00]],.040,.013);
 plaque.position.z=.119;
 const mark=extrude(g,glyph,[[-.151,1.35],[.017,1.35],[.017,1.42],[.151,1.31],[.017,1.21],[.017,1.28],[-.151,1.28]],.009,.006);
 mark.position.z=.174;
 for(const x of [-.153,.153])for(const y of [1.075,1.55])rod(g,copper,[x,y,.165],[x,y,.186],.018,.016,8);
 for(const x of [-.095,-.025,.045,.115])box(g,glyph,x,1.109,.173,.037,.012,.009);
 return batch(g);
}
