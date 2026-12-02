import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {house,cabinet,origin,rand} from './kit.mjs';
const p=new URLSearchParams(location.search), showing=!p.has('before'), R=rand(88419),V=(x,y,z)=>new T.Vector3(x,y,z);
const local=(x,y,z)=>V(x-origin.x,y,z-origin.z);
const scene=new T.Scene();scene.fog=new T.FogExp2(0xc6cdb2,.019);scene.background=new T.Color(0xb6c8c6);
const renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(1);renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.17;
document.body.append(renderer.domElement);
scene.add(new T.HemisphereLight(0xf3f4dd,0x817b4d,2.42));
const sun=new T.DirectionalLight(0xffcf8e,3.2);sun.position.set(12,12,-8);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-26,right:26,bottom:-24,top:24,near:.72,far:58});sun.shadow.normalBias=.032;scene.add(sun);
const texture=document.createElement('canvas');texture.width=texture.height=256;
const ctx=texture.getContext('2d'),im=ctx.createImageData(256,256);
for(let i=0;i<im.data.length;i+=4){const c=166+Math.floor(R()*90);im.data.set([c,c,c,255],i);}
ctx.putImageData(im,0,0);
const noise=new T.CanvasTexture(texture);noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.repeat.set(38,45);noise.colorSpace=T.SRGBColorSpace;noise.anisotropy=8;
const mat=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.91,...extra});
const gardenMat=mat(0xb0a467,{vertexColors:true,map:noise}), pathmat=mat(0xc4b39b,{map:noise}), edgeMat=mat(0xb4a48b), bark=mat(0x574b2c), stalk=mat(0x486943,{side:T.DoubleSide}),bud=mat(0xd9a350,{side:T.DoubleSide});
function mesh(geo,m,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){
 const o=new T.Mesh(geo,m);o.scale.set(sx,sy,sz);o.rotation.set(rx,ry,rz);o.position.copy(local(x,y,z));o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;
}
const rect=new T.BoxGeometry(1,1,1);
const original=[];
const ground=new T.PlaneGeometry(78,102,78,102);ground.rotateX(-Math.PI/2);
const tint=[],col1=new T.Color(0x56774c),col2=new T.Color(0x8e9a50),coords=ground.attributes.position;
for(let k=0;k<coords.count;k++){
 const x=coords.getX(k),z=coords.getZ(k),f=.52+.24*Math.sin(x*.22+z*.56)*Math.cos(z*.35)+.11*R();
 const c=col1.clone().lerp(col2,f).multiplyScalar(.88+R()*.21);tint.push(c.r,c.g,c.b);
}
ground.setAttribute('color',new T.Float32BufferAttribute(tint,3));
original.push(mesh(ground,gardenMat,-53,.012,119));
original.push(mesh(rect,pathmat,-36,.031,64,7,.020,8),mesh(rect,pathmat,-36,.020,73,10,.015,10),
 mesh(rect,pathmat,-53,.020,80,66,.015,4),mesh(rect,pathmat,-23,.020,113,3.6,.022,66));
