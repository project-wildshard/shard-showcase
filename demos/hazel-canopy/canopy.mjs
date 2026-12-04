import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),D=V(0,-1,0),TINT=new T.Color();
const x0=-14.75,x1=-6.64,z0=9.38,z1=14.53;
const roofY=z=>{
 const u=(z-z0)/(z1-z0);
 return 3.41+1.02*Math.sin(Math.PI*u*.83)+.19*u-.69*u*u;
};
const hash=i=>{const n=Math.sin(i*177.31+7.)*8179.017;return n-Math.floor(n);};
const box=new T.BoxGeometry(1,1,1,3,5,2).toNonIndexed();
const thinBox=new T.BoxGeometry(1,1,1,1,2,1).toNonIndexed();
function buildCanopy(grade){
 const buckets=[[],[],[],[]];
 function store(g,color,b){
  if(g.index)g=g.toNonIndexed();
  g.deleteAttribute('uv');const p=g.attributes.position, c=[];
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
   const grain=.88+.096*Math.sin(x*31.6+z*21.3+y*11.7)+.067*Math.sin(x*62.6-z*16.6+y*48.3);
   const shade=b===0?grain:b===1?.97+.12*Math.sin(z*2.8+x*1.55)+.06*Math.sin(z*16.6+x*3.7):.89+.14*hash(i+z*11+x*3);
   TINT.setHex(color).multiplyScalar(shade);c.push(TINT.r,TINT.g,TINT.b);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));buckets[b].push(g);
 }
 function block(x,y,z,w,h,d,color,b=0){
  store(box.clone().scale(w,h,d).translate(x,y,z),color,b);
 }
 function stick(A,B,w,d,color,b=0,taper=1){
  const start=V(...A),end=V(...B),axis=end.clone().sub(start);
  const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),axis.clone().normalize());
  const g=(axis.length()<.37?thinBox:box).clone(),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
   const k=T.MathUtils.lerp(1,taper,p.getY(i)+.5);
   p.setXYZ(i,p.getX(i)*k,p.getY(i),p.getZ(i)*k);
  }
  g.scale(w,axis.length(),d);g.applyQuaternion(q);g.translate(...start.clone().lerp(end,.5).toArray());g.computeVertexNormals();
  store(g,color,b);
 }
 function tube(points,th,color,b,seg=24){
  const c=new T.CatmullRomCurve3(points.map(p=>V(...p)));
  store(new T.TubeGeometry(c,seg,th,6,false),color,b);
 }
 const posts=[];
 for(const x of [-14.11,-7.28])for(const z of [10.13,12.9]){
  const y=grade(x,z);
  if(!Number.isFinite(y))throw Error('Canopy post not on terrace');
  const top=roofY(z)-.20;
  posts.push([x,y,z,top]);
  block(x,y+.076,z,.48,.17,.48,0x897a65,3);
  block(x,y+.20,z,.28,.13,.28,0x353b36,2);
  stick([x,y+.24,z],[x,top,z],.215,.215,0x765234,0,.89);
  block(x,top-.127,z,.25,.096,.25,0x3a3730,2);
  const inward=x<-10?-1:1;
  stick([x,top-.79,z],[x-inward*.79,top-.055,z],.113,.118,0x806447,0,.84);
  const inZ=z<11?.63:-.64;
  stick([x,top-.65,z],[x,roofY(z+inZ)-.23,z+inZ],.091,.11,0x6f5036,0,.8);
 }
 for(const z of [10.13,12.9]){
  block((x0+x1)/2,roofY(z)-.20,z,x1-x0-.21,.233,.261,0x835e3e);
  block((x0+x1)/2,roofY(z)-.307,z,x1-x0-.33,.04,.214,0x57412f);
 }
 for(let i=0;i<11;i++){
  const x=T.MathUtils.lerp(x0+.12,x1-.12,i/10);
  for(let j=0;j<19;j++){
   const za=T.MathUtils.lerp(z0,z1,j/19),zb=T.MathUtils.lerp(z0,z1,(j+1)/19);
   const m=i%5===0?.15:.102;
   stick([x,roofY(za)-.103,za-.01],[x,roofY(zb)-.103,zb+.01],m,m,i%5===0?0x8a6342:0x6b5039);
  }
 }
 for(let i=0;i<26;i++){
  const a=T.MathUtils.lerp(x0,x1,i/26),b=T.MathUtils.lerp(x0,x1,(i+1)/26);
  const p=[],ix=[];
  for(let j=0;j<=36;j++){
   const z=T.MathUtils.lerp(z0,z1,j/36), k=2*j;
   p.push(a-.006,roofY(z)+.004*Math.sin(z*7+i),z,b+.006,roofY(z)+.004*Math.sin(z*8+i*.78),z);
   if(j)ix.push(k-2,k,k-1,k-1,k,k+1);
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setIndex(ix);g.computeVertexNormals();
  store(g,[0x53655a,0x677365,0x5b7565,0x465a51,0x5d6e5e][Math.floor(hash(i+31)*5)],1);
  const ps=Array.from({length:17},(_,j)=>{const z=T.MathUtils.lerp(z0,z1,j/16);return [a,roofY(z)+.026,z];});
  tube(ps,.021,i%7===0?0x534d39:0x384941,2);
 }
 for(const z of [z0,z1]){
  block((x0+x1)/2,roofY(z)-.081,z,x1-x0+.09,.13,.095,0x795435);
  block((x0+x1)/2,roofY(z)-.004,z-.028,x1-x0+.12,.041,.072,0x42574e,2);
 }
 const group=new T.Group();group.name='Hazel Steps spectator canopy';
 for(const [i,list] of buckets.entries()){
  if(!list.length)continue;
  const m=new T.Mesh(mergeGeometries(list),new T.MeshStandardMaterial({vertexColors:true,metalness:i===1?.34:i===2?.49:0,
  roughness:i===1?.61:i===2?.69:.90,side:i===1?T.DoubleSide:T.FrontSide}));
  m.castShadow=true;m.receiveShadow=true;m.name=['Laminated timber and fascia','Patinated standing seam panels','Folded seams and dark iron joinery','Stone shoes'][i];
  group.add(m);
 }
 return {group,posts};
}

