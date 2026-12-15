import {coatFrostglassMarketWood} from './frostglass-market-surfaces.mjs';
import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {FROSTGLASS,FROST_QUAYS,frostQuaySeat,frostQuayBend,frostQuayDeck,frostQuayHalfWidth} from './frostglass-inlet-field.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),UP=V(0,1),Q=new T.Quaternion();
const C=s=>new T.Color(s),wood=C('#5f5149'),bleached=C('#a39c81'),iron=C('#425963'),rope=C('#b3aca3');
const r=(u,v)=>hash(u,v,214477);
export function buildFrostQuays(){
 const root=new T.Group();
 const G=[new T.BoxGeometry(),new T.CylinderGeometry(.5,.54,1,10),new T.CylinderGeometry(.52,.52,1,7)];
 const M=[new T.MeshStandardMaterial({roughness:.88}),new T.MeshStandardMaterial({roughness:.94}),new T.MeshStandardMaterial({roughness:.78,metalness:.19})];
 coatFrostglassMarketWood(M[0]);
 const Y=new T.Object3D(),subs=[];
 for(let i=0;i<FROST_QUAYS.length;i++){
  const port=FROST_QUAYS[i],q=new T.Group();root.add(q);
  q.position.set(port.x,port.deck,port.z);q.rotation.y=FROSTGLASS.yaw+(port.dir<0?Math.PI:0);
  const P=[[],[],[]],bend=u=>frostQuayBend(i,u)*(port.dir<0?-1:1),height=u=>frostQuayDeck(i,u)-port.deck;
  function add(k,p,sc,c,r=Q){P[k].push({p,sc,c,r:r.clone()});}
  function beam(a,b,w,t,c,kind=0){
   const delta=b.clone().sub(a),rot=new T.Quaternion().setFromUnitVectors(UP,delta.clone().normalize());
   add(kind,a.clone().lerp(b,.5),V(w,delta.length(),t),c,rot);
  }
  const half=u=>frostQuayHalfWidth(i,u)-.075;
  const length=port.span,N=Math.floor((length+2.9)*1.68);
  for(let a=0;a<N;a++){
   const u=-2.7+a*.596,y=height(u),v=bend(u);
   const seaFace=wood.clone().lerp(C('#866b55'),i?.52:.18);
   const timber=seaFace.lerp(bleached,.34+.47*r(a,i+36)).multiplyScalar(.91+.14*r(a,i+52));
   add(0,V(v,y-.109,u),V(2*half(u)-.13*r(a,19),.217,.574),timber,new T.Quaternion().setFromAxisAngle(UP,.012*Math.sin(a*1.71)));
   if(a%5===0)for(const e of [-2.46,2.46])add(2,V(v+e*half(u)/3.125,y+.009,u),V(.065,.028,.065),iron);
  }
  for(let j=0;j<12;j++){
   const u=1.3+j*(length-3.1)/11,hu=height(u),v=bend(u);
   for(const side of [-1,1]){
    const e=v+(half(u)-.215)*side,world=frostQuaySeat(i,u,e*(port.dir<0?-1:1)),bed=groundAtWalk(world.x,world.z)-port.deck-.28;
    const dark=wood.clone().lerp(bleached,.22+r(j,i+117)*.35);
    beam(V(e+.023,bed,u),V(e,hu+1.16,u),.33,.32,dark,1);
    add(2,V(e,hu+.95,u),V(.36,.11,.36),iron);
    if(j<11){
     const uu=u+(length-3.1)/11,xx=bend(uu)+(half(uu)-.215)*side,h1=height(uu);
     for(const k of [.64,1.02]){
      const mid=(u+uu)/2,yy=(hu+h1)*.5+k-.11;
      beam(V(e,hu+k,u),V((e+xx)*.5,yy,mid),.045,.045,rope,1);
      beam(V((e+xx)*.5,yy,mid),V(xx,h1+k,uu),.045,.045,rope,1);
     }
    }
   }
   beam(V(v-half(u)+.145,hu-.32,u),V(v+half(u)-.145,hu-.32,u),.33,.26,wood);
  }
  for(const sign of [-1,1]){
   const u=length-1.22,v=bend(u)+sign*2.8;add(1,V(v,height(u)+.39,u),V(.52,.73,.50),wood);
   add(2,V(v,height(u)+.78,u),V(.61,.14,.58),iron);
  }
  const hu=height(length-1.22),x=bend(length-1.22);
  beam(V(x-2.81,hu+.68,length-1.22),V(x+2.81,hu+.68,length-1.22),.081,.085,rope,1);
  const draws=P.map((rows,k)=>{
   // Instance-space grain follows actual metre-scale plank joins.
   const geometry=k===0?G[0].clone():G[k];
   if(k===0)geometry.setAttribute('aMarketSurface',new T.InstancedBufferAttribute(new Float32Array(rows.length),1));
   const m=new T.InstancedMesh(geometry,M[k],rows.length);
   rows.forEach((a,j)=>{Y.position.copy(a.p);Y.scale.copy(a.sc);Y.quaternion.copy(a.r);Y.updateMatrix();m.setMatrixAt(j,Y.matrix);m.setColorAt(j,a.c);});
   m.receiveShadow=true;m.castShadow=k===0;m.computeBoundingSphere();q.add(m);return m;
  });subs.push(draws);
 }
 return {root,receipt:{quays:2,metres:FROST_QUAYS.map(q=>q.span),draws:6,connectedUnderfoot:true,physicalWood:true},dispose(){subs.flat().forEach(x=>x.dispose());subs.forEach(x=>x[0].geometry.dispose());G.forEach(g=>g.dispose());M.forEach(m=>m.dispose());}};
}
