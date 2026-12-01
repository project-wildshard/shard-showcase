import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,divider,hoseRack,rod,seed} from './kit.mjs';

const zoneQuery=new URLSearchParams(location.search);
const habitatView=['shoulder','canopy','coppercaps'].includes(zoneQuery.get('habitat'))?zoneQuery.get('habitat'):null;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.05,210);
const renderer=new T.WebGLRenderer({antialias:true});
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.015;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(renderer.domElement);
scene.fog=new T.FogExp2('#c8b79a',.0090);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer);
scene.environment=pm.fromScene(env,.13).texture;scene.environmentIntensity=.47;env.dispose();pm.dispose();
const sky=new T.Mesh(new T.SphereGeometry(165,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 p;
 float h(vec2 p){return fract(sin(dot(p,vec2(121.3,67.5)))*43758.55);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 d=normalize(p);float e=max(0.,d.y);vec2 q=d.xz/(.16+e)*2.21;vec3 b=mix(vec3(.94,.75,.55),vec3(.086,.32,.54),smoothstep(0.,.85,sqrt(e)));
 float a=n(q*.61)*.43+n(q*1.55)*.31+n(q*3.05)*.16+n(q*7.04)*.10;
 float m=smoothstep(.57,.68,a)*smoothstep(.04,.24,e);
 vec3 c=mix(vec3(.73,.66,.58),vec3(1.,.89,.72),smoothstep(.48,.76,a));
 gl_FragColor=vec4(mix(b,c,m*.88),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;scene.add(sky);
const hemi=new T.HemisphereLight('#d6dffe','#897146',.81);
const sun=new T.DirectionalLight('#ffcf98',2.65);sun.position.set(-27,20,1);sun.target.position.set(0,0,27);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-39,right:39,top:36,bottom:-33,near:1,far:115});
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.04;sun.shadow.bias=-.00015;scene.add(hemi,sun,sun.target);

const mb=o=>new T.Box3().setFromObject(o,true);
const colors={dust:['#907956','#bda17b','#3e392b'],concrete:['#847762','#c1a688','#42362c'],road:['#504d42','#998e7b','#292b27']};
function grain(type){
 const [base,light,dark]=colors[type];
 const c=document.createElement('canvas');c.width=c.height=800;
 const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,800,800);
 for(let i=0;i<275;i++){
  const px=seed(i*41+9)*800,pz=seed(i*19+21)*800,s=seed(i*7+32);
  x.fillStyle=i%2?light:dark;x.globalAlpha=.11+s*.09;
  x.beginPath();x.ellipse(px,pz,10+s*55,6+s*28,s*6.28,0,6.28);x.fill();
 }
 for(let i=0;i<27500;i++){
  const px=seed(i*43)*800,pz=seed(i*31)*800,s=seed(i*71);
  x.fillStyle=i%2?light:dark;x.globalAlpha=.10+s*.28;x.fillRect(px,pz,s*3.8+.4,.5+s*2.4);
 }
 if(type==='concrete'){
  x.globalAlpha=.64;x.strokeStyle=dark;x.lineWidth=3;
  x.beginPath();x.moveTo(0,1);x.lineTo(800,1);x.moveTo(1,0);x.lineTo(1,800);x.stroke();
  for(let j=0;j<5;j++){x.beginPath();const a=seed(j*102+71)*780,b=seed(j*231+33)*780;x.moveTo(a,b);for(let i=1;i<8;i++)x.lineTo(a+i*5,b+(seed(i*102+j)-.5)*18+i*6);x.lineWidth=1.12;x.stroke()}
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t;
}
const maps=new Map();
function slab(name,w,d,x,z,y,look,repeat){
 if(!maps.has(look))maps.set(look,grain(look));
 const map=maps.get(look).clone();map.repeat.set(w/repeat,d/repeat);
 const o=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map,roughness:.91}));
 o.name=name;o.rotation.x=-Math.PI/2;o.position.set(x,y,z);o.receiveShadow=true;scene.add(o);return o;
}
const base=slab('packed yard soil',135,163,0,22,-.051,'dust',9);
const lane=slab('two uninterrupted service lanes',18.4,47,0,29,0,'concrete',4.5);
const threshold=slab('threshold',25,19.15,0,-4.02,.015,'road',7.4);
const back=slab('dock loading pad',32,11,0,57,.02,'concrete',4.85);
const zone=[base,lane,threshold,back];

