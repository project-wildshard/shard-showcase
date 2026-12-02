import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {screen,pot,screenAt,potsAt,rand} from './kit.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z), args=new URLSearchParams(location.search), scene=new T.Scene();
scene.background=new T.Color(0x99aaa9);scene.fog=new T.FogExp2(0xa1aaa2,.021);
const gl=new T.WebGLRenderer({antialias:true});gl.setPixelRatio(1);gl.setSize(innerWidth,innerHeight);gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.22;
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;document.body.append(gl.domElement);
const room=new RoomEnvironment(),pm=new T.PMREMGenerator(gl);scene.environment=pm.fromScene(room,.1).texture;scene.environmentIntensity=.41;room.dispose();pm.dispose();
scene.add(new T.HemisphereLight(0xe6ebe1,0x997858,1.39));
const sun=new T.DirectionalLight(0xffd8a7,3.01);sun.position.set(5,13,-28);sun.target.position.set(0,0,-15);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-31,right:29,bottom:-29,top:26,near:1,far:77});sun.shadow.normalBias=.027;scene.add(sun,sun.target);
const loader=new GLTFLoader(), load=async name=>(await loader.loadAsync('../../project/'+name+'.glb')).scene;
const [pit,lantern]=await Promise.all(['e8b-big-pallet-pit','e8b-pit-shoulder-lantern'].map(load));scene.add(pit);
const fixture=[];
for(const x of [-3.55,3.55])for(const z of [-15.6,15.6]){
 const m=lantern.clone(true);m.position.set(x,0,z);scene.add(m);fixture.push(m);
}
for(const m of [pit,...fixture])m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
const rng=rand(69134);
function surface(color,tones){
 const c=document.createElement('canvas');c.width=c.height=384;const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,c.width,c.height);
 for(let i=0;i<2500;i++){
  const x=rng()*384,z=rng()*384,s=.7+rng()*5;
  ctx.globalAlpha=.12+rng()*.24;ctx.fillStyle=tones[i%tones.length];
  if(i<120){
   ctx.beginPath();ctx.ellipse(x,z,s*7,s*3,rng()*6,0,Math.PI*2);ctx.fill();
  }else ctx.fillRect(x,z,s,s*(.55+rng()*.85));
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8;return tex;
}
const groundTex=surface('#7b6a56',['#ada084','#574b44','#8d7d65','#6f6450']);
const worn=surface('#918778',['#9b917f','#514c44','#b5a992','#6e6454']);groundTex.repeat.set(31,29);worn.repeat.set(2,1);
const turf=new T.Mesh(new T.PlaneGeometry(126,128),new T.MeshStandardMaterial({map:groundTex,roughness:1}));
turf.rotation.x=-Math.PI/2;turf.position.y=-.033;turf.receiveShadow=true;scene.add(turf);
const hull=new T.BoxGeometry(1,1,1),stone=new T.MeshStandardMaterial({map:worn,roughness:.94}),gray=new T.MeshStandardMaterial({color:0x555d53,roughness:.9}),oxide=new T.MeshStandardMaterial({color:0x876846,roughness:.79,metalness:.22}),wood=new T.MeshStandardMaterial({color:0x71543c,roughness:.9});
function stage(g,m,x,y,z,sx,sy,sz,ry=0){
 const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.y=ry;o.receiveShadow=true;o.castShadow=true;scene.add(o);return o;
}
const pavement=[];
for(let i=0;i<5;i++)for(let j=0;j<12;j++){
 const x=(i-2)*1.205,z=-13.9-j*.98;
 pavement.push(stage(hull,stone,x,-.018,z,1.191,.061,.967));
}
for(let i=0;i<23;i++){
 const x=(i-11)*4.5+rng(),z=23+14*rng(),h=2.3+rng()*6,d=3+rng()*5,w=3+rng()*5;
 stage(hull,gray,x,h*.5,z,w,h,d);stage(hull,i%4?gray:oxide,x,h+.18,z,w+.36,.33,d+.23);
 if(i%3===0){
  const s=7+rng()*5;stage(new T.CylinderGeometry(.72,1,1,20),gray,x,s*.5,z,.58,s,.58);
  stage(new T.CylinderGeometry(1,1,1,20),oxide,x,s-.18,z,.55,.35,.55);
 }
}
for(let i=0;i<6;i++){
 const x=(i%2===0?-1:1)*(16+rng()*10),z=-17+rng()*21;
 const n=2+i%3;for(let j=0;j<n;j++)for(let k=0;k<5;k++){
  stage(hull,wood,x+(.5-k*.25),.095+j*.204,z,.159,.089,1.29);
  if(k%2===0)stage(hull,wood,x+(.5-k*.25),.19+j*.204,z,.17,.093,1.2);
 }
}
const newScreen=screen(),g=pot(),planters=potsAt.map((x,i)=>{const o=g.clone(true);o.position.copy(x);o.rotation.y=i*1.8;return o});
newScreen.position.copy(screenAt);scene.add(newScreen,...planters);scene.updateMatrixWorld(true);
const bb=o=>new T.Box3().setFromObject(o,true),  cast=new T.Raycaster(),art=[newScreen,...planters],old=[pit,...fixture,...pavement,turf],D=V(0,-1,0);
function hit(p,d,far,objects){cast.set(p,d);cast.far=far;return cast.intersectObjects(objects,true);}
let floors=0, stripes=0, mounts=0;
for(let i=0;i<141;i++)for(const x of [-2.76,-1.38,0,1.38,2.76]){
 const p=V(x,2.13,-25+i*.356);
 const b=hit(p,D,2.5,old)[0]?.point.y,a=hit(p,D,2.5,[...old,...art])[0]?.point.y;
 if(!Number.isFinite(b)||!Number.isFinite(a)||Math.abs(b-a)>1e-7)throw Error('Legacy floor altered '+p.toArray());
 floors++;
}
for(const y of [.17,.55,.93,1.3,1.7,2.08,2.4])for(let j=0;j<=52;j++){
 const p=V(-2.8+j*5.6/52,y,-24.8);
 if(hit(p,V(0,0,1),49.6,[pit,...fixture,...art]).length)throw Error('Altered legacy passage '+p.toArray());
 stripes++;
}
const artBounds=art.map(bb),donorBounds=[pit,...fixture].map(bb);
for(const b of artBounds){
 if(b.min.x<4.78||b.max.z>-14.2)throw Error('Addition pierces pit envelope');
 if(donorBounds.some(d=>d.intersectsBox(b)))throw Error('Shoulder detail overlaps old donor');
}
for(const loc of [screenAt,...potsAt]){
 const d=hit(loc.clone().setY(.34),D,.54,[turf])[0]?.point.y;
 if(!Number.isFinite(d)||Math.abs(d+.033)>.001)throw Error('Preview verge height drift');
 mounts++;
}
window.study={scope:'Static north shoulder artwork on the exact archived E8b pit and shoulder lanterns. Surroundings staged for review only. No playable placement, traversal, encounters or runtime wind.',
 origin:[96,0,-206],donors:{pit:'37816bad3b38f8b8d72b8fe87af478488ee1243c9f6cfed9b92f5d7336ce799f',lantern:'687d40bf813a923400695aec3a0ed7af68fb6090ce69063abd81d9fbe5476f76'},lanterns:fixture.map(o=>o.position.toArray()),
 wornPassageWidth:5.60,floorSamples:floors,clearanceChecks:stripes,previewBaseChecks:mounts,nearestNewGeometryX:Math.min(...artBounds.map(b=>b.min.x)),windbreakLocal:screenAt.toArray(),plantersLocal:potsAt.map(x=>x.toArray())};
