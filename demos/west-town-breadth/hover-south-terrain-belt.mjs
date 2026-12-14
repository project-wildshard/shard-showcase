import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
const V=(...x)=>new T.Vector3(...x),C=x=>new T.Color(x),sm=T.MathUtils.smoothstep;
const u=(a,b)=>{const h=Math.sin(a*73.19+b*177.23+.69)*46823.39;return h-Math.floor(h);};
const x0=-246,x1=-147.2,z0=235.17,z1=247.3;

function terrainHeight(x,z){
 const t=(x-x0)/(x1-x0),w=(z-z0)/(z1-z0);
 const taper=sm(t,0,.053)*(1-sm(t,.86,1));
 const profile=sm(w,0,.36)*(1-sm(w,.62,1));
 const first=3.6*Math.exp(-(((x+221.)/15.5)**2)),second=4.05*Math.exp(-(((x+183.)/17.0)**2));
 const base=1.27+.47*Math.sin(x*.166)+.29*Math.cos((x+z)*.50);
 return (base+first+second)*profile*taper;
}

export function buildHoverSouthTerrainBelt(scene,base){
 const source=base.getObjectByName('HOVER_|_ground_extension_y_-128_to_-248'),
  course=base.getObjectByName('zone_paving_precise_footprint_and_Park_Gate_route');
 if(!source?.isMesh||!course?.isMesh)throw Error('Need the native southern yard width');
 scene.updateMatrixWorld(true);const cg=course.geometry,sg=source.geometry;
 const B=new T.Box3().setFromObject(course,true);
 if(Math.abs(B.max.z-234)>.03)throw Error('Keep the two terraces outside the signed yard');
 const probe=new T.Raycaster(V(0,1,0),V(0,-1,0),0,1.7);
 function native(x,z){
  probe.ray.origin.set(x,1,z);
  const f=probe.intersectObject(source,false)[0]?.point.y;
  if(!Number.isFinite(f)||f<-.10||f>.089)throw Error('South ridge has no original ground '+[x,z,f]);
  return f;
 }
 const root=new T.Group(),d=drafter();root.name='South riding-yard tree terraces outside the course';
 const N=110,M=16,P=[],I=[],palette=[];
 for(let j=0;j<=N;j++)for(let i=0;i<=M;i++){
  const q=j/N,w=i/M,x=T.MathUtils.lerp(x0,x1,q),z=T.MathUtils.lerp(z0,z1,w),baseY=native(x,z);
  const y=baseY+terrainHeight(x,z)-.016;
  P.push(x,y,z);
  const a=C('#666f52').lerp(C('#89816a'),.18+.29*u(i,j)+.13*Math.sin(x*.3+w*10));
  a.lerp(C('#4a654c'),sm(y,1.4,4.3)*.31).multiplyScalar(.85+.28*u(j,7+i));
  palette.push(a.r,a.g,a.b);
  if(j<N&&i<M){const k=j*(M+1)+i;I.push(k,k+1,k+M+1,k+1,k+M+2,k+M+1);}
 }
 const floor=surf(P,I);
 floor.setAttribute('color',new T.Float32BufferAttribute(palette,3));
 const soil=new T.MeshStandardMaterial({vertexColors:true,roughness:.99,color:'#e0d8c4'});
 soil.customProgramCacheKey=()=>'range-south-chalk-faces-v1';
 soil.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 southRidgeP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n southRidgeP=position;');
  s.fragmentShader='varying vec3 southRidgeP;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float b=sin(southRidgeP.y*9.1+sin(southRidgeP.x*.34)+sin(southRidgeP.z*.42));
   float cut=smoothstep(.69,.95,b);
   float h=smoothstep(1.1,3.8,southRidgeP.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.37,1.20,.92),cut*.34*h);
  `);
 };
 const strip=new T.Mesh(floor,soil);strip.name='Two raised chalk shoulders behind the original yard';
 strip.castShadow=true;strip.receiveShadow=true;root.add(strip);
 const bark=C('#514638'),colors=['#43553f','#556548','#6b7957','#3f6346','#5c713e'].map(C);
 let planted=0,crownParts=0;
 for(let i=0;i<52;i++){
  const x=x0+1.05+(x1-x0-2.72)*(i+.5)/52+(u(i,8)-.5)*.8;
  if(i%19===10||i%13===5)continue;
  const z=240.17+2.26*u(i,3);
  const h=2.04+1.84*u(i,11)+1.43*sm(terrainHeight(x,z),1.1,3.4);
  const y=native(x,z)+terrainHeight(x,z)-.078,lean=(u(i,17)-.5)*.78;
  const col=colors[i%colors.length];
  d.bar('oak',[x,y,z],[x+lean,y+h*.83,z-.13],.17+.08*u(i,3),.177,bark);
  for(let j=0;j<10;j++){
   const a=j*2.39+u(i,j)*.62,r=.36+.92*u(j,i),m=(.37+.58*u(i+2,j+22))*(.7+h*.118);
   const tx=x+Math.cos(a)*r+lean*.77,ty=y+h*(.62+.39*u(j+5,i)),tz=z+Math.sin(a)*r;
   if(tz-m<235.14)continue;
   if(j%2===0)d.bar('oak',[x+lean*.55,y+h*.43,z],[tx,ty,tz],.073,.084,bark);
   const g=new T.IcosahedronGeometry(m,1).scale(1.03,.78+u(j,i+13)*.18,1.02).translate(tx,ty,tz);
   d.add('bed',g,col.clone().lerp(colors[(i+j)%5],u(j,i)*.36).multiplyScalar(.74+.39*u(i+13,j)),null,.053,i*37+j);crownParts++;
  }
  planted++;
 }
 const layers=d.attach(root);scene.add(root);
 const bounds=new T.Box3().setFromObject(root,true);
 if(bounds.min.z<B.max.z+.55||source.geometry!==sg||course.geometry!==cg)throw Error('Southern foliage entered the native rideable course');
 return {root,toggle(on){root.visible=!!on;},receipt:{nativeOriginalGroundSamples:(N+1)*(M+1),originalCourseKept:true,originalGroundKept:true,addedColliders:0,
  courseReserve:+(bounds.min.z-B.max.z).toFixed(3),treeCount:planted,layeredCrowns:crownParts,drawBatches:Object.keys(layers).length+1,area:[x0,x1,z0,z1]}};
}
