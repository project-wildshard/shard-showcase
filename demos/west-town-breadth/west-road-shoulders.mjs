import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';

const C=h=>new T.Color(h);
const f=(n)=>{const v=Math.sin(n*31.329+18.703)*42817.117;return v-Math.floor(v);};
const S=T.MathUtils.smoothstep,L=T.MathUtils.lerp;
const bands=[
 {name:'north gate weathered shoulder',x0:-169.4,x1:-136.2,inner0:7.75,inner1:6.02,w0:4.26,w1:2.03,sign:-1,seed:82},
 {name:'south gate low pasture bank',x0:-165.2,x1:-135.6,inner0:8.78,inner1:6.18,w0:3.83,w1:1.71,sign:1,seed:143},
];
const toRad=Math.PI*2;
function position(b,t,u){
 const x=L(b.x0,b.x1,t);
 const lip=L(b.inner0,b.inner1,t)+.31*Math.sin(8*t+b.seed)+.12*Math.cos(20*t);
 return [x,b.sign*(lip+u*L(b.w0,b.w1,t)*(1+.17*Math.sin(12*t)))];
}
function swell(b,t,u){
 const fade=S(t,0,.15)*(1-S(t,.80,1))*S(u,0,.21)*(1-S(u,.63,1));
 return .012+fade*(.119+.129*Math.pow(.5+.5*Math.sin(t*19.8+b.seed),1.8)+.040*Math.sin(43*t+5*u));
}

