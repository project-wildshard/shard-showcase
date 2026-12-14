import * as T from 'three';
import {makeEastTerrainProbe} from './east-terrain-probe.mjs';
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=n=>new T.Color(n),S=T.MathUtils.smoothstep,L=T.MathUtils.lerp;
const J=(i,j)=>{const n=Math.sin(i*73.19+j*129.191+7.19)*43778.71;return n-Math.floor(n);};
const dirt=['#7e7659','#77785a','#8f8b69','#6f7258'].map(C);
const stone=['#8e8c76','#a39378','#a39b84','#6e7466','#79715d'].map(C);
const oak=['#584838','#67503a','#796049','#655b45'].map(C);
const metal=['#536b63','#5b746a','#677f6f','#867754'].map(C);
const iris=['#4e6245','#62784d','#71834d','#8e8e57','#577056'].map(C);
const sites=[
 {name:'Ironwash holding pool',center:[67.4,33.9],span:[12.8,8.4],level:.548,seed:37},
 {name:'Wet-meadow filter',center:[81.4,48.6],span:[9.5,7.1],level:.427,seed:79},
];
function meshLayer(){
 const xyz=[],rgb=[],ix=[];
 return {
  v(q,t){const j=xyz.length/3;xyz.push(...q.toArray());rgb.push(...t.toArray());return j;},
  tri(a,b,c){ix.push(a,b,c);},
  draw(a,b,c,d,m){const q=[a,b,c,d].map(p=>this.v(p,m));this.tri(q[0],q[1],q[2]);this.tri(q[0],q[2],q[3]);},
  shape(g,t){
   const p=g.attributes.position,move=xyz.length/3;
   for(let j=0;j<p.count;j++)this.v(v(p.getX(j),p.getY(j),p.getZ(j)),t.clone().multiplyScalar(.84+.21*J(j,37)));
   for(const q of g.index?.array??Array.from({length:p.count},(_,i)=>i))ix.push(move+q);
   g.dispose();
  },
  surface(m,name){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(ix);
   if(!xyz.length||!ix.length)throw Error('Empty East settling pool fabric '+name);
   g.computeVertexNormals();g.computeBoundingSphere();
   const q=new T.Mesh(g,m);q.name=name;q.receiveShadow=true;return q;
  }
 };
}
const up=v(0,1,0);
function bar(o,a,b,w,d,t){
 const q=b.clone().sub(a),n=q.length();if(n<.02)return;
 o.shape(new T.BoxGeometry(1,1,1).applyMatrix4(new T.Matrix4().compose(a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(up,q.normalize()),v(w,n,d))),t);
}
function waterMaterial(){
 const m=new T.MeshStandardMaterial({vertexColors:true,metalness:.16,roughness:.29,envMapIntensity:.60,side:T.DoubleSide});
 m.customProgramCacheKey=()=>'ironwash-settling-water-v1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 iwPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\niwPos=position;');
  s.fragmentShader=`varying vec3 iwPos;
   float iwh(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));a+=dot(a,a.yxz+19.19);return fract((a.x+a.y)*a.z);}
   float iwn(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(iwh(i),iwh(i+vec2(1,0)),q.x),mix(iwh(i+vec2(0,1)),iwh(i+vec2(1.,1.)),q.x),q.y);}
   `+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    vec2 w=iwPos.xz;
    float u=.85*sin(w.x*2.5+w.y*3.36+3.42*iwn(w*.31));
    float sw=.62*cos(w.y*6.2+w.x*.72+iwn(w*.43));
    vec3 slope=vec3(u*.033+sw*.019,0.,sw*.06+u*.012);
    normal=normalize(normal+mat3(viewMatrix)*slope);
   `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    float shade=iwn(iwPos.xz*vec2(.89,.67)),glint=iwn(iwPos.xz*3.93+shade*.42);
    float shelf=smoothstep(.52,.83,shade*.66+glint*.34);
    diffuseColor.rgb*=.79+.24*shade+.14*shelf;
    roughnessFactor=mix(.39,.21,shelf);
   `);
 };
 return m;
}
const widthAt=(P,x,z)=>Math.hypot((x-P.center[0])/P.span[0],(z-P.center[1])/P.span[1]);
function petal(o,p,key,size){
 for(let i=0;i<8;i++){
  const k=key*33+i,s=i*2.399963+J(k,64),x=Math.cos(s),z=Math.sin(s),L0=size*(.48+.59*J(k,22)),base=p.clone().add(v(x*.021,0,z*.021)),
    sag=.15+.32*J(k,91),w=size*(.028+.012*J(k,8));
  let last=[];
  for(let j=0;j<=7;j++){
   const t=j/7,r=sag*t**1.63,the=base.clone().add(v(x*r,L0*(t-.23*t*t*t),z*r)),w0=w*(.37+.76*Math.sin(Math.PI*t))*(1-t)**.53+.0007;
   const tint=iris[(i+key)%iris.length].clone().multiplyScalar(.81+.27*t);
   const p=[-1,0,1].map(a=>o.v(the.clone().add(v(-z*w0*a,a===0?w0*.28:0,x*w0*a)),tint));
   if(j)for(let q=1;q<3;q++){o.tri(last[q-1],p[q-1],p[q]);o.tri(last[q-1],p[q],last[q]);}
   last=p;
  }
 }
}
export function buildEastIronwashSettlingPools(scene,terraceTrees=[]){
 const native=scene.getObjectByName('Clipped existing East road terrain'),r=scene.getObjectByName('East verge · Braided Weir aqueduct');
 if(!native?.isMesh||!r?.isGroup)throw Error('Original East field and Braided Weir are required');
 const old=native.geometry,sceneRoot=new T.Group();sceneRoot.name='East ironwash · a still-water court and its settling meadow';
 const water=meshLayer(),mud=meshLayer(),wood=meshLayer(),rock=meshLayer(),foliage=meshLayer(),shelter=meshLayer();
 scene.updateMatrixWorld(true);
 const sample=makeEastTerrainProbe(native,[50,95,23,58],3.2);
 const seats=new Map(),read=(x,z)=>{
  const key=x.toFixed(4)+'/'+z.toFixed(4);if(seats.has(key))return seats.get(key);
  const h=sample(x,z);
  if(!Number.isFinite(h))throw Error('Missing actual East settlement floor '+[x,z]);
  seats.set(key,h);return h;
 };
 const outline=[];
 let waterArea=0,shorePlants=0,stoneRims=0,waterFaces=0;
 for(const P of sites){
  const nx=43,nz=32,grid=[],[x0,z0]=P.center;
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
   const x=x0+1.14*P.span[0]*(2*i/nx-1),z=z0+1.14*P.span[1]*(2*j/nz-1),die=widthAt(P,x,z),
    h=read(x,z),root=terraceTrees.reduce((n,[u,,w])=>Math.min(n,Math.hypot(x-u,z-w)),999),
    g=Math.max(h-(P.level-.018),(die-(1+.081*Math.sin(x*.49)+.064*Math.cos(z*.83)))*2.4,1.4-root);
   grid.push({p:v(x,h,z),g});
  }
  function shape(tri){
   const poly=[];
   for(let i=0;i<3;i++){
    const a=tri[i],b=tri[(i+1)%3];
    if(a.g<0)poly.push(a.p);
    if((a.g<0)!==(b.g<0))poly.push(a.p.clone().lerp(b.p,a.g/(a.g-b.g)));
   }
   if(poly.length<3)return;
   const ids=poly.map(p=>{
    const deep=S(P.level-p.y,0,.68),color=C('#48614f').lerp(C('#234943'),deep).lerp(C('#7b8763'),.10+.45*(1-deep));
    return water.v(v(p.x,P.level,p.z),color);
   });
   const a=poly[0];
   for(let k=1;k<ids.length-1;k++){
    water.tri(ids[0],ids[k],ids[k+1]);waterFaces++;
    const b=poly[k],c=poly[k+1];
    waterArea+=Math.abs((b.x-a.x)*(c.z-a.z)-(c.x-a.x)*(b.z-a.z))*.5;
   }
  }
  for(let j=1;j<=nz;j++)for(let i=1;i<=nx;i++){
   const a=grid[(j-1)*(nx+1)+i-1],b=grid[(j-1)*(nx+1)+i],c=grid[j*(nx+1)+i-1],d=grid[j*(nx+1)+i];
   shape([a,c,b]);shape([b,c,d]);
  }
  const visited=[];let count=0;
  for(let j=0;j<780&&count<85;j++){
   const k=j+P.seed*709,a=J(k,71)*Math.PI*2,s=.47+.57*J(k,16),
    x=x0+Math.cos(a)*P.span[0]*s,z=z0+Math.sin(a)*P.span[1]*s;
   const y=read(x,z);
   if(terraceTrees.some(([u,,w])=>Math.hypot(x-u,z-w)<.85)||y<P.level-.062||y>P.level+.38||visited.some(q=>Math.hypot(q[0]-x,q[1]-z)<.61))continue;
   const width=.12+.23*J(k,59),p=v(x,y,z);visited.push([x,z]);count++;
   if(J(k,34)>.43){
    petal(foliage,p,k,.37+.82*J(k,42));shorePlants++;
   }else{
    rock.shape(new T.IcosahedronGeometry(1,1).scale(width*1.92,width*.61,width).rotateY(a).translate(x,y+.031,z),stone[k%5]);
    stoneRims++;
   }
  }
  if(count<25)throw Error('Not enough credible rooted shore pockets for '+P.name+' '+count);
  outline.push({name:P.name,waterLevel:P.level,shoreSeats:count});
 }
 const path=new T.CatmullRomCurve3([[56.8,34.75],[60.9,33.1],[64.6,34.0],[67.8,34.9],[70.4,37.2],[73.7,37.28]].map(([x,z])=>v(x,0,z)),false,'centripetal');
 for(let i=0;i<=64;i++){
  const p=path.getPointAt(i/64);
  if(terraceTrees.some(([x,,z])=>Math.hypot(x-p.x,z-p.z)<2.65))
   throw Error('The Ironwash boardwalk would cross an existing orchard crown');
 }
 const curveLen=path.getLength(),count=Math.ceil(curveLen/.29),nativeObstacles=[];
 for(const node of [r,scene.getObjectByName('Linked service courts at both existing East furnaces')]){
  node?.traverseVisible(o=>{
   if(!o.isMesh||o.isInstancedMesh)return;
   const b=new T.Box3().setFromObject(o);
   if(b.min.y<2.6&&b.max.x>=55&&b.min.x<=75&&b.min.z<=40&&b.max.z>=34)nativeObstacles.push([o,b]);
  });
 }
 const ray=new T.Raycaster(v(0,3,0),v(0,-1,0),0,2.9);
 let clearances=0;
 for(let i=0;i<=56;i++){
  const t=i/56,p=path.getPointAt(t),d=path.getTangentAt(t);
  for(const s of [-.93,0,.93]){
   const x=p.x-d.z*s,z=p.z+d.x*s,y=read(x,z);
   const pick=nativeObstacles.filter(([,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z).map(([node])=>node);
   ray.ray.origin.set(x,3,z);clearances++;
   if(ray.intersectObjects(pick,false).some(h=>h.point.y>y+.072))
    throw Error('Boardwalk would touch original aqueduct or yard at '+[x,z]);
  }
 }

 let pierPairs=0,railRuns=0;
 const planked=t=>{
  const p=path.getPointAt(t),h=read(p.x,p.z);
  return Math.max(h+.18,sites[0].level+.24);
 };
 for(let i=0;i<count;i++){
  const t=i/count,u=(i+.954)/count,a=path.getPointAt(t),b=path.getPointAt(u),q=path.getTangentAt(t),side=v(-q.z,0,q.x),y=planked(t),w=.88;
  const coords=(d,s)=>v(d.x+side.x*s,y,d.z+side.z*s);
  const tint=oak[i%4].clone().multiplyScalar(.88+.29*J(i,22));
  const poly=[coords(a,-w),coords(a,w),coords(b,w),coords(b,-w)];
  wood.draw(...poly,tint);wood.draw(poly[3],poly[2],poly[2].clone().add(v(0,-.12,0)),poly[3].clone().add(v(0,-.12,0)),tint.clone().multiplyScalar(.75));
  if(i%7===0||i===count-1){
   for(const s of [-1,1]){
    const p=coords(a,s*.73),h=read(p.x,p.z)-.05;
    bar(wood,v(p.x,h,p.z),p.clone().add(v(0,.83,0)),.145,.157,oak[1]);
    if(s===1&&i+7<count){
     const q=path.getPointAt((i+7)/count),y1=planked((i+7)/count);
     bar(wood,p.clone().add(v(0,.79,0)),v(q.x+side.x*s*.73,y1+.79,q.z+side.z*s*.73),.091,.113,oak[2]);railRuns++;
    }
   }
   pierPairs++;
  }
 }
 for(const [k,P] of sites.entries()){
  const x=P.center[0]+(k?4.7:-5.8),z=P.center[1]+(k?1.8:-5.2),y=read(x,z);
  for(let j=0;j<21;j++){
   const d=j*.165-.8,a=v(x-.17,y-.035,z+d),b=v(x+.27,y+.29,z+d);
   bar(mud,a,b,.143,.123,dirt[(j+k)%4]);
  }
  // Covered drain tool rack with open sides, tucked near the existing east
  // forge court rather than obstructing the main road or original fixtures.
  const c=x-1.28,d=z+1.02;
  for(const dx of [-.91,.91])for(const dz of [-.97,.97]){
   const y0=read(c+dx,d+dz);
   bar(wood,v(c+dx,y0-.038,d+dz),v(c+dx,y+1.80,d+dz),.112,.115,oak[(k+3)%4]);
  }
  for(const s of [-1,1])for(let j=0;j<9;j++){
   const A=L(-1.14,1.14,j/9),B=L(-1.14,1.14,(j+1)/9),Z=s*1.21;
   shelter.draw(v(c+A,y+2.34,d),v(c+B,y+2.34,d),v(c+B,y+1.75,d+Z),v(c+A,y+1.75,d+Z),metal[(j+k)%4]);
   bar(shelter,v(c+A,y+2.36,d),v(c+A,y+1.76,d+Z),.032,.038,metal[(j+k+1)%4]);
  }
 }
 const make=(roughness,metalness=0)=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness,side:T.DoubleSide});
 sceneRoot.add(water.surface(waterMaterial(),'Water surface triangulated from native terrain contours'),rock.surface(make(.89),'Irregular stone shoreline noses'),mud.surface(make(.93),'Sloped sluice ends'),
  wood.surface(make(.90),'Timber observation path and trestles'),foliage.surface(make(.87),'Tall iris and reed clumps'),shelter.surface(make(.82,.21),'Two low copper shelter roofs'));
 if(waterArea<110||waterFaces<400||shorePlants<45||native.geometry!==old)throw Error('Settling ponds failed landscape coverage '+[waterArea,waterFaces,shorePlants]);
 scene.add(sceneRoot);
 return {root:sceneRoot,toggle:on=>{sceneRoot.visible=!!on;},receipt:{sceneryOnly:true,nativeTerrainAndRoadUnchanged:true,standingWaterArea:+waterArea.toFixed(2),ponds:outline,
  waterFaces,rockEdges:stoneRims,plantedShorelineSeats:shorePlants,originalOrchardRootsRetained:terraceTrees.length,boardwalkLength:+curveLen.toFixed(2),originalObstacleClearances:clearances,mountedPierPairs:pierPairs,railRuns,
  coveredDrainRacks:2,drawBatches:sceneRoot.children.length,collisionChanges:0,sourceFloorSamples:seats.size}};
}
