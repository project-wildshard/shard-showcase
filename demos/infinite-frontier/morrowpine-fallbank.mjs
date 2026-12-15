import * as T from 'three';
import {MORROW_FALLBANK,MORROW_FALLBANK_LENGTH,fallbankAt} from './morrowpine-fallbank-field.mjs';
import {groundAtWalk,hash} from './world.mjs';
const P0=fallbankAt(0),P1=MORROW_FALLBANK;
export const fallbankNear=(x,z)=>Math.min(Math.hypot(x-P0.x,z-P0.z),Math.hypot(x-P1.x,z-P1.z))<550;
export function buildFallbank(){
 const root=new T.Group();root.name='Morrowpine · Fallbank shelf';root.position.set(P0.x,0,P0.z);
 const v=[],c=[],i=[],paint=new T.Color('#726348'),light=new T.Color('#a29266'),marker=new T.Color('#a6a38d');
 const put=(p,y,k)=>{v.push(p.x-P0.x,y,p.z-P0.z);c.push(...k.toArray());return v.length/3-1;};
 const N=Math.ceil(MORROW_FALLBANK_LENGTH/1.5),W=6;
 for(let j=0;j<=N;j++)for(let a=0;a<=W;a++){
  const u=a/W,s=j/N*MORROW_FALLBANK_LENGTH,edge=(u-.5)*(4.1+.77*Math.sin(s*.041)),q=fallbankAt(s,edge);
  const rgb=paint.clone().lerp(light,.25+.23*hash(j,a,90277)+.18*(1-Math.abs(u-.5)*2));
  const p=put(q,groundAtWalk(q.x,q.z)+.034+.021*Math.sin(u*Math.PI),rgb);
  if(j&&a)i.push(p-W-2,p-1,p,p-W-2,p,p-W-1);
 }
 let cairns=0;
 for(let s=17;s<MORROW_FALLBANK_LENGTH;s+=46){
  const side=cairns%2?-3.7:3.7,q=fallbankAt(s,side),y=groundAtWalk(q.x,q.z),base=v.length/3;
  for(let j=0;j<4;j++)for(let k=0;k<7;k++){
   const an=k*Math.PI*2/7+cairns*.33,r=(.52-j*.098)*(.69+.41*hash(cairns,k,5623));
   put({x:q.x+Math.cos(an)*r,z:q.z+Math.sin(an)*r},y+j*.23-.10,marker.clone().multiplyScalar(.73+.23*hash(cairns,j+k,7177)));
   if(j){const a=base+j*7+k,b=base+j*7+(k+1)%7;i.push(a-7,b-7,a,a,b-7,b);}
   if(j===3&&k>1)i.push(base+21,base+21+k-1,base+21+k);
  }
  cairns++;
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(v,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(i);
 geo.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 const mesh=new T.Mesh(geo,mat);mesh.receiveShadow=true;root.add(mesh);
 return {root,receipt:{length:MORROW_FALLBANK_LENGTH,cairns},dispose(){geo.dispose();mat.dispose();}};
}
