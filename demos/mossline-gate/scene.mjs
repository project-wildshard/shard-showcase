import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { batch,box,mat,mesh,rod,seed,verge,direction } from './kit.mjs';
const sc=new T.Scene(),cam=new T.PerspectiveCamera(51,1,.04,165);
sc.background=new T.Color('#a2b7b6');sc.fog=new T.FogExp2('#a2b7b6',.012);
const r=new T.WebGLRenderer({antialias:true});document.body.append(r.domElement);
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.11;
sc.add(new T.HemisphereLight('#dce9ea','#7b7162',1.68));
const sun=new T.DirectionalLight('#ffe4b8',2.87);sun.position.set(-25,16,18);sun.target.position.set(0,0,0);
sc.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-27,right:27,top:23,bottom:-23,near:.3,far:92});sun.shadow.normalBias=.032;
const t=(...a)=>new T.Vector3(...a), loader=new GLTFLoader();
const signFit=await(await fetch('../../project/layouts/w0b-north-west-gate-fit.json')).json();
const proof=await(await fetch('../../project/layouts/w0b-native-town-gates-proof.json')).json();
const don=(await loader.loadAsync('./w0b-west-gate-donor.glb')).scene;don.position.x=-signFit.placements.West.world_three_xz_m[0];
const donorMeshes=[];
don.traverse(o=>{
 if(!o.isMesh)return;
 o.castShadow=o.receiveShadow=true;
 o.material=o.material.clone();o.material.side=T.DoubleSide;donorMeshes.push(o);
});
sc.add(don);don.updateMatrixWorld(true);
function surfaceTile(masonry){
 const c=document.createElement('canvas');c.width=c.height=512;
 const ctx=c.getContext('2d'), w=512;
 ctx.fillStyle=masonry?'#979078':'#aba58f';ctx.fillRect(0,0,w,w);
 if(masonry){
  ctx.fillStyle='#6c6759';ctx.fillRect(0,0,w,w);
  for(let row=0;row<4;row++)for(let col=-1;col<4;col++){
   const y=128*row+2, x=171*col+(row%2)*85+2, shade=142+Math.floor(seed(row*11+col+400)*20);
   ctx.fillStyle='rgb('+shade+','+(shade-6)+','+(shade-19)+')';
   ctx.fillRect(x,y,168,124);
   ctx.fillStyle='rgba(255,245,208,.10)';ctx.fillRect(x,y,168,3);
   ctx.fillStyle='rgba(69,56,38,.16)';ctx.fillRect(x,y+121,168,3);
  }
 }
 for(let i=0;i<16000;i++){
  const v=25+Math.floor(seed(i+215)*220),a=seed(i+1008);
  ctx.fillStyle='rgba('+v+','+v+','+v+','+(.04+a*.32)+')';
  ctx.fillRect(seed(i+34)*w,seed(i+533)*w,.48+2*a,.58+1.4*a);
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8;return tex;
}
const limestone=surfaceTile(true),road=surfaceTile(false);
for(const o of donorMeshes){
 const n=o.name.replaceAll('_',' '), wall=/West (curtain wall|Gate pier)|Zip House full measured mass/.test(n),
  paving=/West Gate exterior approach|Main Street measured section/.test(n);
 if(!wall&&!paving)continue;
 const geo=o.geometry.clone(),p=geo.attributes.position,norm=geo.attributes.normal,v=t(),u=[];
 const normalMatrix=new T.Matrix3().getNormalMatrix(o.matrixWorld);
 for(let i=0;i<p.count;i++){
  v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);
  const normal=t().fromBufferAttribute(norm,i).applyNormalMatrix(normalMatrix);
  if(paving||Math.abs(normal.y)>.6)u.push(v.x/3.7,v.z/3.7);
  else u.push((Math.abs(normal.x)>.5?v.z:v.x)/3.6,v.y/1.69);
 }
 geo.setAttribute('uv',new T.Float32BufferAttribute(u,2));o.geometry=geo;
 o.material.color.set('#f3ead4');o.material.map=wall?limestone:road;
}

const signKit=(await loader.loadAsync('../../public/assets/wildshard-art/w0b-town-gate-nameplates.glb')).scene;
const westSign=signKit.getObjectByName('West_Gate')??signKit.getObjectByName('West Gate');
if(!westSign)throw Error('Archived West Gate sign is missing');
sc.add(westSign);
westSign.position.set(-signFit.placements.West.front_local_y_m+.03,5.83,0);
westSign.rotation.set(0,Math.PI/2,0);
westSign.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});