const grime=mat('#4d4434'),lamp=mat('#f0c67c',.56,.22),line=mat('#a4844f',.83),wire=mat('#484537',.87);
const ore=[mat('#827053'),mat('#69583d'),mat('#a38967')],dust=mat('#70603f'),stain=mat('#655e43');
const overlay=new T.Group();
for(const [i,x] of [-8.75,-3.30,3.30,8.75].entries()){
 for(let j=0;j<24;j++){
  if((j+i*5)%11===0)continue;
  box(overlay,line,x+(seed(i*107+j)-.5)*.045,.008,7.5+j*1.92,.086,.012,.84+seed(j*61)*.58);
 }
}
for(const x of [-6.05,-4.65,4.72,6.18]){
 const trace=new T.MeshStandardMaterial({color:'#554b38',opacity:.135,transparent:true,depthWrite:false,roughness:1});
 const ps=[],ix=[];
 for(let i=0;i<=40;i++){
  const z=4.4+i*1.17,a=x+.46*Math.sin((z+x*2)*.072)+.19*Math.cos(z*.16),w=.17+.07*seed(i*9+140);
  ps.push(a-w,.021,z,a+w,.021,z);
  if(i>0)ix.push(2*i-2,2*i,2*i-1,2*i-1,2*i,2*i+1);
 }
 const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(ps,3));b.setAttribute('uv',new T.Float32BufferAttribute(Array(ps.length/3*2).fill(0),2));b.setIndex(ix);b.computeVertexNormals();overlay.add(new T.Mesh(b,trace));
}
for(let i=0;i<530;i++){
 const d=seed(i*41+17),s=i%2?-1:1,z=-2+seed(i*96+21)*64;
 const x=s*(9.17+d*7.3);
 const shapes=new T.IcosahedronGeometry(.025+seed(i*7+5)*.155,0);
 const o=new T.Mesh(shapes,ore[i%3]);o.position.set(x,.009,z);o.rotation.y=seed(i*43)*6.3;o.scale.set(.85+seed(i*47),.30,.63);overlay.add(o);
 if(i%13===3){
  for(let j=0;j<5;j++){
    const xx=x+(seed(i*21+j)-.5)*.50,zz=z+(seed(i*19+j)-.5)*.48;
    rod(overlay,j%2?dust:stain,[xx,.017,zz],[xx+.08,.1+.16*seed(i*35+j),zz-.053],.015,.002,4);
  }
 }
}
for(const x of [-15.7,14.9])for(const z of [1.5,10.6,19.6,28.7,37.8,46.9,56.1]){
 rod(overlay,grime,[x,-.04,z],[x,3.62,z],.084,.049);
 rod(overlay,grime,[x,3.59,z],[x*.945,3.59,z],.047,.044);
 box(overlay,grime,x*.943,3.555,z,.42,.168,.235);
 box(overlay,lamp,x*.943,3.46,z,.299,.035,.163);
 if(z<55){
  for(let j=0;j<4;j++){
   const a=z+j*2.267,b=a+2.267;
   const yy=n=>3.34-.12*Math.sin(n*Math.PI/4);
   rod(overlay,wire,[x,yy(j),a],[x,yy(j+1),b],.016,.016,5);
  }
 }
}
for(const x of [-9.17,9.17]){
 for(let j=0;j<21;j++){
  const z=7.2+j*2.08;
  box(overlay,grime,x,.009,z,.233,.006,2.03);
  for(let i=0;i<6;i++)box(overlay,i%3?wire:line,x,.020,z+(i-2.5)*.104,.231,.015,.029);
 }
}
scene.add(batch(overlay));

const source=divider(), reel=hoseRack();
function place(src,x,y,z,q=0,s=1,ground=false){
 const g=src.clone(true);g.position.set(x,y,z);g.rotation.y=q;g.scale.setScalar(s);
 if(ground)g.position.y+=y-mb(g).min.y;
 g.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});
 scene.add(g);return g;
}
function repeat(src,rows,ground=false){
 src.updateMatrixWorld(true);
 const t=new T.Object3D(),m=new T.Matrix4(),low=ground?mb(src).min.y:0;
 src.traverse(o=>{
  if(!o.isMesh)return;
  const b=new T.InstancedMesh(o.geometry,o.material,rows.length);
  rows.forEach(([x,y,z,q=0,s=1],i)=>{t.position.set(x,y-low*s,z);t.rotation.y=q;t.scale.setScalar(s);t.updateMatrix();b.setMatrixAt(i,m.multiplyMatrices(t.matrix,o.matrixWorld))});
  b.castShadow=true;b.receiveShadow=true;scene.add(b);
 });
 return rows.map(([x,y,z,q=0,s=1])=>{const b=src.clone(true);b.position.set(x,y-low*s,z);b.rotation.y=q;b.scale.setScalar(s);return b});
}
const wallRows=[19.3,23.13,26.96,30.79,34.62,38.45].map(z=>[0,0,z,Math.PI/2]);
for(const s of [-1,1])for(const z of [14.1,17.93,30.09,33.92,48.67,52.5,56.33])wallRows.push([s*9.85,0,z,Math.PI/2]);
const walls=repeat(source,wallRows);
const racks=[place(reel,-1.58,0,19.5,Math.PI-.49),place(reel,9.14,0,30.29,Math.PI+.39),place(reel,-9.10,0,50.5,Math.PI-.54)];
const loader=new GLTFLoader(), names=['wsc-prop-053-e02-dock-face','wsc-prop-054-yard-shed','wsc-prop-009-stacked-pallets','wsc-prop-058-shipping-container','wsc-prop-020-cable-spool','wsc-prop-046-conifer-tree-far'];
const [dock,shed,pallet,container,spool,tree]=await Promise.all(names.map(async n=>(await loader.loadAsync('../../public/assets/wildshard-art/'+n+'.glb')).scene));
place(dock,-5.35,.019,49.8,Math.PI,1,true);
place(shed,3.2,.017,62.25,Math.PI,1,true);
const palletRows=[],containerRows=[];
for(const s of [-1,1]){
 containerRows.push([s*12.5,.00,34.25,Math.PI/2,1],[s*15.1,.02,49.65,-Math.PI/2,1]);
 for(const [i,z] of [8.1,11.1,22.1,24.9,40.8,43.3,54.4].entries())
  palletRows.push([s*(10.61+seed(i*43+41)*1.55),.003,z,seed(i*87)*2.7,.94+seed(i*37)*.43]);
}
const padPallets=repeat(pallet,palletRows,true), sideContainers=repeat(container,containerRows,true);
for(const [x,z,s] of [[10.96,29.55,.9],[-11.8,46.4,.92],[-1.10,26.9,.8]])place(spool,x,.006,z,1.32,s,true);
const berm=new T.Group();
for(let i=0;i<22;i++){
 const x=(i-10)*5.7,z=85+seed(i*5)*20,rx=10+seed(i*101)*13,rz=7+seed(i*45)*12;
 const geo=new T.IcosahedronGeometry(1,3), a=geo.attributes.position;
 for(let p=0;p<a.count;p++)a.setXYZ(p,a.getX(p)*rx,Math.max(0,a.getY(p))*(3.3+seed(i*70)*5.1),a.getZ(p)*rz);
 geo.computeVertexNormals();const o=new T.Mesh(geo,ore[i%3]);o.position.set(x,-.08,z);berm.add(o);
}
scene.add(batch(berm));
repeat(tree,Array.from({length:25},(_,i)=>[(i-12)*3.8,1.05,77+seed(i*62)*19,seed(i*81)*6.28,.7+seed(i*21)*.67]),true);

