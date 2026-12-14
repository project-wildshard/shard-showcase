import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {roadSeat} from './frontier-market-road.mjs';
const N=48;
export function coatMarketRoad(m){
 const old=m.onBeforeCompile.bind(m),key=m.customProgramCacheKey.bind(m);
 const count={value:0},limit={value:new T.Vector4()},tone={value:new T.Color('#886d57')};
 const slots={value:Array.from({length:N},()=>new T.Vector4())};
 m.onBeforeCompile=s=>{
  old(s);
  Object.assign(s.uniforms,{frontierExchangeRoadCount:count,exchangeRoadBounds:limit,exchangeRoadTone:tone,exchangeRoadLines:slots});
  const hook='#include <normal_fragment_maps>';
  s.fragmentShader='uniform float frontierExchangeRoadCount; uniform vec4 exchangeRoadBounds; uniform vec3 exchangeRoadTone; uniform vec4 exchangeRoadLines['+N+'];\n'+s.fragmentShader.replace(hook,hook+`
   if(frontierExchangeRoadCount>0. && all(greaterThan(pFrontier.xz,exchangeRoadBounds.xy))&&all(lessThan(pFrontier.xz,exchangeRoadBounds.zw))){
    float roadD=9e3,atEnd=1.;
    for(int i=0;i<${N};i++){
     if(float(i)>=frontierExchangeRoadCount)break;
     vec2 a=exchangeRoadLines[i].xy,d=exchangeRoadLines[i].zw-a,p=pFrontier.xz-a;
     float t=clamp(dot(p,d)/dot(d,d),0.,1.);float q=length(p-t*d);
     if(q<roadD){roadD=q;atEnd=(float(i)+t)/frontierExchangeRoadCount;}
    }
    if(roadD<3.8){
     float n=lsN(pFrontier.xz*1.73)+.17*lsN(pFrontier.xz*4.4);
     float edge=1.-smoothstep(1.31,2.88,roadD+(n-.50)*.58);
     float worn=1.-smoothstep(.13,.48,abs(roadD-.89+(n-.5)*.27));
     float dust=lsN(pFrontier.xz*.25)+.25*lsN(pFrontier.xz*4.5);
     float tail=1.-smoothstep(.952,.998,atEnd);
     vec3 soil=exchangeRoadTone*(.82+dust*.35-worn*.23);
     diffuseColor.rgb=mix(diffuseColor.rgb,soil,edge*tail*.80);
     roughnessFactor=mix(roughnessFactor,.90,edge*.55*tail);
    }
   }
  `);
 };
 m.customProgramCacheKey=()=>key()+':exchange-road-cells-1';
 return q=>{
  count.value=q?Math.min(N,q.points.length-1):0;if(!q)return;
  const ps=q.points;
  limit.value.set(Math.min(...ps.map(x=>x.x))-4,Math.min(...ps.map(x=>x.z))-4,Math.max(...ps.map(x=>x.x))+4,Math.max(...ps.map(x=>x.z))+4);
  tone.value.set(['#908e80','#b18a67','#817d58','#97785e'][q.kind]);
  for(let i=0;i<count.value;i++)slots.value[i].set(ps[i].x,ps[i].z,ps[i+1].x,ps[i+1].z);
 };
}
export function buildRoadMarkers(road){
 const group=new T.Group();group.name='Roadside cairns of '+road.site;
 const g=new T.DodecahedronGeometry(.55,0),m=new T.MeshStandardMaterial({roughness:.91});
 const n=Math.floor(road.pathMetres/31),arr=new T.InstancedMesh(g,m,n*4);
 const obj=new T.Object3D(),rgb=new T.Color();
 for(let j=0;j<n;j++){
  const q=roadSeat(road,24+31*j),side=j%2?1:-1,dx=Math.cos(q.yaw)*side*2.57,dz=-Math.sin(q.yaw)*side*2.57;
  const x=q.x+dx,z=q.z+dz,y=groundAtWalk(x,z);
  for(let i=0;i<4;i++){
   const size=(1-i*.155)*(.90+.20*hash(j,i,91587));
   obj.position.set(x+.09*Math.sin(j+i),y+.19+i*.238*size,z+.1*Math.cos(j-i));
   obj.scale.set(size,.55*size,size*.79);obj.rotation.set(.19*Math.sin(i),j*.38+i*.49,.18*Math.cos(i+j));obj.updateMatrix();
   arr.setMatrixAt(j*4+i,obj.matrix);
   arr.setColorAt(j*4+i,rgb.set(i===2?'#a78c59':'#7a685a').multiplyScalar(.83+.24*hash(i,j,91581)));
  }
 }
 arr.computeBoundingSphere();arr.castShadow=true;arr.receiveShadow=true;group.add(arr);
 return {root:group,receipt:{pathMetres:road.pathMetres,peakGrade:road.grade,segments:road.points.length-1,waymarks:n},dispose(){g.dispose();m.dispose();arr.dispose();}};
}
