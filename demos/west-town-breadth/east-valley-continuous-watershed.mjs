import * as T from 'three';
import {groundY} from '../east-gate-verge/terrain.mjs';
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),S=T.MathUtils.smoothstep,lerp=T.MathUtils.lerp;
const H=(i,j)=>{const z=Math.sin(i*127.153+j*311.671+11.27)*43911.42;return z-Math.floor(z);};
const ease=u=>u*u*(3-2*u);
function n2(x,z){
 const a=Math.floor(x),b=Math.floor(z),u=ease(x-a),s=ease(z-b);
 return lerp(lerp(H(a,b),H(a+1,b),u),lerp(H(a,b+1),H(a+1,b+1),u),s);
}
const h=(x,z,cx,cz,sx,sz)=>Math.exp(-(((x-cx)/sx)**2+((z-cz)/sz)**2));
const canonical=(x,z)=>groundY(z,-x)-.014;
function shape(x,z){
 const side=z>=0?1:-1,az=Math.abs(z),d=Math.max(0,az-62),east=Math.max(0,x-110);
 // Leave the original forest terrace and east road untouched.
 const f=1.-(1.-S(d,0,23))*(1.-S(east,0,31));
 const r=1.-(1.-S(d,5,33))*(1.-S(east,5,38));
 const baseline=canonical(T.MathUtils.clamp(x,3,110),T.MathUtils.clamp(z,-62,62));
 if(!f)return baseline;
 const zt=az+6.5*(n2(x*.022,z*.018)-.49),fold=x+8*(n2(x*.028,z*.025)-.51);
 const shelves=(1.9*Math.sin(fold*.091+zt*.079)+1.22*Math.sin(fold*.161-zt*.099)+.49*Math.sin(fold*.433+zt*.35));
 const foot=((side>0?14.4:18.3)*h(x,zt,93,89,63,31)+20.2*h(x,zt,143,119,41,34))*S(d,0,47);
 const blue=26*h(x,zt,158,167,54,47)+36.8*h(x,zt,221,120,51,56)+30.5*h(x,zt,238,192,49,68);
 const distant=16*h(x,zt,282,52,67,76)+24*h(x,zt,251,50,43,84)+26.8*h(x,zt,310,107,63,71)+41*h(x,zt,277,248,75,79);
 const erosion=7.3*h(x,zt,125,107,33,10)+8.6*h(x,zt,168,145,28,13),washed=1.94+5.2*n2(x*.026+8,z*.024+14);
 const altitude=(foot+blue+distant-erosionGuard(erosion)+washed+shelves)*r;
 return lerp(baseline,altitude,f);
}
function erosionGuard(q){return q*.66;}
const colors=['#57694a','#697451','#768065','#535f52','#8a8869','#748782','#5d786c','#526e66'].map(C);
const foliage=['#374e40','#485e47','#4f684c','#637c58','#789166'].map(C);
function surfaceMaterial(){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.960,side:T.DoubleSide});
 m.customProgramCacheKey=()=>'east-watershed-surface-v2';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 ewcP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\newcP=position;');
  s.fragmentShader='varying vec3 ewcP;\n'+`
 float ewcH(vec2 p){vec3 q=fract(p.xyx*vec3(.11369,.1031,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
 float ewcN(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(ewcH(i),ewcH(i+vec2(1,0)),a.x),mix(ewcH(i+vec2(0,1)),ewcH(i+vec2(1.,1.)),a.x),a.y);}
 `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 land=ewcP.xz;
 float body=ewcN(land*.093),moss=ewcN(land*vec2(.28,.34));
 float grazing=ewcN(vec2(land.x*.78+land.y*.19,land.y*.67));
 float detail=max(length(dFdx(land)),length(dFdy(land)));
 float dust=ewcN(land*16.4)*(1.-smoothstep(.045,.16,detail));
 float seam=1.-smoothstep(63.,69.,abs(land.y));seam*=1.-smoothstep(109.,117.,land.x);
 float tone=.77+.28*body+.11*moss+.12*grazing+.13*dust;
 diffuseColor.rgb*=mix(tone,.94+.12*grazing,seam);
 `);
 };
 return m;
}
function crown(){
 // Folded needle cards wrap the uneven outer silhouette with enough
 // gaps to show sky. Restrict foliage to far and midground only.
 const xyz=[],color=[],ids=[];
 const p=[[-1,0],[-.42,-.46],[.34,-.51],[1,0],[.39,.42],[-.42,.49]];
 for(let i=0;i<73;i++){
  const y=1-2*(i+.49)/73,a=i*2.39996323+H(i,5)*.24,u=Math.sqrt(1-y*y),r=(.82+.16*Math.cos(a*4.2+y*3.2))*(.74+.25*H(i,31));
  const c=v(Math.cos(a)*u*r,y*r,Math.sin(a)*u*r),ph=a+.31+1.1*H(i,99),l=v(Math.cos(ph),-.18+.35*H(i,88),Math.sin(ph)).normalize(),side=v(-l.z,.23,l.x).normalize(),
   scale=.21+.19*H(i,42),tint=foliage[i%foliage.length].clone().multiplyScalar(.81+.28*H(i,17)+.133*y);
  const off=xyz.length/3;
  for(const [a,b] of p){xyz.push(...c.clone().addScaledVector(l,scale*a).addScaledVector(side,scale*b*.70).toArray());color.push(...tint.toArray());}
  xyz.push(...c.clone().add(v(0,scale*.22,0)).toArray());color.push(...tint.clone().multiplyScalar(1.08).toArray());
  for(let k=0;k<6;k++)ids.push(off+k,off+(k+1)%6,off+6);
 }
 const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setAttribute('color',new T.Float32BufferAttribute(color,3)).setIndex(ids);
 geom.computeVertexNormals();geom.computeBoundingSphere();return geom;
}
function fromRaw(x,z,y,sealColor){
 const p=n2(.046*x,.035*z),q=n2(.117*x,.089*z),s=n2(.083*x+19,.075*z-42),rise=S(y,9.,50);
 const c0=colors[0].clone().lerp(colors[1],.27+.58*p).lerp(colors[2],.32*q);
 const shade=colors[3].clone().lerp(colors[4],.38+.44*s);
 c0.lerp(shade,.26+.39*p*q).lerp(colors[5],.36*rise).lerp(colors[6],.37*S(x,130,310));
 if(sealColor)c0.lerp(sealColor,1.-S(Math.max(0,Math.abs(z)-62,x-110),1.4,13.5));
 return c0.multiplyScalar(.86+.23*s+.14*q);
}
export function buildEastValleyContinuousWatershed(scene){
 const ground=scene.getObjectByName('Clipped existing East road terrain'),ridge=scene.getObjectByName('Stratified rock and vegetated cap');
 if(!ground?.isMesh||!ridge?.isMesh||!ground.geometry.attributes.color)throw Error('Existing East landscape and Shardbreak are required');
 const original=ground.geometry,cliff=ridge.geometry;
 scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(v(0,30,0),v(0,-1,0),0,55),attr=ground.geometry.attributes.color;
 const root=new T.Group();root.name='East district watershed · continuous distant terrain beyond the existing map';
 const material=surfaceMaterial(),patches=[];
 let sampleCount=0,edgeMax=0,triangles=0;
 const colorSample=(x,z)=>{
  // Sample the donor just inside the clipped edge; the slightly tucked
  // first row meets the original triangle without changing either mesh.
  const u=T.MathUtils.clamp(x,3.0008,109.9992),w=T.MathUtils.clamp(z,-61.9992,61.9992);
  ray.ray.origin.set(u,30,w);const hit=ray.intersectObject(ground,false)[0];
  if(!hit?.face||!hit?.barycoord)return {y:canonical(u,w),tint:colors[2]};
  const {a,b,c}=hit.face,m=hit.barycoord,col=new T.Color(0);
  for(const [j,w] of [[a,m.x],[b,m.y],[c,m.z]])col.add(C(0).setRGB(attr.getX(j),attr.getY(j),attr.getZ(j)).multiplyScalar(w));
  sampleCount++;
  return {y:hit.point.y,tint:col};
 };
 function pack(label,domainX,domainZ,dx,dz){
  const xyz=[],rgb=[],ix=[];
  for(let q=0;q<=dz;q++)for(let p=0;p<=dx;p++){
   const x=lerp(...domainX,p/dx),z=lerp(...domainZ,q/dz),near=Math.max(0,x-110,Math.abs(z)-62),
    donor=near<=12?colorSample(x,z):null;
   let y=shape(x,z);
   if(donor){
    y=lerp(donor.y-.023,y,S(near,.03,9.8));
    if(near<.1&&x<=110&&Math.abs(z)<=62.1)edgeMax=Math.max(edgeMax,Math.abs(y-donor.y));
   }
   const shade=fromRaw(x,z,y,donor?.tint);xyz.push(x,y,z);rgb.push(...shade.toArray());
   if(q&&p){
    const a=q*(dx+1)+p,b=a-1,c=a-dx-1,d=c-1;
    ix.push(d,b,c,c,b,a);
   }
  }
  const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(ix);
  geom.computeVertexNormals();geom.computeBoundingBox();geom.computeBoundingSphere();
  const m=new T.Mesh(geom,material);m.name=label;m.receiveShadow=true;root.add(m);
  triangles+=ix.length/3;patches.push({name:label,triangleCount:ix.length/3,min:geom.boundingBox.min.toArray(),max:geom.boundingBox.max.toArray()});
 }
 pack('South valley foothills and long blue ridges',[2.99,358],[61.984,310],126,100);
 pack('North valley foothills and long blue ridges',[2.99,358],[-310,-61.984],126,100);
 pack('Far moor behind the original Shardbreak ridge',[109.984,358],[-62,62],100,70);
 const treeGeo=crown(),leaf=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide}),stemGeo=new T.CylinderGeometry(.48,1,1,6),
  stem=new T.MeshStandardMaterial({color:'#544b43',roughness:.96});
 const zones=[
  [13,109,69,114,1,112],
  [23,130,69,118,-1,117],
  [106,179,86,146,1,92],
  [104,172,83,146,-1,93],
  [158,253,32,162,1,108],
  [162,249,26,168,-1,107]
 ];
 let roots=0,foliagePatches=0;
 const inst=new T.Object3D();
 for(const [j,[x0,x1,z0,z1,sign,count]] of zones.entries()){
  const set=[],crowns=[],stems=[];
  for(let i=0;i<count*10&&set.length<count;i++){
   const k=j*1337+i,x=lerp(x0,x1,H(k,3)),z=sign*lerp(z0,z1,H(k,13));
   if(x<113&&Math.abs(z)<67||x>=115&&Math.abs(z)<67&&(x<179||x<206&&Math.abs(z)<39))continue;
   const y=shape(x,z);
   if(y<2||y>55||Math.abs(shape(x+1,z)-y)+Math.abs(shape(x,z+1)-y)>1.91||set.some(p=>Math.hypot(x-p[0],z-p[1])<2.74))continue;
   const tight=S(n2(x*.046,z*.032),.23,.60);
   if(H(k,14)>.37+.56*tight)continue;
   set.push([x,z]);const tall=2.32+4.88*H(k,16)**1.41,wide=.81+.32*tall,tilt=.53*(H(k,19)-.48);
   stems.push([x+tilt*.21,y+tall*.34,z,tall,k]);
   for(let s=0;s<5;s++){
    const a=s*2.399963+H(k,29)*Math.PI*2,r=s===0?0:.34+.41*H(k,s+89),
     wx=x+tilt+Math.cos(a)*r*wide,wz=z+Math.sin(a)*r*wide,wy=y+tall*(s===0?.99:.61+.29*H(k,s+37));
    const w=wide*(s===0?.63:.51+.21*H(k,s+71));crowns.push([wx,wy,wz,w*(.92+.21*H(k,s)),w*(.72+.28*H(k,s+52)),w,a]);
   }
  }
  if(set.length<count*.75)throw Error('East watershed fringe stands need more real seats '+[j,set.length,count]);
  roots+=set.length;foliagePatches++;
  const trunk=new T.InstancedMesh(stemGeo,stem,stems.length);trunk.name='Long valley woodland supports '+j;
  for(const [i,[x,y,z,h,k]] of stems.entries()){
   inst.position.set(x,y,z);inst.rotation.set(.04*(H(k,91)-.5),0,.09*(H(k,63)-.5));inst.scale.set(.06+h*.021,h*.71,.06+h*.022);inst.updateMatrix();trunk.setMatrixAt(i,inst.matrix);
  }
  trunk.computeBoundingSphere();root.add(trunk);
  const foliage=new T.InstancedMesh(treeGeo,leaf,crowns.length);foliage.name='Mist-pruned fringe crowns '+j;
  for(const [i,[x,y,z,w,h,d,a]] of crowns.entries()){
   inst.position.set(x,y,z);inst.rotation.set(.029*Math.sin(a),a,.08*Math.cos(a));inst.scale.set(w,h,d);inst.updateMatrix();foliage.setMatrixAt(i,inst.matrix);
  }
  foliage.computeBoundingSphere();foliage.receiveShadow=true;root.add(foliage);
 }
 if(original!==ground.geometry||cliff!==ridge.geometry||edgeMax>.031||sampleCount<250)throw Error('Original East boundary verification failed '+[edgeMax,sampleCount]);
 scene.add(root);
 return {root,toggle:on=>{root.visible=!!on;},receipt:{sceneryOnly:true,nativeGroundAndCliffUnchanged:true,nativeRouteUnchanged:true,
  patchTriangles:triangles,originalEdgeSampleCount:sampleCount,maxOriginalEdgeDeviation:+edgeMax.toFixed(4),
  forestTrees:roots,foliagePatches,renderBatches:root.children.length,scope:patches.map(a=>({name:a.name,min:a.min.map(q=>+q.toFixed(1)),max:a.max.map(q=>+q.toFixed(1))})),addedColliders:0}};
}
