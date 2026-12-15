import * as T from 'three';
import {fernLocal,fernSeat,fernValleyCentre,FERNREACH} from './fernreach-fall-line.mjs';
import {groundAtWalk,hash} from './world.mjs';
const v=-420,mid=fernValleyCentre(v),p0=fernSeat(mid,v),width=2.53,lo=-38,hi=38;
const X=(u,z=0)=>fernSeat(u+mid,v+z),get=(u,z=0)=>{const p=X(u,z);return groundAtWalk(p.x,p.z);},
Y0=get(lo)+.11,Y1=get(hi)+.11;
const clamp=(x,n=0,m=1)=>Math.min(m,Math.max(n,x));
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),stone=C('#6d7567'),moss=C('#655d43'),timber=C('#5e4d39');
const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,side:T.DoubleSide});
export const fernBridgeRoute={lo,hi,width};
export function fernBridgeLocal(x,z){
 const a=fernLocal(x,z);return {u:a.u-mid,side:a.v-v};
}
export function fernBridgeDeck(u){
 const q=clamp((u-lo)/(hi-lo));
 return Y0+(Y1-Y0)*q+3.95*Math.pow(Math.sin(q*Math.PI),1.12);
}
export function fernBridgeFloor(x,z,native,y){
 const q=fernLocal(x,z),u=q.u-mid,d=q.v-v;
 if(u<lo-.38||u>hi+.38||Math.abs(d)>width||y<fernBridgeDeck(u)-1.17)return native;
 return Math.max(fernBridgeDeck(u),native);
}
export function fernBridgeAllows(s,x,z){
 const q=fernLocal(x,z),a=fernLocal(s.x,s.z),u=a.u-mid;
 if(u<lo+1.1||u>hi-1.1||Math.abs(a.v-v)>width-.15||s.y<fernBridgeDeck(u)-.38)return true;
 if(q.u<mid+lo+1.1||q.u>mid+hi-1.1)return true;
 return Math.abs(q.v-v)<width-.22;
}
export function fernBridgeEntry(){
 const a=X(lo-5),b=X(hi);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.018};
}
export function buildFernreachStonebridge(){
 const root=new T.Group();root.position.set(p0.x,0,p0.z);root.rotation.y=FERNREACH.yaw;
 root.name='Fernreach lower crossing · stepped stone and cedar';
 const P=[],RGB=[],I=[];let capstones=0,arches=0,samples=0;
 function face(...arg){
  const colour=arg.pop(),at=P.length/3;
  for(const q of arg){P.push(...q.toArray());RGB.push(...colour.toArray());}
  I.push(at,at+1,at+2,at,at+2,at+3);
 }
 const paint=(t,i,j)=>t.clone().multiplyScalar(.76+.33*hash(i,j,669708));
 for(let i=0;i<184;i++){
  const a=lo+(hi-lo)*i/184,b=lo+(hi-lo)*(i+.96)/184;
  for(let row=0;row<7;row++){
   const z=(2*row/7-1)*width,zz=(2*(row+.95)/7-1)*width;
   face(V(a,fernBridgeDeck(a),z),V(b,fernBridgeDeck(b),z),V(b,fernBridgeDeck(b),zz),V(a,fernBridgeDeck(a),zz),paint(stone,i,row));
   capstones++;
  }
 }
 for(const [i,center] of [-26,0,26].entries()){
  const radius=i===1?11.6:10.45,grade=fernBridgeDeck(center)-2.39;
  const f=(angle,R,out)=>V(center+R*Math.cos(angle),grade-2.1+3.7*(R/radius)*Math.sin(angle),out);
  for(let k=0;k<29;k++){
   const a=k*Math.PI/29+.007,b=(k+1)*Math.PI/29-.007,radius2=radius+1.1;
   for(const sign of [-1,1]){
    const c=paint(stone,k,i),z=sign*2.13,d=sign*1.53;
    face(f(a,radius,z),f(b,radius,z),f(b,radius2,z),f(a,radius2,z),c);
    face(f(a,radius,z),f(b,radius,z),f(b,radius,d),f(a,radius,d),c.clone().multiplyScalar(.78));
   }
   arches++;
  }
 }
 for(const [k,u] of [-37,-14,14,37].entries())for(const z of [-1.84,1.84]){
  const bottom=get(u,z)-.25,high=fernBridgeDeck(u)-.19; samples++;
  for(let h=0;h<8;h++){
   const a=h*Math.PI/4,b=(h+1)*Math.PI/4,r=1.34,p=(q,y)=>V(u+Math.cos(q)*r,y,z+Math.sin(q)*r);
   face(p(a,bottom),p(b,bottom),p(b,high),p(a,high),paint(stone,h,k));
  }
 }
 // Proper spandrels connect the arch ring to the path slab. The
 // openings remain physical, with radial voussoirs visible underneath.
 let spandrels=0,abutments=0;
 const spanCenters=[-26,0,26];
 const under=(u,z)=>{
  let floor=get(u,z)-.29;
  for(const [j,c] of spanCenters.entries()){
   const r=j===1?11.6:10.45, a=1.1+r, x=Math.abs(u-c);
   if(x>=a)continue;
   floor=Math.max(floor,fernBridgeDeck(c)-4.49+3.7*a/r*Math.sqrt(1-(x/a)**2));
  }
  return Math.min(fernBridgeDeck(u)-.18,floor);
 };
 const plinth=C('#536158'),chalk=C('#929581'),seam=C('#57564a');
 for(let k=0;k<228;k++){
  const u=lo+(hi-lo)*k/228,q=lo+(hi-lo)*(k+1)/228;
  const taper=i=>.29*Math.sin(Math.PI*(i-lo)/(hi-lo));
  for(const sign of [-1,1]){
   const z=sign*(2.29+taper(u)),w=sign*(2.29+taper(q));
   const y=under(u,z),yy=under(q,w),top=fernBridgeDeck(u)-.032,r=fernBridgeDeck(q)-.032;
   const depth=Math.max(0,top-y),depth2=Math.max(0,r-yy);
   for(let level=0;level<5;level++){
    const l=level/5,l2=(level+1)/5,stagger=level%2===0?.001:.006;
    const dust=hash(k,level+sign*5,67032);
    const c=paint(plinth.clone().lerp(chalk,dust*.44+.31*l).lerp(seam,(1-l)*.16),k,level);
    face(V(u,y+depth*l,z),V(q,yy+depth2*l,w),V(q,yy+depth2*(l2-stagger),w),V(u,y+depth*(l2-stagger),z),c);
    spandrels++;
   }
   face(V(u,top,z),V(q,r,w),V(q,r,sign*width),V(u,top,sign*width),paint(chalk,k,sign));
   // Underside of the arch is an actual continuous stone vault.
   if(sign<0)face(V(u,y,z),V(q,yy,w),V(q,under(q,-w),-w),V(u,under(u,-z),-z),paint(seam,k,3));
  }
 }
 for(let j=0;j<2;j++){
  const sign=j===0?-1:1,t=sign*(hi+.018);
  for(let band=0;band<9;band++){
   const z=-width+band*2*width/9,w=-width+(band+1)*2*width/9,
     a=get(t,z)-.10,b=get(t,w)-.10,top=fernBridgeDeck(t)-.025;
   face(V(t,a,z),V(t,b,w),V(t,top,w),V(t,top,z),paint(chalk,band,j));
   abutments++;
  }
 }
 for(let k=0;k<22;k++){
  const u=lo+1+k*(hi-lo-2)/22,q=u+(hi-lo-2)/22;
  for(const z of [-width+.17,width-.17]){
   const y=fernBridgeDeck(u),yy=fernBridgeDeck(q),c=paint(timber,k,z);
   face(V(u-.13,y,z),V(u+.13,y,z),V(u+.13,y+1.13,z),V(u-.13,y+1.13,z),c);
   face(V(u,y+.94,z),V(q,yy+.94,z),V(q,yy+1.09,z),V(u,y+1.09,z),paint(moss,k,z));
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(RGB,3)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingSphere();const mesh=new T.Mesh(g,material);mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);
 return {root,receipt:{deckMetres:hi-lo,capstones,radialStoneSlices:arches,nativeSeats:samples,spandrelFaces:spandrels,stoneAbutments:abutments},dispose(){g.dispose();}};
}
