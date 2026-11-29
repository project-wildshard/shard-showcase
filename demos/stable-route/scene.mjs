import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ARCHIVE, length, at, tangent, poses, checkRoute } from './route.mjs';
import { stoneMap, runnel, marker, seed, box } from './kit.mjs';
import { HUB } from '../../scripts/blender/west-town/layout.mjs';
const renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
document.body.append(renderer.domElement);
const scene=new T.Scene(), camera=new T.PerspectiveCamera(55,1,.075,185);
scene.background=new T.Color('#a7bbc6');scene.fog=new T.FogExp2('#b3bcad',.0115);
const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment();
scene.environment=pmrem.fromScene(room,.09).texture;scene.environmentIntensity=.44;room.dispose();pmrem.dispose();
const sky=new T.Mesh(new T.SphereGeometry(159,30,18),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,
 vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 p;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.25,67.59)))*43758.54);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(p);float e=max(0.,d.y);
 vec3 c=mix(vec3(.61,.73,.78),vec3(.11,.32,.56),pow(e,.57));
 vec2 q=d.xz*3./(e+.19);float w=.55*n(q)+.31*n(q*2.23)+.14*n(q*4.17);
 c=mix(c,vec3(.96,.90,.77),smoothstep(.48,.78,w)*smoothstep(.015,.23,e)*.9);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
}));sky.renderOrder=-99;scene.add(sky);
scene.add(new T.HemisphereLight('#c6dbff','#776548',.86));
const sun=new T.DirectionalLight('#ffe0af',2.65);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-31,right:31,top:31,bottom:-31,near:.2,far:108});
sun.shadow.normalBias=.037;sun.shadow.bias=-.00025;scene.add(sun,sun.target);
const loader=new GLTFLoader(), sources='../../public/assets/wildshard-art/';
const mats=new Map();
function surface(style,sx,sz,tint='#ffffff'){
 const key=[style,sx,sz,tint].join(':');
 if(!mats.has(key)){
  const map=stoneMap(style);map.repeat.set(sx,sz);
  mats.set(key,new T.MeshStandardMaterial({map,color:tint,roughness:style==='earth'?.97:.88}));
 }
 return mats.get(key);
}
const surfaces=[];
function floor(label,[a,b,c,d],y,s,span,tint){
 const x=b-a,z=d-c;
 const o=new T.Mesh(new T.PlaneGeometry(x,z),surface(s,x/span,z/span,tint));
 o.name=label;o.rotation.x=-Math.PI/2;o.position.set((a+b)/2,y,(c+d)/2);
 o.receiveShadow=true;surfaces.push(o);scene.add(o);return o;
}
function groupBatches(root){
 root.updateMatrixWorld(true);
 const g=new T.Group(), bins=new Map();
 root.traverse(o=>{
  if(!o.isMesh)return;
  const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
  // Use common attributes for all R02 construction pieces. Its materials have no texture maps.
  for(const nm of Object.keys(geo.attributes))if(!['normal','position'].includes(nm))geo.deleteAttribute(nm);
  geo.applyMatrix4(o.matrixWorld);
  if(!bins.has(o.material))bins.set(o.material,[]);
  bins.get(o.material).push(geo);
 });
 for(const [mat,geos] of bins){
  const merged=mergeGeometries(geos);
  const o=new T.Mesh(merged,mat);o.castShadow=true;o.receiveShadow=true;g.add(o);
  geos.forEach(g=>g.dispose());
 }
 return g;
}
function placeBatched(donor, list, cast=true){
 donor.updateMatrixWorld(true);
 const tmp=new T.Object3D(), matrix=new T.Matrix4();
 donor.traverse(mesh=>{
  if(!mesh.isMesh)return;
  const batch=new T.InstancedMesh(mesh.geometry,mesh.material,list.length);
  list.forEach(([x,y,z,a=0,k=1,ky=k,kz=k,color],i)=>{
   tmp.position.set(x,y,z);tmp.rotation.set(0,a,0);tmp.scale.set(k,ky,kz);tmp.updateMatrix();
   batch.setMatrixAt(i,matrix.multiplyMatrices(tmp.matrix,mesh.matrixWorld));
   if(color)batch.setColorAt(i,new T.Color(color));
  });
  batch.receiveShadow=true;batch.castShadow=cast;scene.add(batch);
 });
}
function loadedPlace(donor,x,y,z,angle=0){
 const g=donor.clone(true);g.position.set(x,y,z);g.rotation.y=angle;
 g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 scene.add(g);g.updateMatrixWorld(true);return g;
}
function label(text,x,y,z,yaw=0,w=2.9){
 const c=document.createElement('canvas');c.width=640;c.height=156;
 const a=c.getContext('2d'),g=a.createLinearGradient(0,0,0,156);
 g.addColorStop(0,'#405c54');g.addColorStop(1,'#202d2c');
 a.fillStyle=g;a.fillRect(0,0,640,156);
 for(let i=0;i<260;i++){
  a.fillStyle=i%2?'#c1a7812f':'#0000003d';
  a.fillRect(seed(i*4)*640,seed(i*71)*156,32+seed(i)*260,1);
 }
 a.strokeStyle='#ad8d54';a.lineWidth=4;a.strokeRect(13,13,614,130);
 a.textAlign='center';a.textBaseline='middle';a.fillStyle='#ead7a7';a.font='bold 56px Georgia';
 a.fillText(text,320,80,565);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 const face=new T.Mesh(new T.PlaneGeometry(w,w*.244),new T.MeshStandardMaterial({map:tex,roughness:.89}));
 face.position.set(x,y,z);face.rotation.y=yaw;scene.add(face);
}
const params=new URLSearchParams(location.search),fixedView=params.get('view');
const play=document.querySelector('#play'),scrub=document.querySelector('#progress'),distance=document.querySelector('#metres');
if(params.has('clean'))document.querySelector('nav').hidden=true;
let metres=poses[fixedView]?.m??0,running=false,frame=0;
function cameraPose(m,pose){
 const p=at(m),direction=tangent(m);
 const yaw=pose?.yaw??0,c=Math.cos(yaw),s=Math.sin(yaw);
 const dx=direction.x*c-direction.z*s,dz=direction.x*s+direction.z*c;
 camera.position.set(p.x,1.79,p.z);camera.lookAt(p.x+dx*15,1.79+(pose?.pitch??.059)*15,p.z+dz*15);
 sky.position.copy(camera.position);
 sun.target.position.set(p.x-3,0,p.z-7);sun.position.set(p.x-29,39,p.z+14);
 const w=innerWidth,h=innerHeight;
 camera.aspect=w/h;camera.fov=w/h<.8?69:50;
 camera.updateProjectionMatrix();renderer.setSize(w,h,false);
}
function redraw(pose){
 cameraPose(metres,pose);renderer.render(scene,camera);
 scrub.value=Math.round(1000*metres/length);distance.textContent=metres.toFixed(0)+' m';
}
function setRunning(flag){
 if(running===flag)return;running=flag;play.textContent=running?'Pause':'Walk';
 if(!running){cancelAnimationFrame(frame);return}
 if(metres>=length-.04)metres=0;
 let last;
 const tick=t=>{
  if(!running)return;
  if(last!==undefined)metres=Math.min(length,metres+Math.min(.055,(t-last)/1000)*4.2);
  last=t;redraw();
  if(metres>=length)setRunning(false);else frame=requestAnimationFrame(tick);
 };
 frame=requestAnimationFrame(tick);
}
try{
 const names=['town-gate-merchant-house','wsc-arch-004-obelisk','wsc-prop-006-west-flower-tub',
  'wsc-prop-004-lantern-post','wsc-prop-012-deciduous-tree-far','wsc-module-011-riding-fence',
  'w10a-paddock-trough-wip','w10a-paddock-feed-bin','wsc-plan-008-horse-mounting-block-wip','w10a-oval-waymarker',
  'wsc-prop-015-pennant-string','market-awning-stall'];
 const all=await Promise.all([...names.map(n=>loader.loadAsync(sources+n+'.glb')),
  loader.loadAsync('./r02-stable-frontage.glb'),loader.loadAsync('../paddock-tack/tack-porch.glb'),
  loader.loadAsync('../paddock-tack/saddled-tack-stand.glb')]);
 const [house,obelisk,tub,lamp,tree,rail,trough,feed,block,sign,pennant,stall,frontage,porch,saddle]=all.map(o=>o.scene);
 floor('meadow subgrade',[-167,46,-192,52],-.08,'earth',13,'#a2ab81');
 floor('72 m Main Street',ARCHIVE.mainStreet,.020,'street',6.5);
 floor('40 m Plaza',ARCHIVE.plaza,.021,'plaza',7.4);
 floor('Stable Lane',ARCHIVE.lane,.022,'street',6.5,'#e2dfd1');
 floor('Stable Gate approach',ARCHIVE.approach,.023,'plaza',6.3);
 floor('Paddock',ARCHIVE.paddock,.022,'earth',7.1);
 floor('Exit to oval',ARCHIVE.chute,.022,'earth',7.1);
 floor('North back alley',[-127,-42,-36,-32],.019,'street',6.5);
 floor('Stable stone platform',[-29.8,-9.7,-59.5,-37.7],.020,'plaza',7.4);
 floor('Town courtyard',[-127,-8,-59.6,32],.002,'earth',9.6,'#bba57e');
 const wallmat=surface('wall',7,1.25,'#f5e9d0');
 for(const [a,b] of [[-128,-101],[-89,-43.6],[-28.4,-8]]){
  const w=box(scene,'north curtain',.5*(a+b),2.5,-60,b-a,5,1.22,wallmat);w.castShadow=true;w.receiveShadow=true;
  const cap=box(scene,'curtain coping',.5*(a+b),5.10,-60,b-a,.22,1.46,new T.MeshStandardMaterial({color:'#ae8e6c',roughness:.9}));cap.castShadow=true;
 }
 const arch=groupBatches(frontage);scene.add(arch);
 // Add shallow decorative front courses, leaving the exact side faces and clear width unchanged.
 const blocks=new T.InstancedMesh(new T.BoxGeometry(1.56,.282,.029),surface('wall',1.33,1.57,'#cebda1'),38);
 const blockMatrix=new T.Matrix4(), tint=new T.Color();
 for(let j=0;j<19;j++)for(let side=0;side<2;side++){
  blocks.setMatrixAt(j*2+side,blockMatrix.makeTranslation(side?-29.2:-42.8,.48+j*.286,-58.985));
  blocks.setColorAt(j*2+side,tint.setScalar(.75+.22*seed(j*7+side)));
 }
 blocks.castShadow=true;blocks.receiveShadow=true;scene.add(blocks);
 for(const [z0,z1] of [[-60,-6],[6,41]]){
  const side=box(scene,'East curtain backdrop',-8,2.8,(z0+z1)/2,1.24,5.6,z1-z0,wallmat);
  side.castShadow=true;side.receiveShadow=true;
 }
 const framing=new T.MeshStandardMaterial({color:'#987d59',roughness:.93});
 for(const z of [-6.8,6.8]){
  const pier=box(scene,'East opening backdrop pier',-8,3.6,z,1.92,7.2,1.6,framing);pier.castShadow=true;pier.receiveShadow=true;
 }
 box(scene,'East opening backdrop lintel',-8,6.71,0,1.61,.54,12.5,framing);
 const lotHouses=[
 [-82,.02,-12.9,0,1.03,1.03,1.04,'#e7dec8'],[-82,.02,13.4,Math.PI,1.03,1.05,1.05,'#d1dfd3'],
 [-64.5,.02,-12.8,0,1.06,1.10,1.07,'#ecd6ad'],[-64.5,.02,12.8,Math.PI,1.08,1.07,1.08,'#e1c7a9'],
 [-103,.02,-13,0,.89,1.01,.99,'#dfcba6'],[-102,.02,13,Math.PI,.98,1.06,1.00,'#bbcfcc'],
 [-114,.02,15.8,Math.PI,.95,1.01,1.05,'#d1c3a8'],[-112,.02,-43.9,Math.PI,.88,.93,.96,'#d8bfa9'],
 [-74,.02,-45,Math.PI,.92,.99,1.02,'#ddd6be'],[-53.1,.02,-29.4,Math.PI,.84,.91,1.00,'#bed0c1'],
 [-19,.02,-26.9,0,1.0,1.03,.87,'#eaccaf'],[-19,.02,-19,-Math.PI/2,.72,.82,.71,'#dfc8ab'],
 [-50.1,.02,-48.2,Math.PI,.77,.89,1.02,'#e2caae'],[-71.4,.02,25,Math.PI,.84,.93,1.02,'#d6c5aa'],
 [-14.4,.02,-8.4,-Math.PI/2,.80,.91,.66,'#c9c7aa'],[-14.4,.02,10.5,-Math.PI/2,.83,.95,.67,'#e6d3aa'],
 [-19,.02,24.8,-Math.PI/2,.93,1.09,1.03,'#c5cbb2'],[-38,.02,25,Math.PI,.97,.96,1.08,'#c9b6a2']
 ];
 placeBatched(house,lotHouses);
 const serviceZ=new T.Box3().setFromObject(house,true);
 for(const [i,row] of HUB.services.entries()){
  const [a,b,z0,z1]=row.box,z=(z0+z1)/2;
  label(row.name,(a+b)/2,3.19,z+(i?-Math.abs(serviceZ.max.z)*1.08-.07:serviceZ.max.z*1.07+.08),i?Math.PI:0,i?4.75:5.15);
 }
 placeBatched(obelisk,[[-34,.021,0]]);
 placeBatched(pennant,[[-76,6.72,0,Math.PI/2,1.38,1.08,1.31],[-59,6.38,0,Math.PI/2,1.39,1.05,1.28]],false);
 placeBatched(stall,[[-23,0,-9,-.30,.87],[-45,0,10,Math.PI*1.05,.92],[-29,0,10,2.6,.80]]);
 // A warm connected landscape rather than a blank orthographic horizon.
 const hill=new T.SphereGeometry(1,22,11);
 for(let i=0;i<14;i++){
  const m=new T.Mesh(hill,new T.MeshStandardMaterial({color:i%2?'#758977':'#8d9876',roughness:1}));
  m.scale.set(18+22*seed(i+3),5+9*seed(i+16),18+seed(i+38)*16);
  m.position.set(-173+13*i,-4,-172-10*seed(i*3));scene.add(m);
 }

 placeBatched(lamp,[[-77,.02,-5.46],[-57,.02,5.25],[-49,.02,-10.4],[-25,.02,-12.25],[-42.77,.02,-29.54],[-29.33,.02,-35.19],[-42.76,.02,-53.3],[-29.22,.02,-64.7],[-42.86,.02,-69.2]]);
 placeBatched(tub,[[-81,.02,-6.44],[-65,.02,-6.66],[-74,.02,6.66],[-56.7,.02,-8.8],[-48,.02,-14.6],[-30.6,.023,-30.4],[-41.25,.021,-41.8],[-25.5,.023,-57.2],[-44,.02,-66.7]]);
 const fences=[];
 function fenceLine(x,z,ex,ez){
  const len=Math.hypot(ex-x,ez-z),count=Math.ceil(len/2.96),step=len/count,yaw=-Math.atan2(ez-z,ex-x);
  for(let i=0;i<count;i++){const f=(i+.5)/count;fences.push([x+(ex-x)*f,.025,z+(ez-z)*f,yaw,step/3.138,1,1])}
 }
 for(const q of [[-62,-72,-42,-72],[-30,-72,-14,-72],[-62,-72,-62,-132],[-14,-72,-14,-132],
  [-62,-132,-46,-132],[-34,-132,-14,-132],[-46,-132,-46,-148],[-34,-132,-34,-148]])fenceLine(...q);
 placeBatched(rail,fences);
 const meadowTrees=[[-47,0,-27,.33,1],[-47,0,-55,2.3,.91],[-52,0,-69,-.4,1.01],[-23,0,-68,.5,.95],
  [-23,0,-86,1.9,1.03],[-58,0,-80,.4,1.05],[-62,0,-105,-.4,1],[-21,0,-125,.66,.99],[-56,0,-121,1.3,1.04]];
 for(let i=0;i<46;i++)meadowTrees.push([-139+2.67*i,0,-150-25*seed(i*3+5),seed(i*8)*6.28,.8+seed(i*5+4)*.8]);
 placeBatched(tree,meadowTrees,false);
 loadedPlace(trough,...ARCHIVE.trough);loadedPlace(feed,...ARCHIVE.feed);loadedPlace(block,...ARCHIVE.block);
 loadedPlace(porch,...ARCHIVE.tack);loadedPlace(saddle,-56.95,.139,-108.52);
 placeBatched(sign,[[-47.2,.02,-134],[-32.8,.02,-134]]);
 const runnels=[];
 for(let i=0;i<18;i++)for(const s of [-1,1])
  runnels.push([-36+s*5.67,.006,-21.16-i*1.994,0,1]);
 placeBatched(runnel(),runnels);
 const medallions=[[-53,.022,-2.81,Math.PI/2],[-37,.023,-18.2],[-36,.024,-56.9],[-36,.026,-72.1],[-44,.022,-103]];
 placeBatched(marker(),medallions);
 const herb=[];
 for(let i=0;i<740;i++){
  const z=-61-87*seed(i*7+13),x=-72+65*seed(i*8+31);
  if((z>-91&&Math.abs(x+36)<6.7)||(z>-120&&z<-94&&x>-58&&x<-33)||(Math.abs(x+40)<7&&z<-128))continue;
  for(let j=0;j<5;j++){
   const a=seed(i*13+j*19)*6.28,s=.056+.25*seed(i*73+j),dx=Math.cos(a),dz=Math.sin(a);
   herb.push(x+dx*.075,0,z+dz*.075,x+dx*.075-dz*.014,0,z+dz*.075+dx*.014,x+dx*s,.035+s*.68,z+dz*s);
  }
 }
 const herbGeo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(herb,3));herbGeo.computeVertexNormals();
 scene.add(new T.Mesh(herbGeo,new T.MeshStandardMaterial({color:'#778151',side:T.DoubleSide,roughness:1})));
 scene.updateMatrixWorld(true);
 const rays=new T.Raycaster(),down=new T.Vector3(0,-1,0);
 const gateSides=[-1,1].map(s=>{
  rays.set(new T.Vector3(-36,1.79,-60),new T.Vector3(s,0,0));
  const h=rays.intersectObject(arch,true)[0];
  if(!h)throw Error('R02 pier missing from cross-section');
  return h.distance;
 });
 const gateOpening=+(gateSides[0]+gateSides[1]).toFixed(3);
 let minGround=Infinity,maxGround=-Infinity,downwardRays=0;
 for(let m=0;m<=length;m+=.25){
  const p=at(m),d=tangent(m);
  for(const s of [-.45,0,.45]){
   rays.set(new T.Vector3(p.x-d.z*s,2,p.z+d.x*s),down);
   // Ignore scenic ground: every route ray must hit one of the actual five circulation surfaces.
   const hit=rays.intersectObjects(surfaces.slice(1,6),false)[0];
   if(!hit)throw Error('Route sample is off the built surface at '+m+' m');
   minGround=Math.min(minGround,hit.point.y);maxGround=Math.max(maxGround,hit.point.y);downwardRays++;
  }
 }
 window.routeProof=()=>({view:fixedView,camera:camera.position.toArray().map(v=>+v.toFixed(3)),metres,
  ...checkRoute(),downwardRays,minGround:+minGround.toFixed(3),maxGround:+maxGround.toFixed(3),
  gateOpening,fences:fences.length,runnels:runnels.length,medallions:medallions.length,houseLots:lotHouses.length,
  drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles});
 play.addEventListener('click',()=>setRunning(!running));
 scrub.addEventListener('input',()=>{setRunning(false);metres=Number(scrub.value)*length/1000;redraw()});
 addEventListener('keydown',e=>{if(e.code==='Space'&&document.activeElement===document.body){e.preventDefault();setRunning(!running)}});
 addEventListener('resize',()=>redraw(fixedView?poses[fixedView]:undefined));
 redraw(fixedView?poses[fixedView]:undefined);document.documentElement.dataset.ready='true';
}catch(e){document.querySelector('#error').textContent=e.message;throw e}
