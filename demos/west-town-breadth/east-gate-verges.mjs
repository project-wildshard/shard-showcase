import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {fitStoneToGround,chippedCorners} from './market-aprons.mjs';
const R=k=>{const x=Math.sin(k*27.131+7.172)*53117.133;return x-Math.floor(x);};
const C=s=>new T.Color(s), mix=T.MathUtils.lerp, step=T.MathUtils.smoothstep;
const A=-7.03,B=12.6,ROAD=6.30;
const map=side=>x=>[3.49+2.94*step(x,2.8,11)+.105*Math.sin(x*.65+side),mix(10.7,13.4,step(x,-6,12))+.35*Math.cos(x*.79-side)];
function mat(){
 const m=new T.MeshStandardMaterial({roughness:.91,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 m.customProgramCacheKey=()=> 'wildshard-east-threshold-verges-v1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 w99pos; varying vec2 w99uv;\n'+s.vertexShader
   .replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n w99pos=(modelMatrix*vec4(transformed,1.)).xyz; w99uv=uv;');
  s.fragmentShader=`varying vec3 w99pos; varying vec2 w99uv;
  float w99h(vec2 k){return fract(sin(dot(k,vec2(18.373,93.315)))*41927.27);}
  float w99n(vec2 k){vec2 p=floor(k),f=fract(k);f*=f*(3.-2.*f);return mix(mix(w99h(p),w99h(p+vec2(1,0)),f.x),mix(w99h(p+vec2(0,1)),w99h(p+1.),f.x),f.y);}
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec2 w99p=w99pos.xz;
  float w99t=w99uv.x;
  float w99b=w99n(w99p*vec2(.66,1.64));
  float w99s=w99n(w99p*vec2(2.9,3.1));
  float w99f=w99n(w99p*39.);
  float w99blend=smoothstep(.12,.79,w99t+.40*(w99b-.5)+.05*(w99s-.5));
  vec3 w99dust=mix(vec3(.21,.172,.113),vec3(.34,.284,.178),w99b);
  vec3 w99grass=mix(vec3(.115,.141,.067),vec3(.233,.251,.112),w99b);
  float w99l=mix(.72,1.26,.53*w99s+.47*w99f);
  float w99fade=smoothstep(0.,.10,w99t)*(1.-smoothstep(.70,1.,w99t+.12*(w99b-.5)));
  float w99end=smoothstep(0.,.066,w99uv.y)*(1.-smoothstep(.54,1.,w99uv.y+.12*(w99b-.5)));
  diffuseColor.rgb*=mix(w99dust,w99grass,w99blend)*w99l;diffuseColor.a*=w99fade*w99end;
  `);
 };
 return m;
}
export function groundEastGateVerge({scene,floorY,floorEast}){
 const d=drafter(),root=new T.Group();
 root.name='East Gate dirt and limestone into the original green banks';
 const record=[];
 const bridge=[];
 // Replace the visible green break between the existing street and road.
 // Samples follow the original threshold mesa, including its low edge.
 // A transverse strip in longer blocks makes the terrain seam intentional.
 const bands=[[-8.175,-8.008],[-7.998,-7.843],[-7.837,-7.587],[-7.58,-7.344]];
 let bedding=0,sills=0;
 for(const [i,[a,b]] of bands.entries()){
  for(let z=-5.88+(i%2)*.16,j=0;z<5.76;j++){
   const k=i*379+j*661,end=Math.min(5.88,z+.37+.25*R(k)),c=(z+end)/2;
   const cs=[[a,z],[a,end],[b,z],[b,end]],h=cs.map(([x,q])=>floorY(x,q));
   if(h.some(y=>y===null)||Math.max(...h)-Math.min(...h)>.096)throw Error('East Gate original seam moved');
   d.add('road',surf(cs.flatMap(([x,q],j)=>[x,h[j]+.014,q]),[0,1,2,1,3,2]),C('#847968'),null,.016);bedding++;
   const floor=(x,q)=>floorY(x,q);
   if(fitStoneToGround(d,chippedCorners(a+.004,b-.005,z+.012,end-.012,k),floor,.024+.007*R(k+8),
    C(i%3===0?'#a09985':'#948c77').multiplyScalar(.88+.23*R(k+7)),k,'road'))sills++;
   if(j%5===0)bridge.push([(a+b)/2,floor((a+b)/2,c),c]);
   z=end;
  }
 }
 if(sills<55||bedding<68||bridge.length<16)throw Error('East Gate original seam did not fit');
 // Large enough to carry colour, apply on the existing floor only, clear of the
 // present stone route. Use the source on each side of the meeting seam.
 for(const side of [-1,1]){
  const width=map(side),samples=[],cache=new Map();
  const sample=(x,z)=>{
   if(Math.abs(z)<3.37)return null;
   const k=x.toFixed(4)+':'+z.toFixed(4);
   if(!cache.has(k)){
    const y=(x<3?floorY:floorEast)(x,z);
    cache.set(k,y!==null&&y>-.19&&y<.31?y:null);
   }
   return cache.get(k);
  };
  const pos=[],uv=[],ix=[];
  let laid=0,omitted=0,lumps=0,blades=0;
  const strip=(a,b,n)=>{
   for(let i=0;i<n;i++)for(let j=0;j<10;j++){
    const x=mix(a,b,i/n),end=mix(a,b,(i+1)/n),points=[];
    for(const u of [x,end])for(const v of [j/10,(j+1)/10]){
     const [near,far]=width(u),z=side*mix(near,far,v),y=sample(u,z);
     points.push({x:u,y,z,u:v,v:(u-A)/(B-A)});
    }
    if(points.some(p=>p.y===null)||Math.max(...points.map(p=>p.y))-Math.min(...points.map(p=>p.y))>.085){
     omitted++;continue;
    }
    const o=pos.length/3;
    for(const p of points){pos.push(p.x,p.y+.019,p.z);uv.push(p.u,p.v);}
    ix.push(...(side===1?[0,1,2,1,3,2]:[0,2,1,1,2,3]).map(x=>x+o));laid++;
    if(i%4===0&&j%3===1)samples.push([points[0].x,points[0].y,points[0].z]);
   }
  };
  strip(A,2.996,24);strip(3.005,B,27);
  const m=new T.Mesh(surf(pos,ix,uv),mat());
  m.name='Seam-feathered worn grass '+side;m.receiveShadow=true;
  m.renderOrder=1;root.add(m);
  const grass=[C('#585d3b'),C('#74744b'),C('#6a7047'),C('#626c48')],stone=C('#8d8068');
  for(let i=0;i<239;i++){
   const k=4381+i*733+side*1757, x=mix(A+.75,B-.9,R(k));
   const [u,v]=width(x),fraction=.19+.74*R(k+52);
   const z=side*mix(u,v,fraction);
   if(x>9.8&&R(k+23)<.48||x< -6.4&&Math.abs(z)>8.6||Math.abs(z)<6.79)continue;
   const y=sample(x,z);
   if(y===null)continue;
   if(i%7===0){
    const q=.084+.145*R(k+7),h=.033+.091*R(k+79);
    d.add('limestone',new T.IcosahedronGeometry(1,0).scale(q,h,q*.66).rotateY(R(k+14)*6.28).translate(x,y+h*.58,z),
     stone.clone().multiplyScalar(.79+.32*R(k+93)),null,.044);lumps++;
   }else{
    const p=[],ids=[],n=4+Math.floor(R(k+23)*5),h=.10+.24*R(k+12);
    for(let j=0;j<n;j++){
     const a=R(k*7+j*87)*6.283,jx=Math.cos(a),jz=Math.sin(a),sx=x+(R(k+j*11)-.5)*h*.66,sz=z+(R(k+j*61)-.5)*h*.72;
     const b=.007+.011*R(k+j*87),D=h*(.40+.55*R(k+j*27)),o=p.length/3;
     p.push(sx+jz*b,y+.010,sz-jx*b,sx-jz*b,y+.010,sz+jx*b,
      sx+jx*D*.31+jz*b*.92,y+D*.45,sz+jz*D*.32-jx*b*.92,
      sx+jx*D*.30-jz*b*.92,y+D*.48,sz+jz*D*.33+jx*b*.92,
      sx+jx*D*.68,y+D,sz+jz*D*.61);
     ids.push(o,o+1,o+2,o+2,o+1,o+3,o+2,o+3,o+4,o,o+2,o+1,o+2,o+3,o+1,o+2,o+4,o+3);
    }
    d.add('bed',surf(p,ids),grass[Math.floor(R(k+88)*4)].clone().multiplyScalar(.81+.30*R(k+7)),null,.052);blades++;
   }
  }
  if(laid<390||samples.length<25||blades<90)throw Error('East Gate exterior verge not supported: '+[side,laid,samples.length,blades]);
  record.push({side,laid,omitted,lumps,blades,samples});
 }
 const batches=d.attach(root);
 scene.add(root);
 return {record,batches,threshold:{bridge,sills,bedding,maxVisibleRaise:.034},protectedLane:[-ROAD,ROAD],nativeCollisionChanged:false,nativeFloorChanged:false,maxVisibleSkin:.019,visualOnly:true};
}