function path(a,b,wide,m=pathmat, y=.028){
 const x=(a[0]+b[0])*.5,z=(a[1]+b[1])*.5,d=Math.hypot(b[0]-a[0],b[1]-a[1]);
 return mesh(rect,m,x,y,z,wide,.016,d,0,Math.atan2(b[0]-a[0],b[1]-a[1]));
}
for(const [a,b] of [[[-36,80],[-42,96]],[[-42,107],[-55,115]],[[-22,119],[-33,127]]])original.push(path(a,b,2.12));
for(const x of [-26,-20])for(let z=85;z<=144;z+=3)original.push(mesh(rect,edgeMat,x,.094,z,.38,.16,2.72));
for(let x=-83;x<=-23;x+=3)for(const z of [77.82,82.18])original.push(mesh(rect,edgeMat,x,.095,z,2.72,.17,.44));
const bedmat=mat(0x627a43);
for(const [x,z,a,b] of [[-65,113,10.2,7.8],[-40,129,8.7,6.8],[-43,102,6.9,5.8]])mesh(new T.CircleGeometry(1,48),bedmat,x,.022,z,a,b,1,-Math.PI/2);
const leaves=Array.from({length:4},(_,i)=>mat([0x3e613b,0x5d783b,0x607a3d,0x455e40][i],{flatShading:false}));
const blob=new T.IcosahedronGeometry(1,2);
for(const [x,z,h,rad] of [[-67,112,5.1,1.93],[-62,115,4.7,1.64],[-40,129.5,5.7,2.11],[-36,131,4.6,1.65],[-42.8,102,4.9,1.86],[-29,85,3.4,1.3],[-18,83,3.9,1.5]]){
 mesh(new T.CylinderGeometry(.71,1,1,11),bark,x,h*.37,z,.17,h*.74,.17,0,0,-.045);
 for(let i=0;i<11;i++){
  const theta=i*2.4,c=rad*(.23+.52*R());
  mesh(blob,leaves[i%4],x+Math.sin(theta)*c,h*(.69+R()*.27),z+Math.cos(theta)*c,rad*(.47+R()*.21),rad*(.39+R()*.18),rad*(.43+R()*.22),R(),R(),R());
 }
}
const slate=mat(0x5a704d,{vertexColors:true});
for(let layer=0;layer<2;layer++){
 const g=new T.PlaneGeometry(142,28,65,18);g.rotateX(-Math.PI/2);
 const q=g.attributes.position,col=[];
 for(let i=0;i<q.count;i++){const x=q.getX(i),z=q.getZ(i),t=Math.sin((z+14)/28*Math.PI);
  q.setXYZ(i,x,.2+t*(2.5+layer*2.6+2.1*Math.sin(x*.127+layer)+1.8*Math.cos(x*.267-layer)+.23*R()),z);
  const c=new T.Color(layer?0x9db1a4:0x8e9b70).multiplyScalar(.92+R()*.15);col.push(c.r,c.g,c.b);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();mesh(g,slate,-48,-.15,143+layer*28);
}
const models={house:house(),cabinet:cabinet()};
models.house.position.set(0,origin.y,0);
models.cabinet.position.set(-1.63,.198,.48);models.cabinet.rotation.y=Math.PI/2;
const dressing=[];
dressing.push(path([-27.25,105.8],[-25.02,105.8],1.75,edgeMat,.029));
// Bridge the existing curb locally without deleting or moving its blocks.
dressing.push(mesh(rect,edgeMat,-26,.117,105.8,.56,.234,1.51));
for(let i=0;i<7;i++){
 const x=-27.01+i*.301;
 dressing.push(mesh(rect,pathmat,x,.028,105.8,.285,.026,1.62));
}
function stagePlant(x,z,h){
 const s=new T.Group(), stem=new T.Mesh(new T.CylinderGeometry(.011,.024,h,5),stalk);stem.position.y=h/2;s.add(stem);
 for(let j=0;j<5;j++){
  const o=new T.Mesh(new T.PlaneGeometry(.07,h*.53),stalk);o.position.set(Math.cos(j)*.07,h*.35,Math.sin(j)*.07);o.rotateY(j*1.7);o.rotateZ(j%2?.55:-.53);s.add(o);
 }
 if(R()<.49){const o=new T.Mesh(new T.DodecahedronGeometry(.062,0),bud);o.position.y=h;s.add(o);}
 s.position.copy(local(x,.013,z));scene.add(s);return s;
}
for(let i=0;i<66;i++){
 const theta=i*2.339+.2*R(),x=origin.x+Math.cos(theta)*(3.8+.77*R()),z=origin.z+Math.sin(theta)*(3.26+.53*R());
 if(x>-28.7&&Math.abs(z-origin.z)<1.22)continue;
 dressing.push(stagePlant(x,z,.15+R()*.37));
}
// Slender meadow clumps soften the reconstructed backdrop without touching the walking samples.
const tuftGeo=new T.BufferGeometry().setFromPoints([V(-.10,0,0),V(-.04,0,0),V(-.11,.21,-.045),V(-.025,0,-.03),V(.030,0,.02),V(.07,.28,.013),V(.041,0,0),V(.096,0,.03),V(.15,.17,.091)]);
tuftGeo.computeVertexNormals();
const tufts=new T.InstancedMesh(tuftGeo,mat(0xffffff,{side:T.DoubleSide}),1250);
let placed=0;const xf=new T.Object3D();
while(placed<tufts.count){
 const x=-64+R()*42,z=85+R()*39;
 if(x>-27.4||((x-origin.x)/4.4)**2+((z-origin.z)/3.7)**2<1 ||
    Math.abs(z-(80+(-36-x)*-2.667))<1.4 || Math.abs(z-(107+(-42-x)*8/13))<1.4)continue;
 const patch=.56+.27*Math.sin(x*.7+z*.31)*Math.cos(z*.50);
 if(R()>patch)continue;
 xf.position.copy(local(x,.012,z));xf.rotation.y=R()*6.283;xf.scale.setScalar(.46+R()*1.12);xf.updateMatrix();
 tufts.setMatrixAt(placed,xf.matrix);tufts.setColorAt(placed,new T.Color().lerpColors(new T.Color(0x547448),new T.Color(0x909450),R()));placed++;
}
scene.add(tufts);
scene.add(models.house,models.cabinet);
scene.updateMatrixWorld(true);
const route=[[-36,54],[-36,79.9],[-23,79.9],[-23,120]], assets=[models.house,models.cabinet,...dressing];
let rays=0,refs=0,approach=0;const ray=new T.Raycaster();
function hits(x,y,z,set,axis=V(0,-1,0),distance=y+.05){ray.set(local(x,y,z),axis);ray.far=distance;return ray.intersectObjects(set,true);}
let smallest=Infinity;
for(let k=1;k<route.length;k++){
 const a=route[k-1],b=route[k],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
 for(let s=0;s<=Math.ceil(len/.24);s++)for(const lateral of [-1.05,-.65,0,.65,1.05]){
  const t=s/Math.ceil(len/.24),x=T.MathUtils.lerp(a[0],b[0],t)+(k===2?0:lateral),z=T.MathUtils.lerp(a[1],b[1],t)+(k===2?lateral:0);
  if(hits(x,6,z,assets).length)throw Error('New art touches original walking envelope');
  rays++;
  const f=hits(x,2,z,original);
  if(z>=60&&f.length){smallest=Math.min(f[0].point.y,smallest);refs++;}
 }
}
for(let z=105.1;z<=106.5;z+=.14)for(const y of [.25,.85,1.69,2.08]){
 if(hits(-24.66,y,z,[...original,...assets],V(-1,0,0),4.8).length)throw Error('Seed exchange entrance blocked');
 approach++;
}
const box=new T.Box3().setFromObject(models.house,true),cbox=new T.Box3().setFromObject(models.cabinet,true);
if(box.max.x+origin.x>-25.4||box.min.x+origin.x<-36||box.min.z+origin.z<101||box.max.z+origin.z>110)throw Error('Garden reservation missed');
if(Math.abs(cbox.min.y-.198)>.002)throw Error('Cabinet off floor');
window.study={scope:'Static browser reconstruction of tracked W12 surface dimensions and exact replay waypoints. Geometry probes against additions only; no production movement or gameplay.',sources:{scene:'scripts/blender/west-range-scenery/assemble.py',route:'demos/native-range-gate-walk/sample.mjs',ref:'d5e424a6fe364225c61b9c2de0c64d298cd9bce6'},origin:origin.toArray(),path:route,walkLength:route.slice(1).reduce((t,v,i)=>t+Math.hypot(v[0]-route[i][0],v[1]-route[i][1]),0),rays,coveredSamples:refs,lowestSampleHeight:smallest,approach,backgroundTufts:placed,cabinetPivot:models.cabinet.position.toArray(),bounds:box.getSize(V(0,0,0)).toArray()};
window.exportModels=async()=>{
 const importer=new GLTFLoader(),ex=new GLTFExporter(),out=[];
 for(const [filename,o] of [['wsc-module-095-marigold-glasshouse.glb',models.house],['wsc-prop-154-seed-exchange-cabinet.glb',models.cabinet]]){
  const a=o.clone(true);a.position.setScalar(0);a.rotation.set(0,0,0);
  const b=await ex.parseAsync(a,{binary:true,onlyVisible:true}),s=(await importer.parseAsync(b,'')).scene;
  const aa=new T.Box3().setFromObject(a,true),bb=new T.Box3().setFromObject(s,true);
  if(aa.min.distanceTo(bb.min)>1e-5||aa.max.distanceTo(bb.max)>1e-5)throw Error('GLB bound change: '+filename);
  if(filename.includes('module') && ![...a.children].some(n=>n.material?.transparent))throw Error('Expected clear panes in editable source');
  let triangles=0,meshes=0,blended=0;s.traverse(n=>{if(n.isMesh){meshes++;triangles+=(n.geometry.index?.count??n.geometry.attributes.position.count)/3;if(n.material.transparent)blended++;}});
  const q=new Uint8Array(b);let bs='';for(let j=0;j<q.length;j+=16384)bs+=String.fromCharCode(...q.subarray(j,j+16384));
  if(blended!==(filename.includes('module')?2:0))throw Error('GLB transparency contract changed');
  out.push({filename,b64:btoa(bs),bytes:q.length,triangles,meshes,blended,min:bb.min.toArray(),max:bb.max.toArray()});
 }
 return out;
}
for(const o of assets)o.visible=showing;
const shot=p.get('view'),small=innerWidth<600;
const poses={
 arrival:small?[[12.6,2.95,-10.2],[.24,2.45,0],60]:[[12.2,3.23,-9.25],[.72,2.72,0],46],
 seedbank:small?[[2.25,1.77,-.91],[-1.47,1.03,.51],53]:[[2.6,1.65,-1.1],[-1.38,1.03,.65],46],
 garden:small?[[14,6.9,11],[.6,2,.38],49]:[[16,7.65,12],[-.6,2.6,.8],50]
};
const [ey,at,F]=poses[shot]??poses.arrival;
const cam=new T.PerspectiveCamera(F,innerWidth/innerHeight,.07,154);cam.position.set(...ey);cam.lookAt(...at);
renderer.render(scene,cam);
document.documentElement.dataset.ready='true';
