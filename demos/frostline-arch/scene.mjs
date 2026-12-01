import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {box,mat,mesh,seed,rod} from '../bracken-deck/kit.mjs';
const view=new URLSearchParams(location.search).get('view')||'lane';
const files=['/public/assets/wildshard-art/g3-titan-lane-junction.glb','./wsc-module-075-frostline-arch.glb','./wsc-prop-126-frostline-beacon.glb'];
const sx=17,sz=8;
const stage=new T.Scene();stage.background=new T.Color('#859da5');stage.fog=new T.FogExp2('#859da5',.012);
const sky=new T.Mesh(new T.SphereGeometry(150,32,16),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,fog:false,
 vertexShader:`varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
 fragmentShader:`varying vec3 p; void main(){vec3 v=normalize(p);
  float y=clamp(v.y,0.0,1.0);
  vec3 horizon=vec3(.62,.69,.70), upper=vec3(.27,.43,.55);
  float h=smoothstep(-.045,.52,y);
  vec3 c=mix(horizon,upper,h);
  float sun=max(0.0,dot(v,normalize(vec3(-.45,.25,.87))));
  float cirrus=sin(v.x*28.0 + v.y*28.0+sin(v.z*9.0))*sin(v.y*95.0+v.x*7.0);
  c=mix(c,vec3(.82,.81,.77),min(.32,.29*pow(sun,9.0)+.08*max(0.,cirrus)*sin(3.14*y)));
  gl_FragColor=vec4(c,1.0);}`
 }));sky.renderOrder=-10;stage.add(sky);
const cam=new T.PerspectiveCamera(innerWidth/innerHeight<.7?(view==='lane'?74:64):51,innerWidth/innerHeight,.08,190);
const presets={lane:[[17,2.04,-11],[17,7.8,11]],sweep:[[.7,24,-15],[14,3.1,5]],enamel:[[21.7,4.4,.2],[25.55,4.35,6.45]]};
cam.position.set(...presets[view][0]);cam.lookAt(...presets[view][1]);
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
gl.setSize(innerWidth,innerHeight);gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.24;
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;document.body.appendChild(gl.domElement);
stage.add(new T.HemisphereLight('#c6e7ff','#9b8872',2.05));
const sun=new T.DirectionalLight('#fff0d0',3.02);sun.position.set(1,33,-23);
sun.target.position.set(15,0,4);stage.add(sun,sun.target);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:100});
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.04;
const cold=new T.DirectionalLight('#b0d9ff',1.09);cold.position.set(37,10,36);stage.add(cold);
const loader=new GLTFLoader();
const bounds=(o)=>new T.Box3().setFromObject(o,true);
async function main(){
 const [donor,arch,badge]=await Promise.all(files.map(async f=>(await loader.loadAsync(f)).scene));
 arch.position.set(sx,0,sz);
 badge.position.set(25.6,3.8,6.52);
 const variants=[badge,badge.clone()];variants[1].position.set(8.4,3.8,6.52);
 stage.add(donor,arch,...variants);
 stage.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
 stage.updateMatrixWorld(true);
 const ray=new T.Raycaster();
 function hit(o,x,y,z,tx,ty,tz){
  const p=new T.Vector3(x,y,z),d=new T.Vector3(tx,ty,tz).sub(p);
  ray.set(p,d.clone().normalize());ray.far=d.length();
  return ray.intersectObjects(o,true)[0];
 }
 const route=[...Array.from({length:405},(_,i)=>[164.5+i*.125,186]),...Array.from({length:132},(_,i)=>[215,186+(i+1)*.125])];
 const all=[donor,arch,...variants],elevation=[];
 for(const [x,z] of route){
  const px=x-198,pz=z-186,a=hit([donor],px,1.32,pz,px,-.1,pz),b=hit(all,px,1.32,pz,px,-.1,pz);
  if(!a||!b||a.object!==b.object||Math.abs(a.point.y-b.point.y)>1e-7)throw Error('Original floor altered at '+x+','+z);
  elevation.push(b.point.y);
 }
 const axial=[[[-33.5,1.4,0],[23,1.4,0]], [[17,1.4,0],[17,1.4,16.5]],...[-3.59,3.59].map(z=>[[-9.97,1.4,z],[10.90,1.4,z]])];
 for(const [a,b] of axial)if(hit(all,...a,...b))throw Error('Retained passage blocked');
 let clear=0,underside=Infinity;
 for(let i=0;i<99;i++){
  const x=10.875+i*.125;
  for(const y of [.18,.65,1.4,2.10,3.2]){
   if(hit([arch,...variants],x,y,4.9,x,y,11.1))throw Error('New geometry enters lane at '+x+','+y);
   clear++;
  }
  const h=hit([arch],x,4.1,8,x,17.0,8);if(!h)throw Error('Arch underside missing');
  underside=Math.min(underside,h.point.y);
 }
 if(underside<9.8)throw Error('Low crown '+underside);
 // Staging hills and floor are deliberately not part of route checks or exports.
 const ground=box(stage,mat('#465457',.91),8,-.175,4,160,.32,172);ground.receiveShadow=true;
 const hillmat=[mat('#566969',.96),mat('#485f64',.96),mat('#778184',.96)];
 function rock(i,detail){
  const g=new T.IcosahedronGeometry(1,detail),a=g.attributes.position;
  for(let q=0;q<a.count;q++){
   const [x,y,z]=[a.getX(q),a.getY(q),a.getZ(q)];
   const f=1+.14*Math.sin(6*x+i)*Math.cos(3*z+2*y)+.10*Math.sin(9*z-3*y+i);
   const ledge=Math.sin(14*y+z*1.6+i)*.08;
   a.setXYZ(q,x*f+ledge,y*f,z*f+ledge*.42);
  }
  g.computeVertexNormals();return g;
 }
 for(let i=0;i<19;i++){
  const h=mesh(stage,rock(i,2),hillmat[i%3],-36+i*5.1,-3.3,27+seed(i+155)*25);
  h.scale.set(8+seed(i+4)*12,3+seed(i+9)*10,6+seed(i+16)*12);h.rotation.y=seed(i*22)*6.2;
 }
 for(let i=0;i<22;i++){
  const x=27.1+seed(i*22+8)*9,z=-14+seed(i*25+11)*38;
  const h=mesh(stage,rock(i+27,1),hillmat[i%3],x,0,z);
  h.scale.set(.4+seed(i+9)*2,.25+seed(i+5)*1.7,.56+seed(i+1)*2);
  h.rotation.y=seed(i+3)*6.28;h.castShadow=true;h.receiveShadow=true;
 }
 gl.render(stage,cam);
 const size=bounds(arch).getSize(new T.Vector3()).toArray().map(v=>+v.toFixed(3));
 window.frostlineProof=()=>({view,archPlacementWorld:[215,0,194],archSize:size,preservedFloorProbes:route.length,axes:axial.length,newBodyClearRays:clear,minimumSampledSoffit:+underside.toFixed(3),maxFloorStep:+Math.max(...elevation.slice(1).map((y,i)=>Math.abs(y-elevation[i]))).toFixed(3),triangles:gl.info.render.triangles});
 document.documentElement.dataset.frostline='ready';
}
main().catch(e=>{document.querySelector('#error').textContent=e.message;console.error(e)});
