import {ivoryTalusStyle} from './ivory-talus-field.mjs';
import {iceSurfaceCut} from './highfold-ice-route.mjs';
import * as T from 'three';
import {TILE,SEED,hash,noise,land,renderedHeight} from './world.mjs';
import {climate} from './frontier-climate.mjs';
const colors=[new T.Color('#a36342'),new T.Color('#b68a60'),new T.Color('#b6956f'),new T.Color('#987056'),new T.Color('#8e7358')];
const chalk=['#9f9280','#a9a290','#c7bda4','#aea89c','#d0c5ac'].map(x=>new T.Color(x));
const frost=[new T.Color('#8f999d'),new T.Color('#bdc4c1'),new T.Color('#798388')],green=[new T.Color('#64664f'),new T.Color('#767b60'),new T.Color('#9e9170')];
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
export function makeRegionFormations(cx,cz,n,sample=null){
 const ground=sample??((x,z)=>renderedHeight(cx,cz,x,z,n));
 const px=cx*TILE,pz=cz*TILE,ps=[],co=[],ix=[];
 let hoodoos=0,moraines=0,karst=0,ivoryTalus=0;
 for(let r=0;r<6;r++)for(let q=0;q<6;q++){
  const D=cx*6+q,Z=cz*6+r,s=hash(D,Z,SEED+271);
  const x=px+(q+.09+.83*hash(D,Z,SEED+273))*TILE/6,z=pz+(r+.10+.80*hash(D,Z,SEED+274))*TILE/6;
  if(Math.hypot(x+160,z+345)<1500)continue;
  const relief=land(x,z),c=climate(x,z,relief),y=ground(x,z);
  if(y<11||Math.abs(relief.y-y)>8.9)continue;
  if(iceSurfaceCut(x,z,y))continue;
  const delta=Math.max(...[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>Math.abs(y-ground(x+a*3,z+b*3))));
  if(delta>3.45)continue;
  const talus=ivoryTalusStyle(x,z);
  if(talus){
   if(!talus.want||s<.39)continue;
   const choose=hash(D,Z,SEED+572821),width=2.65+12.5*choose*choose,H=(.87+4.5*choose)*(.55+.45*s);
   if(x-px<width+1||px+TILE-x<width+1||z-pz<width+1||pz+TILE-z<width+1)continue;
   const theta=.95*Math.sign(talus.u)+.52*hash(Z,D,SEED+572822),coo=Math.cos(theta),sii=Math.sin(theta);
   const at=ps.length/3,sides=11,L=[[0,1],[.16,.99],[.26,.90],[.61,.86],[.84,.73],[1,.33]];
   for(let l=0;l<L.length;l++)for(let k=0;k<sides;k++){
    const [w,f]=L[l],a=k/sides*Math.PI*2+.048*l,rr=(.78+.33*hash(D+k,Z,SEED+572826))*width*f;
    const rX=Math.cos(a)*rr,rZ=Math.sin(a)*rr*.51;
    const X=x+rX*coo-rZ*sii+Math.sign(talus.u)*w*width*.29,Z0=z+rX*sii+rZ*coo;
    const y0=l?y-.52+H*w+Math.cos(a)*.38*H*w:ground(X,Z0)-.28;
    ps.push(X-px,y0,Z0-pz);
    const tint=chalk[(l+(D&1))%chalk.length].clone().multiplyScalar(.82+.26*hash(D+k,Z+l,SEED+572828));
    co.push(...tint.toArray());
    if(l){
     const i=at+l*sides+k,j=at+l*sides+(k+1)%sides;
     ix.push(i-sides,j-sides,i,i,j-sides,j);
    }
   }
   const center=ps.length/3;ps.push(x-px+Math.sign(talus.u)*width*.25,y-.37+H,z-pz);
   co.push(...chalk[2].toArray());
   for(let k=0;k<sides;k++)ix.push(at+(L.length-1)*sides+k,at+(L.length-1)*sides+(k+1)%sides,center);
   ivoryTalus++;continue;
  }
  const red=c.w[1]>.34&&s>.53,ice=c.w[0]>.48&&s>.82,wet=c.w[2]>.62&&s>.83;
  if(!red&&!ice&&!wet)continue;
  const noise0=noise(x*.0039,z*.0041,SEED+278),f=hash(D,Z,SEED+290);
  const h=red?4.2+17*f**1.75:ice?1.6+4.9*f:5.2+12*f**1.18;
  const w=red?2.3+3.55*noise0:ice?4.5+5*f:2.3+3.89*noise0;
  const step=red?[[0,1],[.12,.85],[.35,.70],[.46,.62],[.53,.79],[.61,.78],[.66,.55],[.84,.39],[.91,.52],[.98,.45],[1,.07]]:
   ice?[[0,1],[.18,.98],[.51,.68],[.76,.44],[1,.06]]:
   [[0,1],[.14,.86],[.47,.69],[.71,.56],[.86,.5],[1,.08]];
  const piles=red?(f>.7?3:2):1;
  for(let v=0;v<piles;v++){
   const size=1.-.23*v,rotation=hash(D+v,Z,SEED+298)*Math.PI*2;
   const dx=v*w*.93*Math.cos(rotation),dz=v*w*.93*Math.sin(rotation);
   const u=x+dx,j=z+dz;
   if(u<px+2||u>px+TILE-2||j<pz+2||j>pz+TILE-2)continue;
   const base=ground(u,j)-Math.min(2.4,w*.49);
   if(Math.abs(base-y)>5.2)continue;
   const at=ps.length/3,sides=red?12:10;
   for(const [a,[t,factor]] of step.entries())for(let k=0;k<sides;k++){
    const th=k/sides*Math.PI*2+rotation+.09*t,fr=.79+.42*hash(D+k,Z+v,SEED+285);
    const nick=1.-.33*Math.max(0,Math.cos(th+(D%17)*.37))*Math.sin(t*Math.PI)**2;
    const wi=w*factor*size*fr*nick;
    const lean=(hash(D+v,Z,SEED+311)-.5)*w*t*t*2.5;
    ps.push(u-px+wi*Math.cos(th)+lean,base+t*h*size+.38*t*Math.sin(th*3.1+v)+.26*t*Math.cos(th*1.3+r),j-pz+wi*Math.sin(th)*(ice?.69:.89)+lean*.57);
    const family=red?colors:ice?frost:green,cl=family[(red?a:k+2*a)%family.length].clone();
    const rift=.83+.29*hash(D+k,Z+a,SEED+313);
    co.push(...cl.multiplyScalar(rift).toArray());
    if(a){
     const f=at+a*sides+k,g=at+a*sides+(k+1)%sides;ix.push(f-sides,g-sides,f,f,g-sides,g);
    }
   }
   if(red)hoodoos++;else if(ice)moraines++;else karst++;
  }
 }
 if(!ix.length)return null;
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(ps,3)).setAttribute('color',new T.Float32BufferAttribute(co,3)).setIndex(ix);
 g.computeVertexNormals();g.computeBoundingSphere();
 const mesh=new T.Mesh(g,mat);mesh.name='Geology · layered hoodoos, glacial scree, rainwood karst';mesh.receiveShadow=true;
 return {mesh,hoodoos,moraines,karst,ivoryTalus};
}
