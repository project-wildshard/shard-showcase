import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {batch,box,mat,mesh,rod,seed,apron,rack} from './kit.mjs';
const sc=new T.Scene();
sc.background=new T.Color('#a8c4c8');sc.fog=new T.FogExp2('#b0c9c8',.011);
const cam=new T.PerspectiveCamera(51,1,.055,180);
const r=new T.WebGLRenderer({antialias:true});document.body.append(r.domElement);
r.setPixelRatio(1);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;
sc.add(new T.HemisphereLight('#cbecff','#786851',1.75));
const sun=new T.DirectionalLight('#ffdfad',3.55);
sun.position.set(-18,21,6);sun.target.position.set(0,0,-4);sc.add(sun,sun.target);
Object.assign(sun.shadow.camera,{left:-41,right:41,top:35,bottom:-33,far:105});
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.035;
const t=(...a)=>new T.Vector3(...a), bounds=o=>new T.Box3().setFromObject(o,true);
const f=new GLTFLoader(), loc='../../public/assets/wildshard-art/';
const aggregate=()=>{
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 const ctx=canvas.getContext('2d'), w=512;
 ctx.fillStyle='#a2aba7';ctx.fillRect(0,0,w,w);
 for(let i=0;i<13000;i++){
  const a=seed(i+4421),v=80+Math.round(121*seed(i+12358));
  ctx.fillStyle='rgba('+v+','+(v+5)+','+(v+2)+','+(.11+a*.35)+')';
  ctx.fillRect(seed(i+414)*w,seed(i+7356)*w,.6+1.5*a,.6+1.9*a);
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8;
 tex.repeat.set(10,7);return tex;
};
let doubles=0;
async function load(file,x,y,z){
 const o=(await f.loadAsync(loc+file+'.glb')).scene;
 o.position.set(x,y,z);sc.add(o);
 o.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true;
  if(!m.material.side){m.material=m.material.clone();m.material.side=T.DoubleSide;doubles++}
 }});
 o.updateMatrixWorld(true);return o;
}
const g=new T.Group(), floor=mat('#5f6967',.88), road=mat('#434e4e',.93);
const textured=mat('#8c9692',.94);textured.map=aggregate();
const slab=box(sc,textured,0,-.13,0,69,.26,47);slab.receiveShadow=true;
box(g,road,0,-.058,0,85,.11,67);
const curb=['#657974','#728582','#667970','#5a6d6c'].map(c=>mat(c,.81));
const lines=[mat('#b2a77c',.87),mat('#a6b0a5',.85)];
for(let i=0;i<31;i++){
 const x=-32+i*2;
 box(g,curb[i%4],x,.155,-20.35,1.97,.31,.82);
 box(g,curb[(i+2)%4],x,.12,19.9,1.97,.24,.50);
 box(g,lines[1],x,.008,13.8,1.13,.012,.033);
 for(const z of [-18.4,17.8])box(g,lines[i%2],x,.008,z,.94,.011,.048);
}
for(let i=0;i<15;i++){
 const z=-19+i*2;
 box(g,curb[i%4],-33.9,.145,z,.68,.29,1.98);
 box(g,curb[(i+1)%4],33.9,.145,z,.68,.29,1.98);
}
const leaf=['#45584a','#5e6c52','#737450','#8e855b'].map(c=>mat(c,.95));
const trunk=mat('#665843',.99),hill=['#66776c','#718578','#6b817c'].map(c=>mat(c,.96));
for(let i=0;i<26;i++){
 const x=(seed(i+401)-.5)*72,z=-22-(seed(i+178)*12), h=2.1+seed(i+132)*5.6;
 rod(g,trunk,[x,0,z],[x,h*.79,z],.07+h*.009,.09+h*.013,6);
 for(let j=0;j<4;j++){
  const c=mesh(g,new T.ConeGeometry(h*(.20-j*.03),h*.45,9),leaf[(i+j)%4],x,h*(.40+j*.16),z);
  c.rotation.y=seed(i*5+j)*7;
 }
}
for(let i=0;i<9;i++){
 const h=mesh(g,new T.DodecahedronGeometry(1,1),hill[i%3],-85+i*21,1,-50-seed(i+177)*21);
 h.scale.set(19,8+seed(i+67)*10,12);h.rotation.y=seed(i+31)*5;
}
for(let q=0;q<28;q++){
 const x=-30+q*2.27,z=-20.25+seed(q+12)*.14;
 for(let n=0;n<7;n++){
  const dx=(seed(n*78+q)-.5)*.64,dz=(seed(n*57+q)-.5)*.56, h=.14+seed(q*34+n)*.53;
  rod(g,leaf[(q+n)%4],[x+dx,.20,z+dz],[x+dx*1.65,.20+h,z+dz*1.3],.006,.029,5);
 }
}
const crack=mat('#515a55',.91);
for(let n=0;n<55;n++){
 const x=seed(n+477)*59-29.5,z=seed(n+632)*37-18.5;
 box(g,crack,x,.005,z,.2+seed(n+891)*2,.007,.016).rotation.y=seed(n+337)*6;
}
// Two short inlaid cues point along the access path, not along a presumed grind collider.
for(const x of [-5,-3,0,3,5]){
 box(g,lines[0],x,.012,11.1,.87,.011,.048);
 box(g,lines[0],x,.012,10.6,.87,.011,.048);
}
const surface=batch(g);sc.add(surface);
const warm=mat('#bedaaf',.83),guides=mat('#d3bd84',.8);
const l=new T.Group();
for(let i=0;i<10;i++){
 box(l,i%2===0?warm:guides,5.0+i*.63,.007,13.33,.22,.010,.11);
 box(l,guides,17+i*.54,.007,8.45,.32,.011,.038);
}
for(const x of [4.83,11.12])for(const z of [14.51,16.72]){
 box(l,guides,x,.008,z,.23,.011,.052);
 box(l,guides,x+Math.sign(x-8)*.10,.008,z+.1,.049,.011,.20);
}
sc.add(batch(l));
const [funbox,bowl,flat,down,kink,boardA,boardB]=await Promise.all([
 load('wsc-kit-003-hover-funbox',-14,0,-4),
 load('wsc-kit-003-hover-bowl-24m',11,0,-6.8),
 load('wsc-plan-009-grind-rail-flat',-6,0,10.0),
 load('wsc-plan-009-grind-rail-down',-3.90,0,1.65),
 load('wsc-plan-009-grind-rail-kink',28.35,0,-8.25),
 load('wsc-prop-032-hoverboard',7.48,.88,15.72),
 load('wsc-prop-032-hoverboard-cache-finishes',8.56,.88,15.72)
]);
const a=apron(),rr=rack();a.position.set(8,0,15.7);rr.position.set(8,.139,15.34);sc.add(a,rr);
for(const b of [boardA,boardB]){
 b.rotation.set(-Math.PI*.445,0,Math.PI*.5);
 b.position.y=.667;b.position.z=15.626;
 b.updateMatrixWorld(true);
}
sc.updateMatrixWorld(true);
const view=new URLSearchParams(location.search).get('view')??'park';
const shots={
 park:[[31,22,31],[3,.99,-2.4],[38,33,18],[4,1.0,-2.3]],
 switch:[[1.0,4.05,13.0],[-8.6,1.17,.1],[-.3,5.4,18],[-8.0,1.16,-.6]],
 kink:[[36,6.4,5.1],[23.5,2.3,-7.1],[32,7.2,7.4],[24.0,1.55,-6.8]],
 rack:[[11.7,2.3,19.4],[7.8,.87,14.8],[10.68,2.83,19.8],[8.0,.76,14.94]]
};
function draw(){
 const w=innerWidth,h=innerHeight,s=shots[view]??shots.park, i=h>w?2:0;
 cam.aspect=w/h;cam.fov=h>w?59:50;
 cam.position.set(...s[i]);cam.lookAt(...s[i+1]);cam.updateProjectionMatrix();
 r.setSize(w,h,false);r.render(sc,cam);
}
window.addEventListener('resize',draw);draw();
function meshList(o){const m=[];o.traverse(p=>{if(p.isMesh)m.push(p)});return m;}
function rayAt(x,z,obj){
 return new T.Raycaster(t(x,8,z),t(0,-1,0),0,12).intersectObjects(obj,false)[0]?.point.y??null;
}
function round(v){return Number(v.toFixed(6));}
const placement=(o)=>{const b=bounds(o);return {min:b.min.toArray().map(round),max:b.max.toArray().map(round)}};
window.switchbackProof=()=>{
 const supports=[[-6,10,[[-4.68,0],[0,0],[4.68,0]]],[-3.90,1.65,[[-4.08,0],[.102,0],[4.08,0]]],
 [28.35,-8.25,[[-4.224,1.45],[-1.392,1.45],[1.08,.886],[3.78,-.524]]]];
 let footPass=0,foot=0,lane=0,lanePass=0;
 const ground=[slab,...meshList(surface)], donors=meshList(funbox).concat(meshList(bowl));
 for(const [bx,bz,pts] of supports)for(const [x,z] of pts)
  for(const dx of [-.20,0,.2])for(const dz of [-.14,0,.14]){
   const xx=bx+x+dx,zz=bz+z+dz,h=rayAt(xx,zz,ground);
   foot++;
   if(h!==null&&Math.abs(h)<.016&&rayAt(xx,zz,donors)===null)footPass++;
  }
 const ob=[...donors,...[flat,down,kink,a,rr].flatMap(meshList)];
 for(let i=0;i<=80;i++)for(let j=0;j<9;j++){
  const x=-12+i*.305,z=12.18+j*.1125;
  lane++;const h=rayAt(x,z,ground);
  if(h!==null&&Math.abs(h)<.017&&rayAt(x,z,ob)===null)lanePass++;
 }
 const rail=[flat,down,kink].map(o=>{const crown=o.getObjectByName('Continuous_grind_surface');
  const b=bounds(crown);return {crownX:round(b.max.x-b.min.x),peak:round(b.max.y),bounds:placement(o)}});
 return {view,flat:rail[0],descent:rail[1],kink:rail[2],funbox:placement(funbox),bowl:placement(bowl),apron:placement(a),rack:placement(rr),foot,footPass,lane,lanePass,draws:r.info.render.calls,triangles:r.info.render.triangles,doubles};
};
document.documentElement.dataset.ready='true';
