import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {HEADWATER_TRAIL_LENGTH as L,headwaterTrailAt} from './morrowpine-headwater-trail-field.mjs';
const A=headwaterTrailAt(0),B=headwaterTrailAt(L),M=headwaterTrailAt(L*.52);
export const headwaterTrailNear=(x,z)=>[A,B,M].some(p=>Math.hypot(x-p.x,z-p.z)<590);
export function buildHeadwaterTrail(){
 const root=new T.Group(),P=[],C=[],I=[];
 root.name='Morrowpine · Watershed Trail';root.position.set(A.x,0,A.z);
 const rock=new T.Color('#8b8978'),earth=new T.Color('#746448'),bark=new T.Color('#716253');
 const add=(p,y,c)=>{P.push(p.x-A.x,y,p.z-A.z);C.push(...c.toArray());return P.length/3-1;};
 const rows=Math.ceil(L/1.8),cols=7;
 for(let j=0;j<=rows;j++)for(let i=0;i<cols;i++){
  const d=j/rows*L,u=i/(cols-1)*2-1,p=headwaterTrailAt(d,u*(1.36+.32*Math.sin(.024*d)+.19*Math.sin(.113*d+1.9))),
   edge=1-u*u,c=earth.clone().lerp(rock,.19+.36*hash(j,i,1567)+.15*edge);
  const k=add(p,groundAtWalk(p.x,p.z)+.018+.02*edge,c);
  if(i&&j)I.push(k-cols-1,k-1,k,k-cols-1,k,k-cols);
 }
 let posts=0;
 for(let d=36;d<L;d+=52){
  const post=headwaterTrailAt(d,posts%2?-2.78:2.78),y=groundAtWalk(post.x,post.z)-.06,seed=hash(posts,3,5574),
   tall=.67+.42*seed,r=.092+.053*seed,lean=.14*(seed-.5),base=P.length/3;
  for(let n=0;n<2;n++)for(let k=0;k<7;k++){
   const a=k/7*Math.PI*2+seed*3.1;
   add({x:post.x+r*(1-n*.31)*Math.cos(a)+n*lean,z:post.z+r*(1-n*.19)*Math.sin(a)-lean*n*.3},y+tall*n,
    bark.clone().lerp(rock,.06+.25*hash(posts,k,731)));
   if(n){const m=base+k,p=base+(k+1)%7;I.push(m,p,m+7,m+7,p,p+7);}
   if(n&&k>1)I.push(base+7,base+6+k,base+7+k);
  }
  posts++;
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
 g.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 const mesh=new T.Mesh(g,mat);mesh.receiveShadow=true;root.add(mesh);
 return {root,receipt:{length:L,posts},dispose(){g.dispose();mat.dispose();}};
}
