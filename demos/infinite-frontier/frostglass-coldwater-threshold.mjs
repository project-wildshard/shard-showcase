import {buildFrostglassPortIdentity} from './frostglass-port-identity.mjs';
import * as T from 'three';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {coatFrostglassMarketWood} from './frostglass-market-surfaces.mjs';
const anchor=coldwaterStep(179),forward=coldwaterStep(188),yaw=Math.atan2(forward.x-anchor.x,forward.z-anchor.z);
const co=Math.cos(yaw),si=Math.sin(yaw),base=groundAtWalk(anchor.x,anchor.z);
const v=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),up=v(0,1,0);
const chunks=[
 {x:-13.7,z:-1.3,w:13.6,d:15.8,h:8.2,roof:3.2,color:'#7d3831'},
 {x:13.4,z:2.1,w:13.7,d:13.0,h:6.8,roof:2.55,color:'#485b59'},
 {x:16.5,z:12.1,w:11.2,d:10.6,h:9.5,roof:2.75,color:'#905044'}
];
export const UPPER_THRESHOLD=Object.freeze({arc:179,...anchor,datum:base,yaw});
export function coldwaterThresholdSeat(x,z){return {x:anchor.x+co*x+si*z,z:anchor.z-si*x+co*z};}
function local(x,z){x-=anchor.x;z-=anchor.z;return {u:co*x-si*z,w:si*x+co*z};}
export function coldwaterThresholdNear(x,z){return Math.hypot(x-anchor.x,z-anchor.z)<920;}
export function coldwaterThresholdClear(x,z){
 const p=local(x,z);return chunks.every(b=>Math.abs(p.u-b.x)>b.w*.5-.12||Math.abs(p.w-b.z)>b.d*.5-.12);
}
export function buildColdwaterThreshold(){
 const root=new T.Group();root.position.set(anchor.x,base,anchor.z);root.rotation.y=yaw;
 const batch=[[],[],[]],owned=[],Q=new T.Object3D();
 const brass=C('#b48c5a'),plaster=C('#ceb591'),wood=C('#563a31'),red=C('#8b4234'),support=C('#656860'),shadow=C('#283232'),amber=C('#f2ad6b');
 const a=(i,p,s,c,r=new T.Quaternion(),kind=0)=>batch[i].push({p,s,c,r,kind});
 const box=(x,y,z,w,h,d,c,k=0)=>a(0,v(x,y,z),v(w,h,d),c,new T.Quaternion(),k);
 const beam=(i,p,q,w,t,c)=>{const d=q.clone().sub(p);a(i,p.clone().lerp(q,.5),v(w,d.length(),t),c,new T.Quaternion().setFromUnitVectors(up,d.clone().normalize()));};
 const r=(a,b)=>{const n=Math.sin(a*51.897+b*49.203)*42618.21;return n-Math.floor(n);};
 const bed=(x,z)=>{const p=coldwaterThresholdSeat(x,z);return groundAtWalk(p.x,p.z)-base;};
 function roof(x,z,top,W,D,slant,col){
  const p=[],f=[];const cols=33,rows=24;
  function tile(u,v0){
   const swell=.291*Math.abs(u)**5*Math.abs(v0)**5;
   return v(x+u*W,top+slant*(1-Math.pow(Math.abs(v0),.89))*(1-.10*Math.abs(u)**2)+swell,z+v0*D*(1-.09*Math.abs(u)**4));
  }
  const tri=(a,b,c,t)=>{for(const q of [a,b,c]){p.push(...q.toArray());f.push(...t.toArray());}};
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const u=-1+2*i/cols,w=-1+2*j/rows,d=2/cols,h=2/rows;
   const t=col.clone().lerp(wood,.19*r(i,j)).multiplyScalar(.86+.23*r(i+19,j));
   const p0=tile(u,w),p1=tile(u+d,w),p2=tile(u+d,w+h),p3=tile(u,w+h);
   tri(p0,p2,p1,t);tri(p0,p3,p2,t.clone().multiplyScalar(.94+.065*r(i,j+6)));
  }
  const gg=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(f,3));gg.computeVertexNormals();
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.82,side:T.DoubleSide}),m=new T.Mesh(gg,mat);m.castShadow=true;m.receiveShadow=true;root.add(m);owned.push(gg,mat);
  for(const j of [-1,1])for(let i=0;i<cols;i++){
   const u=-1+2*i/cols;beam(0,tile(u,j),tile(u+2/cols,j),.15,.19,col.clone().lerp(wood,.43));
  }
 }
 for(const [j,b] of chunks.entries()){
  const {x,z,w,d,h}=b,W=w/2,D=d/2,terrain=bed(x,z),start=Math.max(-4,Math.min(2,terrain));
  const bottom=Math.min(bed(x-W,z-D),bed(x+W,z-D),bed(x-W,z+D),bed(x+W,z+D))-1.55;
  box(x,(start+bottom)/2,z,w+.36,start-bottom,d+.32,support,1);
  box(x,start+h/2,z,w,h,d,plaster.clone().multiplyScalar(.86+.16*r(j,2)),1);
  for(const s of [-1,1]){
   const xx=x+s*(W+.082),zz=z+s*(D+.082);
   for(let i=0;i<=6;i++){
    box(x-W+i*w/6,start+h*.53,zz,.166,h*1.015,.202,wood);
    box(xx,start+h*.53,z-D+i*d/6,.20,h*1.015,.166,wood);
   }
   for(const y of [.72,2.47,h*.69,h-.28]){
    box(x,start+y,zz,w+.19,.18,.22,wood);
    box(xx,start+y,z,.20,.18,d+.18,wood);
   }
  }
  // Upper windows have real recessed dark frames and several panes per bay.
  const side=x<0?1:-1,xx=x+side*(W+.134),F=side*.08;
  for(let k=0;k<4;k++){
   const z0=z-D+1.43+k*(d-2.86)/3,y=start+3.0+(j===2?.69:0);
   box(xx,y+1.21,z0,.145,2.17,1.96,shadow);
   box(xx+F,y+.10,z0,.45,.14,2.16,red);
   for(const u of [-.71,-.24,.24,.71])box(xx+F,y+1.25,z0+u,.19,2.04,.066,wood);
   box(xx+F,y+1.22,z0,.19,.072,1.96,wood);
   if(k===1||k===2)box(xx+F*.87,y+1.62,z0,.075,.81,1.58,C('#888373'));
   if(j!==2)beam(0,v(xx+F,start+4.6,z0),v(xx+1.02*side,start+4.29,z0+.11),.19,.21,wood);
  }
  // Along the uphill elevation, bay windows and timber shutters break
  // the blank wall into a series of readable faces before the reveal.
  const uphill=z-D-.18;
  for(let i=0;i<3;i++){
   const xx=x+(i-1)*w*.26,by=start+h*.62;
   box(xx,by,uphill,w*.172,1.61,.136,shadow);
   box(xx,by-.78,uphill-.07,w*.19,.11,.30,red);
   for(const dx of [-.39,0,.39])box(xx+dx,by,uphill-.12,.085,1.43,.083,wood);
   for(const dX of [-.28,.30])box(xx+dX,by+.33,uphill-.075,.43,.59,.016,j===0?C('#bc9261'):C('#7e8581'));
   box(xx,by+.79,uphill-.15,w*.20,.10,.32,wood);
   for(const q of [-1,1])box(xx+q*w*.103,by,uphill-.121,.14,1.61,.126,red);
  }
  const hue=C(b.color);roof(x,z,start+h-.13,W+.74,D+.71,b.roof,hue);
  if(j===0)roof(x-.25,z+1.09,start+h*.58,W+.87,D+.18,1.77,hue.clone().lerp(red,.24));
 }
 // Road-aligned pavilion opens toward the cliffs. Its columns stand outside
 // the native route and present warm lanterns just below the shadow edge.
 const postH=5.47;
 for(const [i,x] of [-5.65,5.67].entries())for(const z of [-4.9,4.3]){
  const y0=bed(x,z)-.76;
  box(x,(y0+1.2)/2,z,.84,1.2-y0,.84,support,1);
  box(x,(postH+.80)/2,z,.53,postH-.80,.57,red);
  box(x,postH-.36,z,.72,.11,.72,brass);
  beam(0,v(x,3.61,z),v(x*.66,5.42,z),.23,.22,wood);
  beam(1,v(x*.72,5.4,z),v(x*.72,4.86,z),.058,.064,wood);
  a(2,v(x*.72,4.55,z),v(.51,.63,.51),amber);
  a(1,v(x*.72,4.9,z),v(.62,.135,.62),red);
  a(1,v(x*.72,4.24,z),v(.57,.08,.57),wood);
 }
 for(const z of [-4.9,4.3])beam(0,v(-6.08,5.45,z),v(6.08,5.45,z),.29,.31,red);
 roof(0,-.29,5.43,7.16,6.04,2.08,C('#8e3f31'));
 const boxG=new T.BoxGeometry(),cyl=new T.CylinderGeometry(.47,.54,1,8),lampG=new T.CylinderGeometry(.41,.53,1,9);
 const wm=new T.MeshStandardMaterial({roughness:.89,emissive:'#303838',emissiveIntensity:.13}),metal=new T.MeshStandardMaterial({roughness:.77}),lamp=new T.MeshStandardMaterial({roughness:.41,emissive:'#ff9e4a',emissiveIntensity:1.35});
 coatFrostglassMarketWood(wm);boxG.setAttribute('aMarketSurface',new T.InstancedBufferAttribute(Float32Array.from(batch[0],x=>x.kind),1));
 for(const x of [-.39,.39])beam(0,v(x,5.54,-4.96),v(x,5.57,-6.68),.095,.127,wood);
 const crest=buildFrostglassPortIdentity(.82);crest.root.position.set(0,5.10,-6.66);root.add(crest.root);
 const blocks=[],G=[boxG,cyl,lampG],M=[wm,metal,lamp];
 for(let i=0;i<batch.length;i++){
  const r=new T.InstancedMesh(G[i],M[i],batch[i].length);
  batch[i].forEach((b,j)=>{Q.position.copy(b.p);Q.scale.copy(b.s);Q.quaternion.copy(b.r);Q.updateMatrix();r.setMatrixAt(j,Q.matrix);r.setColorAt(j,b.c);});
  r.castShadow=i<2;r.receiveShadow=i<2;r.computeBoundingSphere();root.add(r);blocks.push(r);
 }
 return {root,receipt:{masses:3,coveredOpeningMetres:10.7,draws:8+crest.receipt.draws,identity:crest.receipt,terrainDatum:base},dispose(){crest.dispose();blocks.forEach(x=>x.dispose());[...owned,...G,...M].forEach(x=>x.dispose());}};
}