// Read where the original travel meshes actually run. Vegetation and stone
// stay low and outside their padded footprints, including the quarry fork.
export function buildWestRoadShoulders({scene,base,floorY}){
 const d=drafter(),group=new T.Group();group.name='Fitted outer West Gate banks and shale beds';
 const roots=[],v=new T.Vector3(),up=new T.Vector3(0,-1,0),ray=new T.Raycaster(v,up,0,1.1),tracks=[];
 base.traverse(o=>{
  if(o.isMesh&&/^ZIP_.*West_Gate_exterior_approach|^source_yard_footprint_plus_two_West_Gate_branches/.test(o.name)){
   o.geometry.computeBoundingBox();tracks.push([o,o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)]);
  }
 });
 if(tracks.length!==3)throw Error('West forecourt native path meshes unavailable');
 const allowed=(x,z,pad)=>{
  if(Math.abs(z)<5.85+pad)return false;
  for(const [dx,dz] of [[0,0],[-pad,0],[pad,0],[0,pad],[0,-pad]]){
   const a=x+dx,b=z+dz,sub=tracks.filter(([,t])=>a>=t.min.x&&a<=t.max.x&&b>=t.min.z&&b<=t.max.z).map(([m])=>m);
   if(sub.length){ray.set(v.set(a,.63,b),up);if(ray.intersectObjects(sub,false).length)return false;}
  }
  return true;
 };
 const pBank=[],cBank=[],coverage=[],tri=[];
 const dirt=C('#827a5c'),verdure=C('#676b45'),shale=C('#858275'),ochre=C('#a08f64'),sedge=C('#646d50');
 for(const b of bands){
  let cells=0,rejected=0,rocks=0,tussocks=0,minSide=99,max=0;
  const ns=57,nz=12;
  const grid=Array.from({length:ns+1},(_,i)=>Array.from({length:nz+1},(_,j)=>{
   const t=i/ns,u=j/nz,[x,z]=position(b,t,u);
   return {t,u,x,z,y:floorY(x,z),ok:allowed(x,z,.21)};
  }));
  const use=Array.from({length:ns},(_,i)=>Array.from({length:nz},(_,j)=>{
   const q=[grid[i][j],grid[i+1][j],grid[i+1][j+1],grid[i][j+1]],hs=q.map(a=>a.y);
   return q.every(a=>a.ok&&a.y!==null&&a.y>=-.09&&a.y<=.16)&&Math.max(...hs)-Math.min(...hs)<=.082;
  }));
  const point=(i,j)=>{
   const a=grid[i][j],{t,u}=a,near=[[i-1,j-1],[i,j-1],[i-1,j],[i,j]].filter(([x,z])=>use[x]?.[z]).length;
   const k=i*193+j*397+b.seed;
   const tone=verdure.clone().lerp(dirt,S((.5+.5*Math.sin(t*32.3+u*6.7+b.seed))*.83+.17*f(k),.15,.84)*.73)
    .lerp(ochre,.06+.13*f(k+23)).multiplyScalar(.94+.12*f(k+120));
   const fade=S(t,0,.13)*(1-S(t,.84,1))*S(u,0,.27)*(1-S(u,.71,1))*(near===4?1:0);
   const h=(swell(b,t,u)-.007)*(.31+.69*fade)+.007;
   pBank.push(a.x,a.y+h,a.z);cBank.push(tone.r,tone.g,tone.b);coverage.push(fade);
   max=Math.max(max,h);minSide=Math.min(minSide,Math.abs(a.z));
  };
  for(let i=0;i<ns;i++)for(let j=0;j<nz;j++){
   if(!use[i][j]){rejected++;continue;}
   const n=pBank.length/3;
   point(i,j);point(i+1,j);point(i+1,j+1);point(i,j+1);
   tri.push(...(b.sign>0?[n,n+2,n+1,n,n+3,n+2]:[n,n+1,n+2,n,n+2,n+3]));
   cells++;
  }
  for(let i=0;i<41;i++){
   const t=.13+.72*f(i*13+b.seed),u=.29+.49*f(i*113+b.seed),[x,z]=position(b,t,u),y=floorY(x,z);
   const r=.22+.41*f(i*973+b.seed),depth=r*(.54+.54*f(i*41+b.seed));
   if(y===null||!allowed(x,z,r+.30)||!(f(i*37+b.seed)+Math.sin(t*21)*.22>.38))continue;
   const g=swell(b,t,u)*.85,height=Math.min(.075+.145*f(i*29+b.seed),.445-g+.021);
   const geo=new T.IcosahedronGeometry(1,1).scale(r,height,depth).rotateY(f(i*214)*toRad).translate(x,y+g-.021,z);
   d.add('limestone',geo,shale.clone().lerp(ochre,.11+.31*f(i*17)).multiplyScalar(.82+.29*f(i*19)),null,.067);rocks++;
   max=Math.max(max,g+height-.021);
  }
  for(let i=0;i<188;i++){
   const t=.045+.91*f(i*17+b.seed),u=f(i*83+b.seed),[x,z]=position(b,t,u),y=floorY(x,z);
   if(y===null||!allowed(x,z,.31)||f(i*42+b.seed)+.24*Math.sin(24*t+u*7)<.32)continue;
   const a=swell(b,t,u)*.84;
   for(let j=0;j<7;j++){
    const key=i*59+j*301+b.seed,h=Math.min(.06+.15*f(key),(.446-a)/.81),w=.015+.014*f(key+13),ang=toRad*f(key+29),dx=Math.cos(ang),dz=Math.sin(ang),g=y+a-.004;
    const p=[x-dz*w,g,z+dx*w,x+dz*w,g,z-dx*w,x+.47*h*dx,g+.81*h,z+.47*h*dz];
    d.add('linen',surf(p,[0,1,2,0,2,1]),sedge.clone().lerp(ochre,.10+.60*f(key+27)).multiplyScalar(.85+.20*f(key+71)),null,.022);
    max=Math.max(max,a+.81*h);
   }
   tussocks++;
  }
  if(cells<175||rocks<10||tussocks<35||max>.46||minSide<5.93)throw Error('West shoulder placement failed '+JSON.stringify([cells,rocks,tussocks,max,minSide]));
  roots.push({name:b.name,cells,rejected,talus:rocks,tussocks,minSide,maxVisualRise:max,x:[b.x0,b.x1]});
 }
 const bg=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pBank,3)).setAttribute('color',new T.Float32BufferAttribute(cBank,3)).setAttribute('coverage',new T.Float32BufferAttribute(coverage,1)).setIndex(tri);
 bg.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.98,transparent:true,depthWrite:false});
 mat.onBeforeCompile=s=>{
  s.vertexShader='attribute float coverage; varying float vCoverage;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vCoverage=coverage;');
  s.fragmentShader='varying float vCoverage;\n'+s.fragmentShader.replace('#include <alphatest_fragment>','diffuseColor.a *= smoothstep(0.015,0.94,vCoverage);\n #include <alphatest_fragment>');
 };
 mat.customProgramCacheKey=()=>'west-shoulder-coverage-v1';
 const bank=new T.Mesh(bg,mat);bank.name='West shoulder feathered surface';bank.receiveShadow=true;group.add(bank);
 const geometry={...d.attach(group),bank:tri.length/3};scene.add(group);
 return {roots,geometry,featheredNativeJoins:true,originalTrackMeshes:tracks.map(([o])=>o.name),visualOnly:true,nativeTerrainChanged:false,nativeCollisionChanged:false,climbGeometryChanged:false};
}
