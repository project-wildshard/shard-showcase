import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import { map,groundY,seeded,terrain,apron,verge } from './terrain.mjs';

const mode=new URLSearchParams(location.search).get('view')==='east'?'east':'west';
const r=new T.WebGLRenderer({antialias:true});
r.setPixelRatio(Math.min(1.5,devicePixelRatio));
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.06;
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
document.body.append(r.domElement);
const scene=new T.Scene(), fog='#9ea6a5';
scene.background=new T.Color(fog);scene.fog=new T.FogExp2(fog,.013);
const room=new RoomEnvironment(), pmrem=new T.PMREMGenerator(r);
scene.environment=pmrem.fromScene(room,.075).texture;
scene.environmentIntensity=.44;room.dispose();pmrem.dispose();
const sky=new T.Mesh(new T.SphereGeometry(185,28,14),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,
 vertexShader:`varying vec3 dir;
 void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 dir;
 float h(vec2 x){return fract(sin(dot(x,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){
  vec3 d=normalize(dir), sun=normalize(vec3(-.7,.32,-.55)); float e=max(0.,d.y);
  vec3 c=mix(vec3(.63,.63,.55),vec3(.12,.27,.46),pow(e,.45));
  vec2 p=d.xz/(e+.24)*2.15;
  float q=n(p)*.57+n(2.4*p)*.29+n(p*5.1)*.14;
  c=mix(c,vec3(.80,.70,.53),smoothstep(.49,.76,q)*smoothstep(.01,.28,e));
  c+=vec3(.27,.14,.07)*pow(max(dot(d,sun),0.),7.);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`
}));
sky.renderOrder=-100;scene.add(sky);
scene.add(new T.HemisphereLight('#c7d5e7','#986743',1.08));
const sun=new T.DirectionalLight('#ffcf9d',2.09);
sun.position.set(-22,19,mode==='east'?-34:20);
sun.target.position.set(0,1,mode==='east'?-17:7);
Object.assign(sun.shadow.camera,{left:-28,right:28,top:22,bottom:-22,near:.1,far:100});
sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.046;sun.shadow.bias=-.00025;
sun.castShadow=true;scene.add(sun,sun.target);
const camera=new T.PerspectiveCamera(55,1,.12,248);
function resize(){
  const w=innerWidth,h=innerHeight, phone=w/h<.86;
  camera.aspect=w/h;camera.fov=phone?(mode==='west'?69:64):49;
  r.setSize(w,h);
  if(mode==='west'){
    camera.position.set(phone?0:-1.75,1.73,phone?24.2:22.5);
    camera.lookAt(phone?0:.5,3.63,-.4);
  }else{
    camera.position.set(phone?-2.33:-4.18,1.94,-6.2);
    camera.lookAt(phone?.1:.9,2.04,-43);
  }
  camera.updateProjectionMatrix();
}
resize();addEventListener('resize',resize);
const loader=new GLTFLoader(),modelPath='../../public/assets/wildshard-art/', cache=new Map();
async function source(n){
  if(!cache.has(n))cache.set(n,loader.loadAsync(modelPath+n+'.glb').then(x=>x.scene));
  return cache.get(n);
}
async function put(n,x,y,z,yaw=0,scale=1,shadow=true){
  const obj=(await source(n)).clone(true);
  obj.position.set(x,y,z);obj.rotation.y=yaw;
  if(typeof scale==='number')obj.scale.setScalar(scale);else obj.scale.set(...scale);
  obj.traverse(o=>{if(o.isMesh){o.castShadow=shadow;o.receiveShadow=true}});
  scene.add(obj);obj.updateMatrixWorld(true);
  return obj;
}
const dark=new T.MeshStandardMaterial({color:'#494944',metalness:.68,roughness:.66});
const roof=new T.MeshStandardMaterial({color:'#686359',metalness:.45,roughness:.75});
const brass=new T.MeshStandardMaterial({color:'#bc8e54',roughness:.61,metalness:.48});
function box(w,h,d,m,x,y,z){
  const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);
  o.receiveShadow=true;scene.add(o);return o;
}
function sign(text,w,h){
  const c=document.createElement('canvas');c.width=768;c.height=160;
  const g=c.getContext('2d');g.fillStyle='#263735';g.fillRect(0,0,c.width,c.height);
  g.strokeStyle='#b6915f';g.lineWidth=9;g.strokeRect(14,14,740,132);
  g.fillStyle='#eddec1';g.font='bold 74px Georgia';g.textAlign='center';g.textBaseline='middle';
  g.fillText(text,384,84,690);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,roughness:.86}));
}
function culvert(x,z){
  const y=groundY(x,z);
  box(2.7,.11,1.13,dark,x,y+.074,z);
  for(let k=0;k<9;k++)box(.09,.06,.86,roof,x+(k-4)*.258,y+.147,z);
  box(2.67,.14,.11,brass,x,y+.068,z+.56);
}
function chalkRoad(){
  const paint=new T.MeshStandardMaterial({color:'#96816a',roughness:.99,polygonOffset:true,
    polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const patch=new T.PlaneGeometry(.11,2.05).rotateX(-Math.PI/2);
  const patches=new T.InstancedMesh(patch,paint,17),m=new T.Matrix4();
  for(let i=0;i<patches.count;i++)patches.setMatrixAt(i,m.makeTranslation(.012,-.002,-3.2-i*5.42));
  patches.receiveShadow=true;scene.add(patches);
}
function ridgeLayer(z,base,seed,m){
  const p=[],index=[], width=200, count=120;
  for(let i=0;i<=count;i++){
    const x=-width/2+i*width/count;
    const peak=Math.max(0,Math.abs(x)-6);
    const y=base*(.27+.32*Math.cos(x*.058+seed)**2+.17*Math.sin(x*.142+seed)**2
      +.08*Math.sin(x*.319+seed*2)**2+.23*Math.min(1,peak/28));
    p.push(x,-2,z,x,y,z);
    if(i){const j=i*2;index.push(j-2,j,j-1,j-1,j,j+1)}
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(index);g.computeVertexNormals();
  scene.add(new T.Mesh(g,new T.MeshBasicMaterial({color:m,side:T.DoubleSide,fog:false})));
}
try {
  scene.add(terrain(),apron(),verge());chalkRoad();
  const [span,left,right]=await Promise.all([
    put('east-gate-central-span',0,6.245,map.spanZ,0,[1.78,.236,.67]),
    put('wsc-module-005-east-gate-tower',-7.84,0,map.spanZ,0,[.94,7.19/5.275,.65]),
    put('wsc-module-005-east-gate-tower',7.84,0,map.spanZ,0,[.94,7.19/5.275,.65]),
  ]);
  const name=sign('EAST GATE',4.07,.73);name.position.set(0,7.09,9.43);scene.add(name);
  const wing=[];
  const sideFit=side=>{
    for(let j=0;j<5;j++){
      const x=side*(8.18+3.595*j);
      wing.push(put('wsc-arch-002-industrial-wall-bay',x,0,0,0,1,j<2));
    }
    wing.push(put('wsc-module-003-seam-gate-post',side*6.73,0,0));
    wing.push(put('wsc-module-031-x-braced-seam-gate',side*6.73,0,-1.42,side>0?Math.PI/2:-Math.PI/2,1,false));
    wing.push(put('wsc-prop-016-town-banner',side*7.82,2.13,9.46,0,.74));
    wing.push(put('wall-lantern',side*6.76,3.63,9.53,0,.62,false));
    wing.push(put('wsc-prop-014-planter-bed',side*8.1,0,12.15,0,.84,false));
    for(const [x,z,scale] of [[10.8,17,1.3],[15.7,9.9,1.57],[19,-37,1.18],[18,-60,1.36],[25,-72,1.65],[28,-89,1.51]]){
      // Warm rounded town trees turn into conifers outside the seam.
      const xx=side*(x+(side>0?1.3:0));
      wing.push(put(z>0?'wsc-prop-012-deciduous-tree-far':'wsc-prop-046-conifer-tree-far',
        xx,groundY(xx,z),z,side*(z*.37),scale,false));
    }
    for(const z of [-8,-22,-36])culvert(side*7.92,z);
    for(const [x,z,yaw,scale,asset] of [
      [18,-29,.17,1.05,'wsc-prop-054-yard-shed'],[24,-49,-.23,1.26,'wsc-prop-057-foundry-furnace'],
      [24,-73,.1,1.08,'wsc-prop-054-yard-shed']]){
      const xx=side*x,zz=z+(side>0?-4:3);
      wing.push(put(asset,xx,groundY(xx,zz)-.08,zz,side*yaw,scale,false));
    }
  };
  sideFit(-1);sideFit(1);
  wing.push(put('market-awning-stall',8.63,0,15.86,.16,.92));
  wing.push(put('haul-crate',-8.32,.02,13.1,-.1,.86));
  wing.push(put('wsc-prop-015-pennant-string',0,4.42,9.3,0,1.45,false));
  await Promise.all(wing);
  const matrix=new T.Matrix4();
  const shrub=new T.InstancedMesh(new T.IcosahedronGeometry(.58,1),
    new T.MeshStandardMaterial({color:'#a6a077',roughness:1}),180);
  const vector=new T.Vector3(),cs=new T.Vector3(),axis=new T.Vector3(0,1,0),q=new T.Quaternion(), tint=new T.Color();
  for(let i=0;i<shrub.count;i++){
    const z=-4-92*seeded(i+47),x=(i%2?1:-1)*(8.4+22*seeded(i*3));
    const k=.24+seeded(i)*.77;
    vector.set(x,groundY(x,z)+.18*k,z);
    cs.set(k*(1.05+seeded(i+1)*.4),k*.72,k);
    q.setFromAxisAngle(axis,seeded(i*5)*6.2);
    matrix.compose(vector,q,cs);shrub.setMatrixAt(i,matrix);
    tint.setHSL(.15+seeded(i+7)*.10,.35,.25+seeded(i+8)*.15);shrub.setColorAt(i,tint);
  }
  shrub.receiveShadow=true;scene.add(shrub);
  ridgeLayer(-115,9,1.11,'#9ca39c');
  ridgeLayer(-144,15,3.83,'#a7afad');
  function frame(){r.render(scene,camera)}
  frame();addEventListener('resize',frame);
  const gateBounds=[span,left,right].map(o=>new T.Box3().setFromObject(o));
  window.eastGateProof=()=>({mode, calls:r.info.render.calls,triangles:r.info.render.triangles,
    crownBottom:gateBounds[0].min.y,jambGap:gateBounds[2].min.x-gateBounds[1].max.x,
    map,modelFiles:cache.size, shrubs:shrub.count});
  document.documentElement.dataset.ready='true';
} catch(e){document.getElementById('error').textContent=e.message;console.error(e)}
