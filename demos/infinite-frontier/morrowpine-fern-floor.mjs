import * as T from 'three';
import {TILE,SEED,hash,noise,renderedHeight,NEAR,WATER} from './world.mjs';
import {morrowZone,morrowLocal,morrowChannel,morrowWetRadius,morrowTrail} from './morrowpine-basin-field.mjs';
import {morrowSpanLocal,morrowSpanLength} from './morrowpine-ropebridge-field.mjs';
const R=(a,b,c)=>hash(a,b,SEED+738176+c);
const FLORA=['#2d512e','#3f6b3b','#677b42','#9b9e5a','#75834a','#3a6c49'].map(c=>new T.Color(c));
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
export function morrowFernFloor(cx,cz,n=NEAR,sample=null){
 const X=cx*TILE,Z=cz*TILE;
 if(morrowZone(X+TILE*.5,Z+TILE*.5)<.55)return null;
 const ground=sample??((x,z)=>renderedHeight(cx,cz,x,z,n)),P=[],C=[],I=[];
 let ferns=0,pinnae=0,grass=0;
 const point=(x,y,z,c)=>{P.push(x-X,y,z-Z);C.push(...c.toArray());return P.length/3-1;};
 function frond(x,y,z,L,H,theta,arch,pigment,id){
  const sx=Math.cos(theta),sz=Math.sin(theta),D=8,c0=FLORA[pigment],c1=FLORA[(pigment+2)%FLORA.length];
  for(let j=0;j<=D;j++){
   const u=j/D,wide=.042*L*(1-u*.73),stem=L*u,up=H*Math.sin(u*Math.PI*.82)+(u*.104)*L;
   const X=x+sx*stem,Z=z+sz*stem;
   const colour=c0.clone().lerp(c1,.25+.38*u).multiplyScalar(.85+.18*R(id,j,9));
   const n=point(X-sz*wide,y+up,Z+sx*wide,colour),m=point(X+sz*wide,y+up-.014,Z-sx*wide,colour);
   if(j)I.push(n-2,n,m,n-2,m,m-2);
   if(j===0||j===D)continue;
   const span=.35*L*Math.sin(Math.PI*u)**.81*R(id,j,3)**.4;
   for(const t of [-1,1]){
    const tipX=X-sz*t*span+sx*.24*span,tipZ=Z+sx*t*span+sz*.24*span,
          midX=X-sz*t*span*.49,midZ=Z+sx*t*span*.49,fork=.036*L*(1-u*.27);
    const a=point(X,y+up,Z,c0),b=point(midX+sx*fork,y+up+span*.12,midZ+sz*fork,colour),
     c=point(tipX,y+up+span*.24*arch,tipZ,c1),d=point(midX-sx*fork,y+up-span*.14,midZ-sz*fork,colour);
    I.push(a,b,c,a,c,d);pinnae++;
   }
  }
 }
 const N=26;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const a=cx*N+i,b=cz*N+j,x=X+(i+.13+.74*R(a,b,1))*TILE/N,z=Z+(j+.13+.74*R(a,b,2))*TILE/N;
  const q=morrowLocal(x,z),d=Math.abs(q.v-morrowChannel(q.s))-morrowWetRadius(q.s),road=Math.abs(q.v-morrowTrail(q.s)),
   bridge=morrowSpanLocal(x,z),h=ground(x,z);
  if(d<6.5||road<4.9||d>440||h<WATER+1.8||Math.abs(bridge.v)<5.1&&bridge.s>-21&&bridge.s<morrowSpanLength+16)continue;
  const slope=Math.hypot(h-ground(x+2,z),h-ground(x,z+2))/2,
   patch=noise(q.s*.0125+14,q.v*.0159-830,SEED+835),weed=R(a,b,11);
  if(slope>.57||weed<.74-.55*patch)continue;
  if(R(a,b,21)>.26){
   const N=5+(R(a,b,16)*5|0),base=.55+2.29*R(a,b,8)**1.48,theta=R(a,b,17)*6.28,id=(a*577+b*137)&16383;
   for(let j=0;j<N;j++){
    const u=R(a+j,b,25),d=R(a,b+j,41);
    frond(x,h-.024,z,base*(.55+.35*u),base*(.18+.39*d),theta+j*2.39996323,1+.30*u,(j+id)%FLORA.length,id+j);
   }
   ferns++;
  }else{
   const base=.35+.76*R(a,b,8);
   for(let j=0;j<11;j++){
    const u=R(a+j,b,81)*6.28,xx=x+.56*R(a,b+j,11)*Math.cos(u),zz=z+.56*R(a,b+j,12)*Math.sin(u),
     y=ground(xx,zz),h0=base*(.7+.42*R(a,b+j,90)),c=FLORA[j%FLORA.length];
    const m=point(xx-.036,y-.014,zz,c),n=point(xx+.036,y-.014,zz,c),
     t=point(xx+.37*Math.cos(u),y+h0,zz+.31*Math.sin(u),FLORA[3]);
    I.push(m,n,t);
   }
   grass++;
  }
 }
 if(!I.length)return null;
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);geo.computeVertexNormals();
 const mesh=new T.Mesh(geo,mat);mesh.receiveShadow=true;mesh.name='Morrowpine · ferns and reed margin';
 return {mesh,ferns,grass,pinnae,dispose(){geo.dispose();}};
}
