import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Three higher drying vaults carry the old dyer's cloth over the approach.
// Their six wall bearings per side are measured against the finished street.
const runs=[
 {at:[-70.9,-67.04,-66.45],height:[6.55,6.86],crest:.73,shade:'#38695d',light:'#82a28a',flax:'#c8aa69',id:'verdigris'},
 {at:[-65.9,-62.78,-62.17],height:[6.63,6.21],crest:.93,shade:'#874a37',light:'#bb7952',flax:'#d2b886',id:'madder'},
 {at:[-61.89,-58.81,-58.11],height:[6.73,6.30],crest:.79,shade:'#466366',light:'#6f938f',flax:'#d0bb92',id:'lichen'}
];
const V=(x,y,z)=>new T.Vector3(x,y,z),Y=V(0,1,0);
const L=T.MathUtils.lerp;
const tone=s=>new T.Color(s);
function drawCloth(root){
 let P=[],C=[],I=[];
 const n=40,m=42;
 const color=(p,u,v,k)=>{
  const x=(p.x+.015*Math.sin(v*32))*.66,z=v*.94+.03*Math.sin(u*5.);
  const seal=Math.abs(v-.5)*2.+Math.abs(u-.5)*3.4;
  const rib=.42+.18*Math.cos(x*8+z*4)+.055*Math.cos(v*37+u*19);
  const edge=Math.min(u,1-u,v,1-v);
  const golden=edge<.025||Math.abs(edge-.054)<.008;
  const mark=seal<.235&&seal>.186;
  return k.dark.clone().lerp(k.light,rib).lerp(k.gold,golden?.82:mark?.52:.0)
   .multiplyScalar(.93+.078*Math.sin(p.x*4.1+p.z*.33));
 };
 function add(at,k){
  const start=P.length/3;
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
   const u=i/n,v=j/m,p=at(u,v);P.push(...p.toArray());C.push(...color(p,u,v,k).toArray());
   if(i<n&&j<m){const b=start+i*(m+1)+j;I.push(b,b+1,b+m+1,b+1,b+m+2,b+m+1);}
  }
 }
 function draw(){
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3))
   .setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
  geo.computeVertexNormals();geo.computeBoundingSphere();
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96});
  mat.customProgramCacheKey=()=> 'civic-dyers-vault-sailcloth-v1';
  mat.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 cvClothP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncvClothP=position;');
   s.fragmentShader='varying vec3 cvClothP;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 uv=cvClothP.xz;float px=max(length(dFdx(uv)),length(dFdy(uv)));
   float weave=sin(uv.x*155.+sin(uv.y*5.)*.1)*sin(uv.y*139.);
   diffuseColor.rgb*=.97+.19*weave*(1.-smoothstep(.004,.021,px))+.045*cos(uv.y*32.7);
   `);
  };
  const o=new T.Mesh(geo,mat);o.castShadow=true;o.receiveShadow=true;root.add(o);
  return I.length/3;
 }
 return {add,draw};
}
function drawBatch(root,name,c){
 const parts=[];
 function bar(a,b,w,z=w){
  const q=new T.Quaternion().setFromUnitVectors(Y,b.clone().sub(a).normalize());
  const g=new T.BoxGeometry(1,1,1).applyMatrix4(new T.Matrix4().compose(a.clone().lerp(b,.5),q,V(w,a.distanceTo(b),z)));
  parts.push(g);
 }
 function cable(points,r){
  parts.push(new T.TubeGeometry(new T.CatmullRomCurve3(points),Math.max(12,points.length*2),r,6,false));
 }
 function draw(){
  const g=mergeGeometries(parts);for(const x of parts)x.dispose();
  const o=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.85,metalness:.08}));o.name=name;
  o.castShadow=true;o.receiveShadow=true;root.add(o);
 }
 return {bar,cable,draw};
}
export function hangCivicDyersVaults(scene,base,floorY,nativeRoute,lots){
 const walls=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||!/^Rebuilt block (plaster|limestone|oak)$/.test(o.name))return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.min.x>-56.7||b.max.x<-72.2||b.max.y<5.8||b.min.y>9.5)return;
  if(b.min.z<=-5.65&&b.max.z>=-6.60||b.min.z<=6.60&&b.max.z>=5.65)walls.push(o);
 });
 base.traverseVisible(o=>{
  if(!o.isMesh)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.min.x<-72.2||b.max.x>-56.7||b.max.y<6||b.min.y>9.5||b.max.z-b.min.z>22)return;
  if(b.min.z<=-5.9&&b.max.z>=-6.5||b.min.z<=6.5&&b.max.z>=5.9)walls.push(o);
 });
 if(!walls.length||!nativeRoute?.states.length)throw Error('Dyer vaults require the original path and masonry');
 const root=new T.Group(); root.name='Dyers’ three high striped vaults on the civic approach';
 const cloth=drawCloth(root),wood=drawBatch(root,'Curved timber yardarms and wall plates','#68513a'),rope=drawBatch(root,'Taut eave ropes and woven hems','#aa936a');
 const r=new T.Raycaster(V(0,0,0),V(0,0,1),.10,2.62),seats=[];
 let clearance=Infinity,gauge=Infinity,walkChecks=0;
 const place=(x0,side,y0)=>{
  const target=side===1?lots[1].z0:lots[0].z1;
  const dir=V(0,0,side);let hit;
  for(const dx of [0,.17,-.17,.36,-.36,.59,-.59,.83,-.83])for(const dy of [0,.14,-.14,.29,-.29,.46,-.46,.65,-.65,.88,-.88]){
   if(hit)break;
   r.set(V(x0+dx,y0+dy,target-side*1.53),dir);
   hit=r.intersectObjects(walls,false).find(a=>Math.abs(a.point.z-target)<.53&&a.point.y>5.83);
  }
  if(!hit)throw Error('No masonry bearing '+[x0,side,y0].join(','));
  const anchor=hit.point;const endpoint=anchor.clone().addScaledVector(dir,-.51);
  endpoint.y+=.16;
  wood.bar(anchor.clone().add(V(0,-.27,side*.032)),anchor.clone().add(V(0,.24,side*.032)),.18,.14);
  wood.bar(anchor,endpoint,.11,.10);
  wood.bar(anchor.clone().add(V(0,-.31,side*.06)),endpoint.clone().lerp(anchor,.30),.065,.062);
  return {anchor,endpoint};
 };
 for(const [j,d] of runs.entries()){
  const poles=d.at.map(x=>[-1,1].map((s,i)=>place(x,s,d.height[i])));
  const patch=(u,v)=>{
   const bay=Math.min(1,(u*2)|0),w=u*2-bay;
   const p=poles[bay][0].endpoint.clone().lerp(poles[bay+1][0].endpoint,w);
   const q=poles[bay][1].endpoint.clone().lerp(poles[bay+1][1].endpoint,w);
   const span=v*.94+.03,band=Math.sin(v*Math.PI);
   const out=p.lerp(q,span);
   out.y+=d.crest*band**1.22-.21*Math.sin(u*Math.PI)+.068*Math.sin(v*28.+u*12.+j)*Math.sin(u*Math.PI)*band;
   out.x+=.12*Math.sin(v*Math.PI*2.)*(.29+.71*Math.cos(u*Math.PI)**2);
   return out;
  };
  const k={dark:tone(d.shade),light:tone(d.light),gold:tone(d.flax)};
  // The central sky slot leaves the armillary and the far gate visible.
  for(const [a,b] of [[0,.354],[.649,1]])cloth.add((u,v)=>patch(u,L(a,b,v)),k);
  for(const i of [0,1,2]){
   const u=i/2;
   const bend=Array.from({length:21},(_,k)=>patch(u,k/20).add(V(0,-.061,0)));
   const a=poles[i][0].endpoint,b=poles[i][1].endpoint;
   rope.cable([a,...bend,b],.035);
  }
  for(const v of [0,.354,.649,1])rope.cable(Array.from({length:21},(_,i)=>patch(i/20,v)),.021);
  for(const v of [.33,.67])rope.cable([patch(0,v),patch(.48,v).add(V(0,-.032,0)),patch(1,v)],.014);
  const bounds=new T.Box3();
  for(let ui=0;ui<=20;ui++)for(let vi=0;vi<=20;vi++)bounds.expandByPoint(patch(ui/20,vi/20));
  for(const s of nativeRoute.states){
   if(s.x<bounds.min.x||s.x>bounds.max.x||s.z<bounds.min.z||s.z>bounds.max.z)continue;
   const y=floorY(s.x,s.z);if(y===null)throw Error('Dyer vault overlaps an unmeasured approach');
   clearance=Math.min(clearance,bounds.min.y-y);walkChecks++;
  }
  gauge=Math.min(gauge,bounds.min.y);
  seats.push({id:d.id,sourceBearings:poles.flat().map(o=>o.anchor.toArray().map(x=>+x.toFixed(3))),bounds:[bounds.min.toArray(),bounds.max.toArray()]});
 }
 if(walkChecks<56||clearance<5.70||gauge<5.70)throw Error('Proven native footway clearance was not maintained');
 const fabricTriangles=cloth.draw();wood.draw();rope.draw();scene.add(root);
 return {toggle:on=>{root.visible=!!on;},receipt:{seats,minimumWalkClearance:+clearance.toFixed(3),measuredWalkPositions:walkChecks,
  fabricTriangles,materials:3,drawBatches:3,addedColliders:0,mainStreetSegment:[-70.9,-58.11]}};
}