const boxOf=o=>new T.Box3().setFromObject(o,true);
const raw=[
 {x:-6,z:-7.45,s:1},
 {x:-10.12,z:-7.64,s:1},
 {x:-14.25,z:-7.84,s:1},
 {x:-6.69,z:7.76,s:-1},
 {x:-10.81,z:8.33,s:-1}
];
const d=new T.Group();sc.add(d);
const verges=new T.Group();
for(const p of raw){
 const m=verge();m.position.set(p.x,.03,p.z);m.rotation.y=p.s>0?.041:Math.PI-.103;verges.add(m);
}
verges.updateMatrixWorld(true);
const firstVerge=boxOf(verges.children[0]).getSize(t()).toArray().map(n=>+n.toFixed(6));
d.add(batch(verges));
const marker=direction();marker.position.set(-3.39,.035,7.42);marker.rotation.y=-.61;d.add(marker);
const g=new T.Group();
const grass=['#5f6b52','#687955','#798366','#54674e','#8f9566'].map(c=>mat(c,.95));
const heather=['#8a7474','#655d65','#775f70'].map(c=>mat(c,.93));
const shale=['#5f6d65','#78796b','#918e7d'].map(c=>mat(c,.93)), line=mat('#c3aa79',.84);
for(let j=0;j<raw.length;j++){
 const {x,z}=raw[j];
 for(let i=0;i<69;i++){
  const dx=(seed(i+61*j+415)-.5)*3.38,dz=(seed(i+184*j+85)-.5)*.97;
  const h=.085+seed(i+17*j+19)*.37,k=i%5;
  const a=[x+dx,.54,z+dz], b=[a[0]+(seed(i+17)-.5)*.215,.55+h,a[2]+(seed(i+293)-.5)*.178];
  rod(g,grass[k],a,b,.004,.017+seed(i+5)*.01,5);
  if(i%6===0){
   const fl=mesh(g,new T.IcosahedronGeometry(.075+seed(i+356)*.045,0),heather[i%3],...b);
   fl.scale.set(.64,1.22,.74);fl.rotation.y=seed(i+29)*7;
  }
 }
}
for(let j=0;j<37;j++){
 const x=-5.50-j*.49;
 for(const s of [-1,1]){
  const z=s*(6.23+(seed(j+19+s)*.24));
  const a=box(g,shale[(j+(s>0?1:0))%3],x,.064,z,.455,.128,.40);
  a.rotation.y=(seed(j+77)-.5)*.079;
 }
}
for(let j=0;j<14;j++){
 const x=-7.0-j*.71;
 for(const s of [-1,1])box(g,line,x,.063,s*5.47,.31,.013,.044);
}
// Planted banks behind the exact retained gate and verge, off the route.
for(let i=0;i<23;i++){
 const band=i%2===0?-1:1,z=band*(17.5+seed(i+72)*11.5);
 const x=-36+seed(i+275)*30,h=2.2+seed(i+631)*5.7;
 rod(g,shale[0],[x,0,z],[x,h*.88,z],.052+h*.011,.081+h*.011,6);
 for(let j=0;j<4;j++){
  const a=mesh(g,new T.ConeGeometry(h*(.27-.056*j),h*.49,9),grass[(i+j)%5],x,h*(.38+j*.17),z);
  a.rotation.y=seed(i*4+j+21)*6;
 }
}
for(let j=0;j<16;j++){
 const z=-135+j*18.6,x=-49-seed(j+447)*15.0;
 const k=mesh(g,new T.DodecahedronGeometry(1,1),shale[j%3],x,-5,z);k.scale.set(20,6+seed(j+22)*5,22);k.rotation.y=seed(j+69)*6;
}
for(let i=0;i<20;i++){
 const x=-25+seed(i+406)*21, z=(i%2===0?1:-1)*(10.6+seed(i+81)*3.9);
 const o=mesh(g,new T.IcosahedronGeometry(.46,1),shale[i%3],x,.14,z);o.scale.set(.80+seed(i+45),.47+seed(i+2),.59+seed(i+67));o.rotation.y=seed(i+422)*6;
}
const other=batch(g);d.add(other);
const view=new URLSearchParams(location.search).get('view')??'arrival';
const shots={
 arrival:[[-16.5,4.25,10.3],[2.1,2.3,-1.44],[-21.4,4.91,9.1],[1.1,2.7,-.40]],
 town:[[12.0,3.44,5.65],[-7.28,2.11,-1.4],[13.5,4.18,4.4],[-7.02,2.67,.40]],
 detail:[[-10.84,2.82,12.83],[-1.61,1.55,7.23],[-10.3,2.83,12.77],[-2.7,1.47,7.90]]
};
function draw(){
 const w=innerWidth,h=innerHeight,i=h>w?2:0,s=shots[view]??shots.arrival;
 cam.aspect=w/h;cam.fov=h>w?57:50;cam.position.set(...s[i]);cam.lookAt(...s[i+1]);cam.updateProjectionMatrix();r.setSize(w,h,false);r.render(sc,cam);
}
window.addEventListener('resize',draw);draw();
const collect=o=>{const a=[];o.traverse(m=>{if(m.isMesh)a.push(m)});return a};
const rr=(o,v,f,a)=>new T.Raycaster(o,v,0,f).intersectObjects(a,false)[0];
const round=n=>+n.toFixed(6);
const dims=o=>boxOf(o).getSize(t()).toArray().map(round);
window.mosslineProof=()=>{
 let corridor=0,ground=0,clear=0,span=0,spanPass=0;
 const fresh=collect(d);
 for(let i=0;i<=88;i++)for(let k=0;k<=18;k++){
  const x=-20+i*.43,z=-4.77+k*.53;
  corridor++;
  const legacy=rr(t(x,2.11,z),t(0,-1,0),2.29,donorMeshes);
  if(legacy&&legacy.point.y>=-.02&&legacy.point.y<=.10)ground++;
  if(!rr(t(x,2.11,z),t(0,-1,0),2.11,fresh))clear++;
 }
 for(let j=0;j<=40;j++)for(const h of [.45,1.23,1.90,2.18]){
  const z=-5.95+j*.2975;span++;
  if(!rr(t(-1.5,h,z),t(1,0,0),3,[...donorMeshes,...fresh]))spanPass++;
 }
 return {view,anchor:signFit.placements.West.world_three_xz_m,yaw:signFit.placements.West.yaw_deg,sign:westSign.position.toArray().map(round),
  nativeScope:proof.scope,bareWidth:signFit.placements.West.clear_at_piers_m,donorMeshes:donorMeshes.length,
  corridor,ground,clear,span,spanPass,
  verge:firstVerge,marker:dims(marker),draws:r.info.render.calls,triangles:r.info.render.triangles};
};
document.documentElement.dataset.ready='true';
