import {veilClimbClosest} from './veilbreak-climb-field.mjs';
import * as T from 'three';
import {TILE,SEED,hash,noise,renderedHeight,NEAR} from './world.mjs';
import {veilZone,veilLocal,veilAxis,veilRoad,smooth} from './veilbreak-field.mjs';
const faded=['#a47d5c','#876248','#7c5342','#a66748','#d5b193','#6b4b3f'].map(n=>new T.Color(n));
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide});
const rnd=(i,j,k)=>hash(i,j,SEED+78231+k);
const allSides=7;
export const veilGroundCell=(cx,cz)=>veilZone((cx+.5)*TILE,(cz+.5)*TILE)>.44;
export function veinScreeChunk(cx,cz,n=NEAR,sample=null) {
 const P=[],C=[],F=[],x0=cx*TILE,z0=cz*TILE;
 const ground=sample??((x,z)=>renderedHeight(cx,cz,x,z,n));
 const add=(x,y,z,c)=>{P.push(x-x0,y,z-z0);C.push(...c.toArray());return P.length/3-1;};
 let slabs=0,gravel=0;
 function flake(x,z,y,d,b,r,h){
  const theta=.8+.81*noise(x*.00094,z*.00104,SEED+98283)+2.8*rnd(d,b,18),cs=Math.cos(theta),sn=Math.sin(theta);
  const tint=faded[Math.floor(rnd(d,b,9)*faded.length)], elong=.37+.39*rnd(d,b,10),base=P.length/3;
  for(let i=0;i<3;i++)for(let k=0;k<allSides;k++){
   const a=k/allSides*2*Math.PI+.2*i/r,angleJitter=.24*(rnd(d+k,b,1)-.5);
   const f=(i===2?.82:1)*(i===0?.91:1)*(.64+.53*rnd(d+k,b,3));
   const rx=r*f*Math.cos(a+angleJitter),rz=r*f*elong*Math.sin(a);
   const X=x+cs*rx-sn*rz+.11*i*cs,Z=z+sn*rx+cs*rz+.11*i*sn;
   const Y=i===0?ground(X,Z)-.12:y+h*(i===1?.32:1)+h*(.30*Math.sin(a)+.10*Math.cos(2*a));
   add(X,Y,Z,tint.clone().multiplyScalar((i===2?.99:.72)+.18*rnd(d+k,b+i,11)));
   if(i){const u=base+i*allSides+k,v=base+i*allSides+(k+1)%allSides;F.push(u-allSides,v-allSides,u,u,v-allSides,v);}
  }
  const center=add(x+.19*cs,y+h*1.13,z+.19*sn,tint.clone().multiplyScalar(1.03));
  for(let j=0;j<allSides;j++)F.push(base+2*allSides+j,base+2*allSides+(j+1)%allSides,center);
 }
 for(let k=0;k<2;k++){
  const count=k?24:11;
  for(let j=0;j<count;j++)for(let i=0;i<count;i++){
   const a=cx*count+i,b=cz*count+j,x=x0+(i+.11+.78*rnd(a,b,1+k))*TILE/count,z=z0+(j+.11+.78*rnd(a,b,5+k))*TILE/count;
   if(veilZone(x,z)<.44||(veilClimbClosest(x,z)?.offset??Infinity)<8.6)continue;
   const q=veilLocal(x,z),fromRoad=Math.abs(q.v-veilRoad(q.s)),fromWall=Math.abs(q.v-veilAxis(q.s)),
         band=noise(q.s*.029+13,q.v*.015-91),h=ground(x,z);
   if(fromRoad<(k?3.3:12.2)||h<19)continue;
   const grade=Math.hypot(h-ground(x+3,z),h-ground(x,z+3))/3,fan=.19+.81*smooth(135,225,fromWall)*(1-smooth(460,630,fromWall));
   if(grade>.83||rnd(a,b,7)<(k?.76:.86)-fan*.52-.20*smooth(.36,.76,band))continue;
   const size=rnd(a,b,16),r=k?.11+.39*size**2:.54+3.7*size**2;
   if(x-x0<r*1.4||x0+TILE-x<r*1.4||z-z0<r*1.4||z0+TILE-z<r*1.4)continue;
   flake(x,z,h,a,b,r,r*(.15+.24*rnd(a,b,6)));
   if(k)gravel++;else slabs++;
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(F);
 g.computeVertexNormals();if(P.length)g.computeBoundingSphere();
 const obj=new T.Mesh(g,mat);obj.name='Veilbreak · ironstone scree fans';obj.receiveShadow=true;
 return {mesh:obj,tufts:0,slabs,gravel};
}