scene.updateMatrixWorld(true);
const ray=new T.Raycaster(), axis=new T.Vector3(0,-1,0),point=new T.Vector3();
const fixtures=[...walls,...racks].map(mb);
let hits=0,minClear=Infinity,last=[],maxStep=0;
for(const [l,x] of [-5,5].entries())for(let z=6;z<=46;z+=.5)for(let j=0;j<5;j++){
 const px=x+(j-2)*.72;point.set(px,1.7,z);ray.set(point,axis);
 const hit=ray.intersectObjects(zone,false)[0];
 if(hit){hits++;const i=l*5+j;if(last[i]!==undefined)maxStep=Math.max(maxStep,Math.abs(last[i]-hit.point.y));last[i]=hit.point.y}
 for(const b of fixtures)minClear=Math.min(minClear,Math.hypot(Math.max(b.min.x-px,px-b.max.x,0),Math.max(b.min.z-z,z-b.max.z,0)));
}
let habitat=null;
if(habitatView){
 renderer.toneMappingExposure=.96;hemi.intensity=.75;sun.intensity=2.53;
 const {installHabitat}=await import('../copperleaf-break/placement.mjs');
 habitat=await installHabitat({scene,zone,base,obstacles:[...walls,...racks,...padPallets,...sideContainers],loader,view:habitatView});
}
const views={ threshold:{from:[-5.3,1.77,10.7],to:[-4.3,2.14,44.9]},
 bay:{from:[6.65,1.81,20.4],to:[-2.5,1.85,29.7]},
 service:{from:[-3.95,1.29,16.37],to:[-1.36,.99,20.25]} };
const view=habitatView??zoneQuery.get('view')??'threshold';
const habitatCameras={
 shoulder:[[-13.7,2.45,22.42],[-12.1,1.68,30.4],[-13.10,2.30,23.19],[-12.40,1.67,29.28]],
 canopy:[[-8.20,2.27,26.51],[-12.51,1.71,28.37],[-8.31,2.22,26.67],[-12.5,1.72,28.09]],
 coppercaps:[[-12.01,.78,30.71],[-13.00,.31,29.14],[-12.17,.73,30.5],[-12.93,.27,29.15]]
};
function render(){
 const h=habitatCameras[view],phone=innerWidth/innerHeight<.72;
 const [from,to]=h?(phone?h.slice(2):h.slice(0,2)):[(views[view]??views.threshold).from,(views[view]??views.threshold).to];
 camera.aspect=innerWidth/innerHeight;camera.fov=h?(phone?64:52):54;camera.updateProjectionMatrix();camera.position.set(...from);camera.lookAt(...to);
 sky.position.set(from[0],0,from[2]);renderer.setSize(innerWidth,innerHeight);renderer.render(scene,camera);
}
window.addEventListener('resize',render);render();
window.copperProof=()=>({view,probes:810,hits,minPathClear:+minClear.toFixed(3),maxStep:+maxStep.toFixed(4),
 wallHeight:+mb(source).getSize(new T.Vector3()).y.toFixed(3),bayCount:walls.length,reelCount:racks.length,habitat,
 draws:renderer.info.render.calls,triangles:renderer.info.render.triangles});
document.documentElement.dataset.ready='true';
