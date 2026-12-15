import {morrowTarnPlantGround} from './morrowpine-headwater-field.mjs';
import {headwaterTrailLocal} from './morrowpine-headwater-trail-field.mjs';
import {fallbankLocal} from './morrowpine-fallbank-field.mjs';
import * as T from 'three';
import {TILE,SEED,hash,noise,renderedHeight,NEAR,WATER} from './world.mjs';
import {morrowZone,morrowLocal,morrowChannel,morrowWetRadius,morrowTrail} from './morrowpine-basin-field.mjs';
import {morrowSpanLocal,morrowSpanLength} from './morrowpine-ropebridge-field.mjs';
const R=(a,b,c)=>hash(a,b,SEED+738176+c);
const FLORA=['#2d512e','#3f6b3b','#677b42','#9b9e5a','#75834a','#3a6c49'].map(c=>new T.Color(c));
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
export function morrowFernFloor(cx,cz,n=NEAR,sample=null,compact=false){
 const X=cx*TILE,Z=cz*TILE;
 if(morrowZone(X+TILE*.5,Z+TILE*.5)<.55)return null;
 const ground=sample??((x,z)=>renderedHeight(cx,cz,x,z,n)),P=[],C=[],I=[];
 let ferns=0,pinnae=0,grass=0,stones=0,deadwood=0,compactFronds=0;
 const point=(x,y,z,c)=>{P.push(x-X,y,z-Z);C.push(...c.toArray());return P.length/3-1;};
 function frond(x,y,z,L,H,theta,arch,pigment,id){
  const sx=Math.cos(theta),sz=Math.sin(theta),D=8,c0=FLORA[pigment],c1=FLORA[(pigment+2)%FLORA.length];
  if(compact){
   // Preserve the plant's envelope and placement in the outer near ring;
   // do not tessellate individual pinnae that are smaller than the pixel.
   const slices=4;
   for(let j=0;j<=slices;j++){
    const u=j/slices,stem=L*u,up=H*Math.sin(u*Math.PI*.82)+u*.104*L,
     wide=L*(.021+.126*Math.sin(u*Math.PI)**.86)*(1-.57*u),X=x+sx*stem,Z=z+sz*stem,
     colour=c0.clone().lerp(c1,.25+u*.44);
    const a=point(X-sz*wide,y+up,Z+sx*wide,colour),b=point(X+sz*wide,y+up-.034,Z-sx*wide,colour);
    if(j)I.push(a-2,a,b,a-2,b,b-2);
   }
   compactFronds++;return;
  }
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
 const SLATE=['#52605a','#66736a','#535d56','#718277'].map(c=>new T.Color(c));
 const MOSS=new T.Color('#526e40'),BARK=new T.Color('#483e30'),END=new T.Color('#9b8058');
 function flake(x,y,z,r,w,h,th,id,wet){
  const first=P.length/3,RINGS=[[.89,-.13],[.99,.03],[.76,.67],[.46,.94]],S=8;
  const a=Math.cos(th),b=Math.sin(th);
  for(let j=0;j<RINGS.length;j++){
   const [wide,level]=RINGS[j];
   for(let k=0;k<S;k++){
    const t=k*Math.PI*2/S;
    const jitter=.77+.35*R(id,k,127),u=Math.cos(t)*r*wide*jitter,v=Math.sin(t)*w*wide*jitter;
    const c=SLATE[id&3].clone().lerp(MOSS,j>1?wet*(.16+.55*R(id,k,211)):.04)
        .multiplyScalar(.74+.3*R(id,k+j*9,193));
    point(x+a*u-b*v,y+h*(level+.16*Math.cos(t*2+id)),z+b*u+a*v,c);
    if(j){const p=first+j*S+k,n=first+j*S+(k+1)%S;I.push(p-S,p,n,p-S,n,n-S);}
   }
  }
  const c=point(x,y+h*.91,z,SLATE[id&3].clone().lerp(MOSS,.36*wet));
  for(let k=0;k<S;k++)I.push(first+3*S+k,c,first+3*S+(k+1)%S);
  stones++;
 }
 function bole(x,z,th,L,r,id){
  const sx=Math.cos(th),sz=Math.sin(th),N=10,K=10,first=P.length/3;
  const lx=x-sx*L*.5,lz=z-sz*L*.5,rx=x+sx*L*.5,rz=z+sz*L*.5;
  const y0=ground(lx,lz)+r*.46,y1=ground(rx,rz)+r*.38;
  for(let j=0;j<=N;j++){
   const u=j/N,px=lx+(rx-lx)*u,pz=lz+(rz-lz)*u;
   const middle=Math.max(ground(px,pz)+r*.20,y0+(y1-y0)*u+.21*r*Math.sin(u*3.14));
   for(let k=0;k<K;k++){
    const a=k*Math.PI*2/K,rr=r*(1-.39*u)*(.81+.31*R(id,k,242));
    const c=BARK.clone().lerp(MOSS,Math.max(0,Math.sin(a))*(.25+.55*R(id,j+k,247))).multiplyScalar(.70+.35*R(id,k,231)+.12*R(id,j,244));
    point(px-sz*Math.cos(a)*rr,middle+Math.sin(a)*rr,pz+sx*Math.cos(a)*rr,c);
    if(j){const p=first+j*K+k,n=first+j*K+(k+1)%K;I.push(p-K,p,n,p-K,n,n-K);}
   }
  }
  for(const [i,x,y,z] of [[0,lx,y0,lz],[N,rx,y1,rz]]){
   const c=point(x,y,z,END);for(let s=0;s<K;s++){
    const a=first+i*K+s,b=first+i*K+(s+1)%K;
    if(i)I.push(a,b,c);else I.push(b,a,c);
   }
  }
  deadwood++;
 }
 const N=26;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const a=cx*N+i,b=cz*N+j,x=X+(i+.13+.74*R(a,b,1))*TILE/N,z=Z+(j+.13+.74*R(a,b,2))*TILE/N;
  const q=morrowLocal(x,z),d=Math.abs(q.v-morrowChannel(q.s))-morrowWetRadius(q.s),road=Math.abs(q.v-morrowTrail(q.s)),
   bridge=morrowSpanLocal(x,z),h=ground(x,z);
  if(!morrowTarnPlantGround(x,z,h,.58)||(fallbankLocal(x,z)?.offset??Infinity)<3.6||(headwaterTrailLocal(x,z)?.offset??Infinity)<2.5||d<6.5||road<4.9||d>440||h<WATER+1.8||Math.abs(bridge.v)<5.1&&bridge.s>-21&&bridge.s<morrowSpanLength+16)continue;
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
 const M=21;
 for(let j=0;j<M;j++)for(let i=0;i<M;i++){
  const a=cx*M+i,b=cz*M+j,id=(a*601+b*313)&32767;
  const x=X+(i+.14+.72*R(a,b,113))*TILE/M,z=Z+(j+.14+.72*R(a,b,119))*TILE/M;
  const q=morrowLocal(x,z),shore=Math.abs(q.v-morrowChannel(q.s))-morrowWetRadius(q.s),road=Math.abs(q.v-morrowTrail(q.s));
  const bridge=morrowSpanLocal(x,z),y=ground(x,z);
  if((fallbankLocal(x,z)?.offset??Infinity)<5.7||(headwaterTrailLocal(x,z)?.offset??Infinity)<4.0||y<WATER+.35||shore>265||road<4.4||Math.abs(bridge.v)<6.8&&bridge.s>-26&&bridge.s<morrowSpanLength+26)continue;
  if(Math.abs(ground(x+2,z)-y)+Math.abs(ground(x,z+2)-y)>1.8)continue;
  const band=noise(q.s*.025+31,q.v*.043-91,SEED+492);
  if(R(a,b,129)>.97&&road>10&&shore>15&&shore<170){
    const th=R(a,b,133)*Math.PI;
    bole(x,z,th,4.3+4*R(a,b,145),.23+.30*R(a,b,152),id);
  }else if(R(a,b,151)>.40&&band>.34){
    const th=R(a,b,157)*Math.PI,r=.15+1.17*R(a,b,159)**2;
    for(let k=0;k<3;k++){
      const tx=x+(R(id,k,166)-.5)*2.5,tz=z+(R(id,k,172)-.5)*2.5;
      flake(tx,ground(tx,tz),tz,r*(1-.19*k),r*(.52+.19*k),r*(.29+.12*k),th+k*.32,id+k,Math.min(1,1.3*band));
    }
  }
 }
 if(!I.length)return null;
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);geo.computeVertexNormals();
 const mesh=new T.Mesh(geo,mat);mesh.receiveShadow=true;mesh.name='Morrowpine · ferns and reed margin';
 return {mesh,ferns,grass,pinnae,stones,deadwood,compactFronds,dispose(){geo.dispose();}};
}
