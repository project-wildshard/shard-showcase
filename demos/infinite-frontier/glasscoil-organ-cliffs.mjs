import * as T from 'three';
import {glassCoilSeat} from './glasscoil-caldera.mjs';
import {groundAtWalk,hash} from './world.mjs';
const seed=664190,center=glassCoilSeat(0,0),tau=2*Math.PI,look=['#364349','#526365','#33484d','#706b57','#54625d'].map(x=>new T.Color(x));
let beds;
export function glassCoilCliffSurvey(){
 if(beds)return beds;
 const out=[];
 const uses=[{u:-530,v:-420,e:1560,f:1055,t:0},{u:1425,v:-1140,e:1060,f:724,t:.609}];
 for(const [lake,a] of uses.entries()){
  const ca=Math.cos(a.t),sa=Math.sin(a.t);
  for(let q=0;q<34;q++){
   const az=q/34*tau+.012*(hash(q,lake,seed)-.5);
   if(hash(q,lake,seed+7)<.19)continue;
   const width=7+Math.floor(14*hash(q,lake,seed+5));
   for(let k=0;k<width;k++){
    const theta=az+(k/width-.5)*(.067+.056*hash(q,lake,seed+6));
    const r=(lake===1?.566:.626)+.067*hash(q,k,seed+11)+.016*Math.cos(q*.54);
    const u=a.e*r*Math.cos(theta),v=a.f*r*Math.sin(theta);
    const U=a.u+u*ca-v*sa,V=a.v+u*sa+v*ca;
    if(Math.abs(U+550)<51&&V>67)continue;
    const p=glassCoilSeat(U,V),h=groundAtWalk(p.x,p.z);
    if(h<9.3||h>138)continue;
    const blob=hash(q,k,seed+3),crown=(.60+.40*Math.sin(Math.PI*(k+.4)/(width+.8)))*
      (5.1+26*Math.pow(blob,1.65)+18*hash(q,lake,seed+12));
    const rot=theta+(.32+.58*hash(q,k,seed+22))*(lake===1?1:-1);
    out.push({...p,h,U,V,lake,q,k,rot,height:crown,rad:2.1+7.6*blob**1.8});
   }
  }
 }
 return beds=out;
}
export function buildGlassCoilOrganCliffs(){
 const root=new T.Group();root.name='Glasscoil · jointed volcanic organ cliffs';root.position.set(center.x,0,center.z);
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.83,metalness:.02});
 const batches=new Map(),geometries=[];
 for(const a of glassCoilCliffSurvey()){
  const key=a.lake+':'+Math.floor(a.q/6);
  if(!batches.has(key))batches.set(key,{p:[],c:[],i:[]});const batch=batches.get(key);
  const slices=6,part=[0,.19,.43,.63,.80,.96,1.0],r0=a.rad,base0=batch.p.length/3;
  const put=(x,y,z,color)=>{const k=batch.p.length/3;batch.p.push(x-center.x,y,z-center.z);batch.c.push(...color.toArray());return k;};
  const b=r0*(.79+.20*hash(a.k,a.q,seed+21)),slant=(.09+.22*hash(a.q,a.k,seed+22))*r0;
  const side=(k,s,scale)=>{
   const t=part[s],angle=(k+.24)*tau/slices+a.rot,
       skew=r0*.28*t*t,shape=1-.45*t*t-.055*Math.sin(s*2.7+a.k);
   const jitter=(.83+.26*hash(a.q,a.k+k*17,seed+24))*scale*shape;
   const x=a.x+Math.cos(angle)*r0*jitter+Math.cos(a.rot)*skew,z=a.z+Math.sin(angle)*b*jitter+Math.sin(a.rot)*skew;
   const foot=groundAtWalk(x,z)-.32;
   const crown=a.h-.55+a.height*t+slant*Math.sin(angle+a.rot+1.2)*t;
   return {x,z,y:s===0?foot:Math.max(foot+.18,crown)};
  };
  for(let s=0;s<part.length-1;s++)for(let k=0;k<slices;k++){
   const tone=look[(k+Math.floor((s+1)/2)+a.lake+a.k%3)%look.length].clone().multiplyScalar(.79+.26*hash(a.q+k,a.k+s,seed+19));
   const p=[side(k,s,1),side(k+1,s,1),side(k+1,s+1,s%2===0?.997:.976),side(k,s+1,s%2===0?.997:.976)];
   const j=put(p[0].x,p[0].y,p[0].z,tone);
   for(const [t,v] of p.slice(1).entries())put(v.x,v.y,v.z,tone.clone().multiplyScalar(1+.045*t));
   batch.i.push(j,j+1,j+2,j,j+2,j+3);
  }
  const rim=[];
  for(let k=0;k<slices;k++){
   const p=side(k,part.length-1,1);rim.push(put(p.x,p.y,p.z,look[2].clone().lerp(look[4],hash(a.q,a.k+k,seed+30)*.4)));
  }
  const top=put(a.x,a.h+a.height-.64,a.z,look[3]);
  for(let k=0;k<slices;k++)batch.i.push(rim[k],rim[(k+1)%slices],top);
 }
 for(const [key,b] of batches){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(b.p,3)).setAttribute('color',new T.Float32BufferAttribute(b.c,3)).setIndex(b.i);
  g.computeVertexNormals();g.computeBoundingSphere();geometries.push(g);
  const m=new T.Mesh(g,mat);m.name='Segmented basalt cliff group '+key;m.castShadow=m.receiveShadow=true;root.add(m);
 }
 return {root,receipt:{columns:glassCoilCliffSurvey().length,groups:geometries.length},
  dispose(){for(const g of geometries)g.dispose();mat.dispose();}};
}
