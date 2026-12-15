import * as T from 'three';
import {glassCoilLocal,glassCoilSeat} from './glasscoil-caldera.mjs';
import {CINDERWAY_LENGTH,cinderwayPoint} from './arc-cinderway.mjs';
import {hash,groundAtWalk} from './world.mjs';
const N=Math.ceil(CINDERWAY_LENGTH/2.4),seed=832771,hues=['#936f49','#978266','#6a6251'].map(x=>new T.Color(x));
export function cinderwayEntry(){
 const a=cinderwayPoint(0),b=cinderwayPoint(17),p=glassCoilSeat(a.u,a.v),q=glassCoilSeat(b.u,b.v);
 return {...p,yaw:Math.atan2(q.x-p.x,q.z-p.z),pitch:-.08};
}
export function buildCinderway(){
 const root=new T.Group(),base=cinderwayEntry();
 root.name='The Eastern Arc · Cinderway switchback trail';
 root.position.set(base.x,0,base.z);
 const P=[],C=[],I=[],A=[];let poles=0;
 const put=(x,y,z,c,a)=>{const n=P.length/3;P.push(x-base.x,y,z-base.z);C.push(...c.toArray());A.push(a);return n;};
 const place=(m,w)=>{const a=cinderwayPoint(m),q=glassCoilSeat(a.u+a.sx*w,a.v+a.sz*w);return {...q,y:groundAtWalk(q.x,q.z)};};
 for(let i=0;i<=N;i++){
  const t=CINDERWAY_LENGTH*i/N;
  for(let j=0;j<=6;j++){
   const side=(j-3)/3,w=3.36*(1+.14*Math.sin(i*.084)+.09*hash(i,j,seed)),p=place(t,side*w);
   const c=hues[(hash(i,j,seed+9)*3)|0].clone().lerp(hues[0],.42+.13*Math.cos(i*.07));
   const n=put(p.x,p.y+.053,p.z,c,Math.min(1,(1-Math.abs(side))*2.5));
   if(i&&j)I.push(n-8,n-1,n-7,n-7,n-1,n);
  }
 }
 for(let m=37;m<CINDERWAY_LENGTH;m+=58){
  const p=place(m,4.45),i=Math.round(m),r=.35+.29*hash(i,17,seed+3),y=p.y;
  let start;
  for(let row=0;row<4;row++){
   for(let j=0;j<7;j++){
    const s=j*Math.PI*2/7+row*.18,k=r*(1-row*.235),h=y+.27*row;
    const n=put(p.x+k*Math.cos(s),h,p.z+k*Math.sin(s),hues[row===3?0:2],1);
    if(row&&j)I.push(n-8,n-7,n-1,n-7,n,n-1);
    if(row&&!j)start=n;
    if(row&&j===6)I.push(n-7,start-7,n,start-7,start,n);
   }
  }
  poles++;
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setAttribute('falloff',new T.Float32BufferAttribute(A,1)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false,roughness:.97,polygonOffset:true,polygonOffsetFactor:-2});
 m.onBeforeCompile=s=>{
  s.vertexShader='varying float shoulder; attribute float falloff;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n shoulder=falloff;');
  s.fragmentShader='varying float shoulder;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.a*=shoulder*.94;');
 };
 m.customProgramCacheKey=()=> 'arc-graded-cinderway';
 const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;root.add(mesh);
 return {root,receipt:{surveyed:CINDERWAY_LENGTH,waystones:poles,sections:N+1},dispose(){g.dispose();m.dispose();}};
}
export const cinderwayVisible=(x,z)=>{const q=glassCoilLocal(x,z);return q.u>15700&&q.u<21400&&q.v>4240&&q.v<7500;};
