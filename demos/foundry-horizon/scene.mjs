import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,mesh,seed} from '../bracken-deck/kit.mjs';

const view=new URLSearchParams(location.search).get('view')||'east',mobile=innerWidth/innerHeight<.72;
const eye=[-7.862112045288086,9.039545059204102,-4.815701484680176];
const yaw=(view==='north'?55.17655495617835:28.682405041674457)*Math.PI/180;
const camFov=view==='works'?(mobile?54:44):mobile?80:40;
const camera=new T.PerspectiveCamera(camFov,innerWidth/innerHeight,.09,630);
let from=eye,to=[eye[0]+Math.cos(yaw),eye[1]-(mobile?.189:.072),eye[2]-Math.sin(yaw)];
if(view==='works'){from=mobile?[196,10.9,-39]:[201,13.45,-38];to=[179.5,4.6,-64.5];}
camera.position.set(...from);camera.lookAt(...to);
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
document.body.append(renderer.domElement);
const scene=new T.Scene();
scene.background=new T.Color('#aba79d');scene.fog=new T.FogExp2('#adab9c',.00312);
const sky=new T.Mesh(new T.SphereGeometry(571,34,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{},
 vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;
 float h(vec2 x){return fract(sin(dot(x,vec2(117.7,311.7)))*43758.5453);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(dir);float e=max(0.,d.y);vec3 sky=mix(vec3(.78,.56,.38),vec3(.105,.208,.31),smoothstep(0.,.88,sqrt(e)));
 vec2 uv=d.xz/(e+.21)*2.7;float q=n(uv)*.44+n(2.*uv)*.29+n(uv*4.)*.19+n(uv*7.)*.08;
 sky=mix(sky,vec3(.76,.61,.50),smoothstep(.575,.725,q)*smoothstep(.022,.18,e)*.92);
 gl_FragColor=vec4(sky,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;sky.position.x=from[0];sky.position.z=from[2];scene.add(sky);
const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(room,.105).texture;scene.environmentIntensity=.30;room.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight('#c9dae6','#725940',.97));
const sun=new T.DirectionalLight('#ffce9c',2.42);sun.target.position.set(view==='works'?170:32,0,view==='works'?-65:-29);sun.position.copy(sun.target.position).add(new T.Vector3(-77,52,-47));
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-71,right:71,bottom:-71,top:71,near:.3,far:192});sun.shadow.mapSize.set(3072,3072);sun.shadow.normalBias=.023;sun.shadow.bias=-.00013;
scene.add(sun,sun.target);
const rim=new T.DirectionalLight('#a1c6da',.48);rim.position.set(20,15,39);scene.add(rim);
const donor='../../public/assets/wildshard-art/',l=new GLTFLoader(),f=p=>l.loadAsync(p).then(v=>v.scene);
const read=async p=>{const r=await fetch('../../project/layouts/'+p);if(!r.ok)throw Error(p+' failed');return r.json()};
const V=(...x)=>new T.Vector3(...x);

function grain(b,colors,repeat){
 const c=document.createElement('canvas');c.width=c.height=512;const p=c.getContext('2d');p.fillStyle=b;p.fillRect(0,0,512,512);
 for(let i=0;i<10380;i++){
  const x=seed(i*47+32)*512,y=seed(i*29+5)*512,r=seed(i*81+12);
  p.globalAlpha=.08+r*.21;p.fillStyle=colors[i%colors.length];p.fillRect(x,y,.33+r*2.37,.27+r*1.57);
 }
 for(let i=0;i<119;i++){
  const x=seed(i*807+72)*512,y=seed(i*649+1)*512; p.globalAlpha=.044+seed(i*343)*.072;p.fillStyle=colors[i%colors.length];p.beginPath();
  p.ellipse(x,y,8+seed(i*55)*48,5+seed(i*29)*28,i*2.39996,0,6.28);p.fill();
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...repeat);
 return new T.MeshStandardMaterial({map:t,roughness:.95});
}
const yawPi=Math.PI/180;
const add=(o,x,y,z,rot=0,scale=1,shadow=true)=>{
 o.position.set(x,y,z);o.rotation.y=rot;
 if(Array.isArray(scale))o.scale.set(...scale);else o.scale.setScalar(scale);
 o.traverse(m=>{if(m.isMesh){m.castShadow=shadow;m.receiveShadow=true;}});
 scene.add(o);o.updateMatrixWorld(true);return o;
};
const pavement=grain('#635f52',['#928675','#777871','#524b42','#aea080'],[36,23]);
const tar=grain('#4c5150',['#999282','#44453d','#6c6863','#494740'],[7,9]);
const apron=grain('#827564',['#544f42','#c0ab89','#9c8b73','#5e645a'],[6,7]);
const concrete=mat('#716d5d',.95),stripe=mat('#bcaa78',.88),inlay=mat('#535e54',.90),red=mat('#926248',.86,.13);
const seams=mat('#4d5550',.83,.22), screenTone=mat('#647166',.92,.05);
const rockKey=['#514e43','#72604c','#938061','#847a66','#715d45'].map(c=>new T.Color(c));
const noise=(x,z)=>.48+.17*Math.sin(x*.197+z*.31)+.11*Math.cos(z*.137-x*.244)+.09*Math.sin(z*.52+x*.39);
function ground(){
 const g=new T.PlaneGeometry(525,475,170,160).rotateX(-Math.PI/2).translate(130,0,-124), p=g.attributes.position,u=g.attributes.uv,c=[];
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),q=noise(x,z);
  const radius=Math.max(0,Math.max(x-215,-z-220,z-21));
  const up=Math.min(1,radius/28)*(5+11*Math.sin(x*.027+z*.022)**2+3.6*Math.cos(x*.065-z*.034)**2+19*Math.sin((z+.30*x)*.035)**4);
  const low=Math.max(0,Math.min(1,(radius-105)/30));
  const y=-.043+up*(1-low*.71);p.setY(i,y);
  const tint=rockKey[0].clone().lerp(rockKey[2],q*.86).lerp(rockKey[3],Math.min(.62,up*.031)).multiplyScalar(.95+.10*seed(i*98+7));
  c.push(tint.r,tint.g,tint.b);u.setXY(i,x/142,z/142);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:1,map:grain('#d9cbb0',['#b9ab90','#dfd1aa','#726e55','#e1d4bc'],[7,7]).map});
 const o=mesh(scene,g,mat);o.receiveShadow=true;return o;
}
function road(g,x1,z1,x2,z2,width,paint=true){
 const v=V(x2-x1,0,z2-z1),L=v.length(),m=V(x1+x2,.0,z1+z2).multiplyScalar(.5);
 const p=box(scene,tar,m.x,.012,m.z,width,.030,L+.04);p.rotation.y=Math.atan2(v.x,v.z);p.receiveShadow=true;
 for(const f of [-1,1]){
  const X=v.z/L*f,Z=-v.x/L*f;
  const q=box(g,inlay,m.x+X*(width/2+.31),.015,m.z+Z*(width/2+.31),.59,.035,L);
  q.rotation.y=p.rotation.y;
 }
 if(paint)for(let j=0;j<Math.floor(L/5.7);j++){
  const t=(j+.5)*5.7/L;
  const q=box(g,stripe,x1+v.x*t,.030,z1+v.z*t,.122,.008,1.94);q.rotation.y=p.rotation.y;
 }
}
function plume(x,y,z,scale,id){
 const d=document.createElement('canvas');d.width=128;d.height=256;
 const g=d.getContext('2d');g.globalCompositeOperation='screen';
 for(let i=0;i<28;i++){
  const t=(i+.6)/28,a=47+34*t+11*Math.sin(t*6.0+id),b=250-212*t;
  const rad=3+22*t+seed(i*77+id)*7;
  const tex=g.createRadialGradient(a,b,0,a,b,rad);
  tex.addColorStop(0,'rgba(135,121,105,'+(.26*(1-t)**1.42)+')');tex.addColorStop(1,'rgba(147,130,115,0)');
  g.fillStyle=tex;g.fillRect(a-rad,b-rad,rad*2,rad*2);
 }
 const tex=new T.CanvasTexture(d);tex.colorSpace=T.SRGBColorSpace;
 const o=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,opacity:.90,depthWrite:false}));
 o.position.set(x+.39*scale,y+scale*.5,z);o.scale.set(scale*.53,scale,1);scene.add(o);
}
function context(ctx){
 const g=new T.Group();
 road(g,-19,0,216,0,12);
 road(g,57,0,57,-209,7.2);
 road(g,157,0,157,-209,7.2);
 road(g,57,-79,204,-79,6.1);
 road(g,57,-192,204,-192,6.1);
 for(const [key,[x,z]] of Object.entries(ctx)){
  const o=box(scene,apron,x,.003,z,24.6,.013,21.4);o.receiveShadow=true;
  for(let i=0;i<10;i++){
   const k=x-10.49+i*2.30;
   for(const Z of [z-10.51,z+10.51])box(g,concrete,k,.037,Z,2.23,.101,.322);
  }
  for(const sign of [-1,1])for(let i=0;i<7;i++){
   const z2=z-9.1+i*2.98;box(g,concrete,x+sign*11.95,.048,z2,.29,.135,2.87);
   if(i%3===0){
    box(g,seams,x+sign*11.86,.115,z2,.37,.10,.73);
    box(g,stripe,x+sign*11.86,.167,z2,.29,.011,.055);
   }
  }
  for(let i=0;i<27;i++){
   const a=x-9+seed(i*7+x)*18,b=z-7+seed(i*9+z)*14;
   const d=box(g,inlay,a,.012,b,.014+seed(i*13)*.051,.006,.22+seed(i*71)*1.48);d.rotation.y=seed(i*37)*Math.PI;
  }
 }
 const o=batch(g);
 o.traverse(m=>{if(m.isMesh)m.castShadow=false});scene.add(o);
}
const fresh=()=>new T.Box3();
async function main(){
 const L=await read('w9b-east-gate-vista.json'),V9=await read('w9b-east-gate-vista-proof.json');
 if(V9.eye_world_xyz.join()!==eye.join()||V9.tested_seat_world_xyz[0]!==-8)throw Error('Original roof pose changed');
 const Pins=await read('w0a-east-gate-boundary-donors.json');
 const [span,tower,bench,bay,shed,tank,con,tree,all,ridge]=await Promise.all([
 f(donor+Pins.span.file),f(donor+Pins.tower.file),f(donor+'wsc-prop-044-lookout-bench.glb'),f(donor+Pins.bay.file),
 f(donor+'wsc-prop-054-yard-shed.glb'),f(donor+'wsc-prop-041-industrial-tank.glb'),f(donor+'wsc-prop-058-shipping-container.glb'),f(donor+'wsc-prop-046-conifer-tree-far.glb'),
 f('./wsc-module-082-foundry-landmarks.glb'),f('./wsc-module-083-cinder-bank.glb')]);
 const roof=add(span,-8,6.245,0,Math.PI/2,[1.78,.236,.67]);
 const sides=[-1,1].map(s=>add(tower.clone(true),-8,0,s*7.84,Math.PI/2,[.94,7.19/5.275,.65]));
 const seat=add(bench,...V9.tested_seat_world_xyz,130*yawPi);
 const stage=L.band_centers_world_xz;
 const shadeContainers=new Set();
 con.traverse(m=>{
  const t=m.material;if(!t?.color||shadeContainers.has(t))return;
  shadeContainers.add(t);
  if(t.color.r>t.color.g*1.21&&t.color.r>t.color.b*1.32)t.color.lerp(new T.Color('#6b6859'),.46);
 });

 ground();context(stage);
 for(const s of [-1,1])for(let j=0;j<13;j++)add(bay.clone(true),7.5,0,s*(8.85+j*3.595),Math.PI/2,1,j<7);
 for(const [o,x,y,z,a,scale] of [
 [shed,29,0,-29,-10,1],[tank,36,0,-50,0,1],[tank,40,0,-52,0,1],[tank,42,0,-46,-18,1],
 [con,29,0,-15,4,1],[con,29,0,-19,-5,1],[con,47,0,-22,17,1],[con,45.1,0,-33,-9,1],
 [con,45.4,0,-37,2,1],[con,45.4,2.53,-37,2,1],[shed,56,0,18,9,1.08],[tank,61,0,27,0,1],[con,68,0,19,-90,1],
 ])add(o.clone(true),x,y,z,a*yawPi,scale);
 const marks={},tops={};
 for(const [i,[key,[x,z]]] of Object.entries(stage).entries()){
  const q=all.getObjectByName(key);if(!q)throw Error('Missing skyline group '+key);
  const yaw=[5,-26,14,36][i]*yawPi;
  const landmark=add(q.clone(true),x,0,z,yaw);
  const b=fresh().setFromObject(landmark,true);tops[key]=+b.max.y.toFixed(4);marks[key]=landmark;
  for(let j=0;j<2;j++){
   add(shed.clone(true),x+(j?-17:16.5),0,z-6-j*4,(j?20:-13)*yawPi,1,false);
   add(con.clone(true),x+10.3-j*20.4,0,z+12.9,(j?-91:89)*yawPi,1,false);
  }
  if(i===1||i===2)add(ridge.clone(true),x-18,-.022,z-39,0,1,false);
  if(i===0||i===3)add(ridge.clone(true),x-22,-.031,z-39,0,[.72,.92,.88],false);
 }
 for(const [x,z,a,k] of [[11,-76,0,1],[93,-49,0,.97],[177,-29,0,1],[108,-127,0,.84],[180,-131,0,.89],[92,-218,0,1],[171,-215,0,1],[23,-128,0,.74],[25,-153,0,.93]])add(ridge.clone(true),x,-.022,z,a,[1,k,1],false);
 plume(62.84,6.40,-65.06,12,41);
 plume(67.16,5.78,-65.43,9,83);
 {
  const B=marks.B4.localToWorld(V(4.82,8.63,4.69));
  plume(B.x,B.y,B.z,11.4,23);
 }
 for(let i=0;i<182;i++){
  const x=15+seed(i*65+19)*244,z=-6-seed(i*41+78)*226;
  if(Math.min(...Object.values(stage).map(([a,b])=>Math.hypot(a-x,b-z)))<22||[57,157].some(q=>Math.abs(q-x)<7.1)||[-79,-192].some(q=>Math.abs(q-z)<6.1)||x<20)continue;
  add(tree.clone(true),x,-.08,z,i*2.4,.48+seed(i*13+5)*.42,false);
 }
 const ray=new T.Raycaster(),support=[];
 for(const x of [-.7205,.7205])for(const z of [-.2485,.2485])for(const [dx,dz] of [[0,0],[-.075,-.051],[-.075,.051],[.075,-.051],[.075,.051]]){
  const q=V(x+dx,3,z+dz).applyMatrix4(seat.matrixWorld);ray.set(q,V(0,-1,0));ray.far=4;
  const h=ray.intersectObjects([roof,...sides],true)[0];if(h)support.push(h.point.y);
 }
 const centerRays={},imageUV={},landmarkMeshRays={};
 camera.updateMatrixWorld(true);
 for(const [key,[x,z]] of Object.entries(stage)){
  const p=V(x,L.illustrative_target_height_m[key],z),a=V(...eye),d=p.clone().sub(a);
  ray.set(a,d.clone().normalize());ray.far=d.length()-.03;
  centerRays[key]=ray.intersectObjects([roof,...sides],true).length===0;
    const m=marks[key],bounds=fresh().setFromObject(m,true),c=bounds.getCenter(V(0,0,0)),side=V(c.z-a.z,0,a.x-c.x).normalize();
  const widths=[-2.95,-1.49,0,1.49,2.95],heights=[.32,.55,.71,.86,.94];let hits=0;
  for(const u of widths)for(const v of heights){
   const aim=V(c.x,bounds.max.y*v,c.z).addScaledVector(side,u),toward=aim.sub(a);
   ray.set(a,toward.clone().normalize());ray.far=toward.length()+12;
   const hit=ray.intersectObjects([roof,...sides,...Object.values(marks)],true)[0];
   let owner=hit?.object;
   while(owner&&owner!==m)owner=owner.parent;
   if(owner===m)hits++;
  }
  landmarkMeshRays[key]=hits;
  const proj=p.clone().project(camera);imageUV[key]=[+((proj.x+1)/2).toFixed(5),+((1-proj.y)/2).toFixed(5)];
 }
 const spanBox=fresh().setFromObject(roof,true);
 window.horizonProof=()=>({view,seat:V9.tested_seat_world_xyz,eye,bandCenters:stage,tops,centerRays,imageUV,landmarkMeshRays,padSamples:support.length,seatMin:+Math.min(...support).toFixed(6),seatMax:+Math.max(...support).toFixed(6),spanLower:+spanBox.min.y.toFixed(5)});
 renderer.render(scene,camera);document.documentElement.dataset.ready='true';
}
main().catch(e=>{document.querySelector('#error').textContent=e.stack;throw e});