window.exportModels=async()=>{
 const out=[];
 for(const [filename,m] of [['wsc-module-100-bottlewind-windbreak.glb',newScreen],['wsc-prop-159-bottlewind-planter.glb',g]]){
  const o=m.clone(true);o.position.setScalar(0);
  const x=await new GLTFExporter().parseAsync(o,{binary:true,onlyVisible:true}),re=(await loader.parseAsync(x,'')).scene,a=bb(o),b=bb(re);
  if(a.min.distanceTo(b.min)>1e-5||a.max.distanceTo(b.max)>1e-5)throw Error('GLB re-import bounds drift: '+filename);
  let triangles=0,meshes=0,glass=0;re.traverse(n=>{if(n.isMesh){meshes++;triangles+=(n.geometry.index?.count??n.geometry.attributes.position.count)/3;if(n.material.transmission>.5)glass++;}});
  if(filename.includes('windbreak')&&glass!==4)throw Error('Reimport lost fluted glass transmission');
  const u=new Uint8Array(x);let raw='';for(let i=0;i<u.length;i+=16384)raw+=String.fromCharCode(...u.subarray(i,i+16384));
  out.push({filename,b64:btoa(raw),bytes:u.length,triangles,meshes,glass,min:b.min.toArray(),max:b.max.toArray()});
 }
 return out;
};
for(const o of art)o.visible=!args.has('before');
const tall=innerWidth<600;
const poses={
 approach:tall?[[3.5,2.75,-26.5],[4.75,1.4,-17.5],62]:[[4.1,3.0,-28.25],[4.7,1.05,-16.7],53],
 glass:tall?[[4.49,1.75,-23.80],[6.60,1.25,-19.48],54]:[[4.48,2.18,-24.1],[8.02,1.27,-19.21],51],
 threshold:tall?[[1.2,9.9,-26.1],[3.63,.6,-13.1],55]:[[5.65,9.5,-23.65],[4.4,.68,-13.6],57]
};
const [eyePos,target,fov]=poses[args.get('view')]??poses.approach;
const cam=new T.PerspectiveCamera(fov,innerWidth/innerHeight,.09,156);cam.position.set(...eyePos);cam.lookAt(...target);gl.render(scene,cam);
document.documentElement.dataset.ready='true';
