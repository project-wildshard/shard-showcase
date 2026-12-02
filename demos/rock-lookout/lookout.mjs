import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {site,seed,trailZ,topY,buildLookout,valleyY,buildValley,erosionRibs,distantFirGeometry} from './rock.mjs';

import {dressShelf} from './windward.mjs';
const options=new URLSearchParams(location.search),windward=options.has('windward');
const view=['shelf','path','sprays'].includes(options.get('view'))?options.get('view'):'vista';
const r=new T.WebGLRenderer({antialias:true});
r.setPixelRatio(Math.min(1.5,devicePixelRatio));
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.09;
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
document.body.append(r.domElement);
const scene=new T.Scene();
scene.background=new T.Color('#abc5cf');scene.fog=new T.FogExp2('#a8bbb0',.0089);
const pmrem=new T.PMREMGenerator(r), room=new RoomEnvironment();
scene.environment=pmrem.fromScene(room,.08).texture;scene.environmentIntensity=.51;room.dispose();pmrem.dispose();
const sky=new T.Mesh(new T.SphereGeometry(180,30,18),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,
 vertexShader:`varying vec3 dir;
 void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 dir;
 float h(vec2 x){return fract(sin(dot(x,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){
  vec3 d=normalize(dir+vec3(0.,-20.,0.)); float e=max(0.,d.y);
  vec3 c=mix(vec3(.59,.72,.75),vec3(.10,.35,.60),pow(e,.51));
  vec2 p=d.xz/(e+.25)*3.;
  float q=n(p)*.57+n(2.1*p)*.28+n(p*6.3)*.15;
  c=mix(c,vec3(.92,.85,.67),smoothstep(.50,.75,q)*smoothstep(.015,.22,e));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`
}));
sky.position.y=17;sky.renderOrder=-100;scene.add(sky);
scene.add(new T.HemisphereLight('#c9e0ff','#906d43',1.07));
const sun=new T.DirectionalLight('#ffdaad',2.59);
sun.position.set(4,40,-15);sun.target.position.set(-6,16,1);
Object.assign(sun.shadow.camera,{left:-27,right:27,top:19,bottom:-19,near:.3,far:87});
sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.056;sun.shadow.bias=-.00024;
sun.castShadow=true;scene.add(sun,sun.target);
const camera=new T.PerspectiveCamera(54,1,.12,280);
function resize(){
  const w=innerWidth,h=innerHeight, phone=w/h<.86;
  camera.aspect=w/h;camera.fov=phone?(view==='vista'?72:71):51;
  r.setSize(w,h);
  if(view==='sprays'){
    camera.fov=phone?53:41;
    camera.position.set(phone?-9.75:-10.0,phone?17.16:17.18,phone?6.60:6.14);
    camera.lookAt(phone?-7.58:-8.02,phone?16.53:16.46,trailZ(-8.02)+2.61);
  }else if(view==='path'){
    camera.fov=phone?62:48;
    camera.position.set(-12.83,17.36,trailZ(-12.83)+.40);
    camera.lookAt(-2.40,phone?16.81:16.93,trailZ(-2.40)+(phone?2.25:.33));
  }else if(view==='vista'){
    camera.position.set(phone?-9.3:-10.5,phone?18.63:18.81,phone?1.95:3.14);
    camera.lookAt(phone?24:32,phone?13.7:13.4,-5.5);
  }else{
    camera.position.set(phone?13.4:14.9,phone?17.8:18.4,phone?13.5:14.0);
    camera.lookAt(-8.8,11.95,.94);
  }
  camera.updateProjectionMatrix();
}
resize();addEventListener('resize',resize);
const loader=new GLTFLoader(),cache=new Map(),dir='../../public/assets/wildshard-art/';
async function src(n){
  if(!cache.has(n))cache.set(n,loader.loadAsync(dir+n+'.glb').then(a=>a.scene));
  return cache.get(n);
}
async function put(n,x,y,z,yaw=0,scale=1,cast=false){
  const o=(await src(n)).clone(true);
  o.position.set(x,y,z);o.scale.setScalar(scale);o.rotation.y=yaw;
  o.traverse(m=>{if(m.isMesh){m.castShadow=cast;m.receiveShadow=true}});
  o.updateMatrixWorld(true);scene.add(o);return o;
}
const tmp=new T.Object3D(),m4=new T.Matrix4();
async function bulk(n,points){
  const root=await src(n);root.updateMatrixWorld(true);
  root.traverse(o=>{
    if(!o.isMesh)return;
    const inst=new T.InstancedMesh(o.geometry,o.material,points.length);
    for(let i=0;i<points.length;i++){
      const p=points[i];tmp.position.set(p.x,p.y,p.z);tmp.rotation.set(0,p.yaw,0);
      tmp.scale.setScalar(p.k);tmp.updateMatrix();
      inst.setMatrixAt(i,m4.multiplyMatrices(tmp.matrix,o.matrixWorld));
    }
    inst.receiveShadow=true;inst.instanceMatrix.needsUpdate=true;scene.add(inst);
  });
}
function backdrop(x,base,phase,color){
  const p=[],ix=[],n=152;
  for(let i=0;i<=n;i++){
    const z=-342+i*4.5;
    const a=.41*Math.pow(Math.sin(z*.039+phase),2)+.25*Math.pow(Math.cos(z*.082-phase),2)
      +.15*Math.pow(Math.sin(z*.183+phase),2)+.1;
    p.push(x,-11,z,x,base*a,z);
    if(i){const j=i*2;ix.push(j-2,j,j-1,j-1,j,j+1)}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setIndex(ix);
  scene.add(new T.Mesh(g,new T.MeshBasicMaterial({color,fog:false,side:T.DoubleSide})));
}
try{
  const shelf=buildLookout();
  scene.add(shelf,buildValley(),erosionRibs());
  shelf.updateMatrixWorld(true);
  const groundRay=new T.Raycaster(), rayOrigin=new T.Vector3(), downward=new T.Vector3(0,-1,0);
  backdrop(153,31,1.12,'#a3b7ad');backdrop(129,23,2.42,'#95a99d');
  backdrop(-117,23,3.10,'#abbcb3');backdrop(-85,16,1.10,'#9eafa4');
  const p1=[],p2=[],p3=[],houses=[],foliage=[],farFirs=[];
  for(let i=0;i<92;i++){
    const x=13+seed(i*3+5)*102,z=-52+seed(i*7+3)*102;
    if(x>37&&x<81&&z>-25&&z<8)continue;
    const p={x,y:valleyY(x,z),z,k:.59+.64*seed(i*6+7),yaw:6.28*seed(i*3)};
    (x<31&&i%2===0?p1:farFirs).push(p);
  }
  for(let i=0;i<240;i++){
    const x=-44+seed(i*17+31)*165,z=-75+seed(i*26+17)*141;
    if((x>-30&&x<11&&Math.abs(z)<14)||(x>33&&x<87&&z>-32&&z<13))continue;
    const p={x,z,y:valleyY(x,z),k:.63+.63*seed(i*11),yaw:6.28*seed(i)};
    farFirs.push(p);
  }
  const forest=new T.InstancedMesh(distantFirGeometry(),new T.MeshStandardMaterial({
     vertexColors:true,roughness:1,side:T.DoubleSide}),farFirs.length);
  farFirs.forEach((p,i)=>{
    tmp.position.set(p.x,p.y,p.z);tmp.rotation.set(0,p.yaw,0);tmp.scale.setScalar(p.k);tmp.updateMatrix();
    forest.setMatrixAt(i,tmp.matrix);
  });
  scene.add(forest);
  for(let i=0;i<65;i++){
    const x=-17+seed(i*3+1)*19,z=trailZ(x)+(i%2?1:-1)*(1.72+seed(i*5)*1.54);
    if(x>-.85&&Math.abs(z)<2.0)continue;
    groundRay.set(rayOrigin.set(x,20,z),downward);
    const support=groundRay.intersectObject(shelf.children[0],false)[0];
    if(!support)continue;
    const k=.53+.54*seed(i*14+7),p={x,y:support.point.y-.022,z,k,yaw:6.28*seed(i*7)};
    if(i%3===0)p2.push(p);else if(i%3===1)p3.push(p);else foliage.push(p);
  }
  for(let i=0;i<10;i++){
    const x=60+(i%3)*8,z=-18+(i%5)*6.5;
    houses.push({x,y:valleyY(x,z)+.45,z,k:.78+.11*seed(i+4),yaw:-1.67+seed(i*7)*.37});
  }
  const [bench]=await Promise.all([
    put('wsc-prop-044-lookout-bench',...site.bench,Math.PI/2,1,true),
    put('wsc-prop-045-lookout-timber-guardrail',3.15,15.96,1.1,Math.PI/2,1,true),
    put('wsc-prop-050-rock-handrail-rope',-3.6,15.92,-2.55,.33,1,true),
    put('wsc-prop-050-rock-handrail-rope',-6.1,15.77,-2.92,.04,1,true),
    put('wsc-prop-046-conifer-tree-far',-10.2,topY(-10.2,-3.88),-3.88,.7,1.15,true),
    put('wsc-prop-046-conifer-tree-far',-15.0,topY(-15.0,4.3),4.3,1.5,.91,true),
    put('wsc-prop-036-landscape-boulder',-5.1,topY(-5.1,3.93)-.24,3.93,.85,.73,true),
    put('wsc-prop-036-landscape-boulder',-9.85,topY(-9.85,-3.31)-.15,-3.31,2.26,.66,true),
    put('wsc-prop-036-landscape-boulder',-5.56,topY(-5.56,-3.05)-.21,-3.05,2.45,.61,true),
    put('wsc-arch-004-obelisk',75,.15,-7,.4,.88,false),
    put('wsc-module-001-west-grapple-tower',48,-.3,-26,.05,.44,false),
    bulk('wsc-prop-046-conifer-tree-far',p1),
    bulk('w11-lookout-fern',p2),
    bulk('w9b-lookout-heather-far',p3),
    bulk('w9b-lookout-bearberry-far',foliage),
    bulk('town-gate-merchant-house',houses),
  ]);
  const overlay=windward||options.has('measure')?dressShelf({scene,shelf,enabled:windward}):null;
  // Draw the far town through the gap between trees. No collision or FINDS pickup.
  function frame(){ r.render(scene,camera); }
  frame();addEventListener('resize',frame);
  const b=new T.Box3().setFromObject(bench);
  window.rockLookoutProof=()=>({view,calls:r.info.render.calls,triangles:r.info.render.triangles,
    windward:overlay,shelfY:site.bench[1],benchBounds:b.min.toArray().concat(b.max.toArray()),treeInstances:p1.length+2, distantFirInstances:farFirs.length,
    terrainPlants:p2.length+p3.length+foliage.length,houseInstances:houses.length, modelFiles:cache.size});
  document.documentElement.dataset.ready='true';
}catch(e){document.getElementById('error').textContent=e.message;console.error(e)}
