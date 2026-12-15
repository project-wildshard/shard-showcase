import * as T from 'three';
import {saltglassLocal,saltglassSeat,SALTGLASS} from './saltglass-archipelago-field.mjs';
import {groundAtWalk,hash} from './world.mjs';
const houses=[{u:420,v:-633,l:12.4,w:10.2,h:4.7},{u:438,v:-635,l:15.2,w:11.3,h:5.7},
 {u:461,v:-632,l:19.1,w:10.7,h:5.0},{u:485,v:-634,l:17.6,w:11.0,h:5.9}];
const anchor=saltglassSeat(450,-634),tau=Math.PI*2,V=(x,y,z)=>new T.Vector3(x,y,z);
const paint=['#9f9e86','#bcaa8f','#cfbc9e','#684b3a','#725943','#375b60','#906044','#b69364','#6e6955'].map(c=>new T.Color(c));
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide});
const h=(u,v)=>{const p=saltglassSeat(u,v);return groundAtWalk(p.x,p.z);};
export function saltglassArcadesAllow(x,z){
 const q=saltglassLocal(x,z);
 for(const p of houses){
  const u=q.u-p.u,v=q.v-p.v;
  if(Math.abs(u)>p.l*.53||Math.abs(v)>p.w*.53)continue;
  if(v<-p.w*.49+.32)return false;
  if(Math.abs(v-p.w*.47)<.38&&[-p.l*.44,0,p.l*.44].some(a=>Math.abs(u-a)<.41))return false;
 }
 return true;
}
export function buildEastSpitArcades(){
 const root=new T.Group();root.name='East Spit · open wind houses';root.position.set(anchor.x,0,anchor.z);root.rotation.y=SALTGLASS.yaw;
 const P=[],C=[],Ix=[];let masonry=0,tiles=0,sockets=0;
 const Q=(u,y,v)=>V(u-450,y,v+634);
 function join(a,b,c,d,m){
  const j=P.length/3;for(const e of [a,b,c,d]){P.push(...e.toArray());C.push(...m.toArray());}
  Ix.push(j,j+1,j+2,j,j+2,j+3);
 }
 const noise=(i,j)=>.76+.26*hash(i,j,49112);
 function pole(u,v,top,hue){
  const g=h(u,v),r=.25; sockets++;
  for(let i=0;i<8;i++){
   const a=i*tau/8,b=(i+1)*tau/8,p=(a,y,r)=>Q(u+Math.cos(a)*r,y,v+Math.sin(a)*r);
   join(p(a,g-.2,r*1.29),p(b,g-.2,r*1.29),p(b,top,r),p(a,top,r),paint[hue].clone().multiplyScalar(noise(i,u)));
  }
 }
 for(const [id,p] of houses.entries()){
  const ext=p.l*.515,e=p.v-p.w*.48,fr=p.v+p.w*.49,
    high=Math.max(h(p.u-ext,e),h(p.u+ext,e),h(p.u-ext,fr),h(p.u+ext,fr))+2.9;
  const roof=(u,t)=>{t=Math.max(0,Math.min(1,t));
   const z=p.v+(t*2-1)*p.w*.57,omega=Math.sin(Math.PI*t);
   return Q(u,high+p.h*(omega**.81)+.19*Math.cos(u*.283-id)*omega,z);
  };
  for(let i=0;i<41;i++)for(let j=0;j<18;j++){
   const u=p.u-ext+(i/41)*2*ext,v=p.u-ext+((i+1.12)/41)*2*ext;
   join(roof(u,j/18),roof(v,j/18),roof(v,(j+1.06)/18),roof(u,(j+1.06)/18),paint[5+(id%2)].clone().multiplyScalar(noise(i+id,j)));tiles++;
  }
  for(const u of [-p.l*.44,0,p.l*.44]){pole(p.u+u,fr,high,3);pole(p.u+u,e,high,4);}
  const runs=38;
  for(let j=0;j<runs;j++) {
   const u=p.u-ext+j/runs*2*ext,v=p.u-ext+(j+.94)/runs*2*ext;
   const gu=h(u,e),gv=h(v,e);
   for(let i=0;i<9;i++){
    const dy=(high-gu+1.0)/9,dy2=(high-gv+1.0)/9;
    if(i>2&&i<6&&j%9>2&&j%9<6)continue;
    join(Q(u,gu-.45+i*dy,e),Q(v,gv-.45+i*dy2,e),Q(v,gv-.46+(i+.94)*dy2,e),Q(u,gu-.46+(i+.94)*dy,e),
       paint[(i+j)%3].clone().multiplyScalar(noise(i+j,id)));masonry++;
   }
  }
  for(const a of [-1,1])for(let j=0;j<11;j++){
   const t=j/11,s=(j+1)/11,top=roof(p.u+a*ext,t),next=roof(p.u+a*ext,s);
   if(j>3&&j<7)continue;
   join(top.clone().setY(high+.1),top,next,next.clone().setY(high+.1),paint[8].clone().multiplyScalar(noise(id,j)));
  }
  for(let j=0;j<16;j++){
   const u=p.u-ext+(j+.27)/16*2*ext,v=p.v+p.w*.31,g=h(u,v);
   const w=.16+.41*hash(j,id,81752);
   // Low ceramic bins are tucked against a side of each frontage.
   for(let k=0;k<7;k++){
    const a=k*tau/7,b=(k+1)*tau/7;
    const pos=(a,y,r)=>Q(u+Math.cos(a)*r,y,v+Math.sin(a)*r);
    join(pos(a,g-.05,w*.68),pos(b,g-.05,w*.68),pos(b,g+.50+.4*w,w),pos(a,g+.50+.4*w,w),
      paint[j%3+6].clone().multiplyScalar(noise(k,j)));
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(Ix);
 g.computeVertexNormals();g.computeBoundingSphere();const mesh=new T.Mesh(g,mat);mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);
 return {root,receipt:{houses:houses.length,roofTiles:tiles,laidMasonry:masonry,postSeats:sockets,draws:1},dispose(){g.dispose();}};
}