export function installCanopy({scene,camera,r,sky,spectator,track,bodies,t,seats}){
 const ray=new T.Raycaster();
 function hit(p,d,range,objs){ray.set(p,d);ray.far=range;return ray.intersectObjects(objs,true)[0];}
 const surface=(x,z,o)=>hit(V(x,3.23,z),D,3.4,o)?.point.y;
 const {group,posts}=buildCanopy((x,z)=>surface(x,z,[t]));
 const opts=new URLSearchParams(location.search);scene.add(group);scene.updateMatrixWorld(true);
 const box=new T.Box3().setFromObject(group,true);
 if(box.min.z<9.1)throw Error('Roof crosses the protected promenade');
 for(const [x,y,z] of posts){
  for(const a of [-.15,.15])for(const b of [-.15,.15]){
   if(Math.abs((surface(x+a,z+b,[t])??-20)-y)>.02)throw Error('Stone shoe cantilever at '+[x,z]);
  }
 }
 const pinAnchors=bodies.filter(b=>b.type==='pin').map(({world:[x,y,z]})=>V(x+42,y+.32,z-196));
 let rays=0,shaded=0,uncovered=0;
 for(const o of seats){
  for(const off of [-.55,0,.55])for(const target of pinAnchors){
   const p=o.position.clone().add(V(off,1.06,-.20)),d=target.clone().sub(p);
   if(hit(p,d.clone().normalize(),d.length(),[group]))throw Error('A spectator’s view of the pins is blocked');
   rays++;
  }
  for(const dx of [-.55,0,.55])for(const dz of [-.15,.15]){
   const p=o.position.clone().add(V(dx,.43,dz));
   if(hit(p,V(0,1,0),5,[group]))shaded++;else uncovered++;
  }
 }
 if(uncovered)throw Error('A seat is outside the canopy plan');
 const roofPanels=group.getObjectByName('Patinated standing seam panels');
 const dir=V(21,29,24).normalize();let shadeProof=0;
 for(let i=0;i<=14;i++)for(let j=0;j<=9;j++){
  const x=-13.2+i*.45,z=10.32+j*.28, y=surface(x,z,[t]);
  if(y!==undefined&&hit(V(x,y+.06,z),dir,7,[roofPanels]))shadeProof++;
 }
 if(shadeProof<45)throw Error('Insufficient canopy shadow with the original sun: '+shadeProof);
 const route=u=>V(-19.3+16.7*u,1.695,6.52+.19*Math.sin(u*Math.PI));
 let probes=0;
 for(let i=0;i<=120;i++)for(const dx of [-.28,0,.28])for(const dz of [-.36,0,.36]){
  const p=route(i/120),a=V(p.x+dx,2.2,p.z+dz);
  const y=hit(a,D,2.3,[spectator])?.point.y, q=hit(a,D,2.3,[spectator,group])?.point.y;
  if(y===undefined||Math.abs(y-q)>1e-8||hit(V(a.x,1.68,a.z),V(0,0,1),1,[group]))throw Error('Covered structure changes old path clearance');
  probes++;
 }
 const phone=innerWidth<600;
 const roofTriangles=group.children.reduce((n,o)=>n+o.geometry.attributes.position.count/3,0);
 window.galleryProof=()=>({...window.study,cut:opts.get('mode')??'original',roofPostSeats:posts.map(a=>a.slice(0,3)),
    roofBounds:[box.min.toArray(),box.max.toArray()],observedPins:pinAnchors.length,unobstructedSeatedSightlines:rays,
    coveredBenchSamples:shaded,sunRayHits:shadeProof,routeProbes:probes,routeM:16.7,roofTriangles});
 group.visible=opts.get('mode')==='yard';
 function render(p,target,fov){
  camera.position.copy(p);camera.lookAt(target);camera.fov=fov;camera.updateProjectionMatrix();
  sky.position.set(p.x,0,p.z);r.render(scene,camera);
 }
 window.setRouteTime=u=>{
  const p=route(u), f=T.MathUtils.smoothstep(u,.68,1.);
  const target=V(-11.15,2.12,11.4).lerp(V(-9.95,2.12,10.2),f);
  render(p,target,phone?63:51);
 };
 window.setBankDetail=(u=0)=>{
  render(V(-10.58+.23*u,2.65,12.18),V(-8.30,.65,-.1),phone?70:64);
 };
 window.rendererStats=()=>({draws:r.info.render.calls,triangles:r.info.render.triangles});
 window.measureAtLowRasterScale=()=>{r.setPixelRatio(.4);r.setSize(innerWidth,innerHeight,false);};
 window.setRouteTime(.41);
}
