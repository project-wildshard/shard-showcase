import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {makeFountain} from './fountain.mjs';
import {makeStreetGround,makeWorkshopBay,makePostern,street} from './street-kit.mjs';

const query=new URLSearchParams(location.search);
const still=query.has('t') ? Number(query.get('t')) : null;
const streetView=query.get('view')==='street';
const textile=query.get('textile');
const textileView=!streetView&&['court','counter','weave'].includes(textile);
const r=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
r.setPixelRatio(Math.min(1.5,devicePixelRatio));
r.toneMapping=T.ACESFilmicToneMapping; r.toneMappingExposure=1.05;
r.shadowMap.enabled=true; r.shadowMap.type=T.PCFShadowMap;
document.body.append(r.domElement);
const scene=new T.Scene();
scene.background=new T.Color('#91b9d5');
const sky=new T.Mesh(new T.SphereGeometry(59,24,12),new T.ShaderMaterial({
  side:T.BackSide, depthWrite:false,
  vertexShader:`varying vec3 dir;
  void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 dir;
  float h(vec2 x){return fract(sin(dot(x,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 x){vec2 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  void main(){
    vec3 d=normalize(dir); float el=max(0.,d.y);
    vec3 c=mix(vec3(.58,.76,.85),vec3(.094,.36,.68),pow(el,.55));
    vec2 p=d.xz/(el+.19)*2.2;
    float cloud=.58*n(p)+.24*n(p*2.1)+.12*n(p*4.23)+.06*n(p*8.2);
    c=mix(c,vec3(.91,.91,.83),smoothstep(.56,.72,cloud)*smoothstep(.015,.19,el));
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`
}));
sky.renderOrder=-100; scene.add(sky);
scene.fog=new T.FogExp2('#a4bbcd',.013);
const room=new RoomEnvironment(), pmrem=new T.PMREMGenerator(r);
scene.environment=pmrem.fromScene(room,.05).texture;
scene.environmentIntensity=.61; room.dispose(); pmrem.dispose();
scene.add(new T.HemisphereLight('#c0ddff','#907664',1.11));
const sun=new T.DirectionalLight('#ffdbac',2.46);
sun.position.set(-13,21,10); sun.target.position.set(0,2,-3);
sun.castShadow=true; sun.shadow.mapSize.set(1536,1536);
Object.assign(sun.shadow.camera,{near:.5,far:62,left:-23,right:23,top:19,bottom:-17});
if(streetView){sun.position.set(13,22,7);sun.target.position.set(street.x,1,-9);}

sun.shadow.normalBias=.04; sun.shadow.bias=-.00028; scene.add(sun,sun.target);
const camera=new T.PerspectiveCamera(48,1,.065,90);
const target=new T.Vector3();
function resize(){
  const {innerWidth:w,innerHeight:h}=window;
  camera.aspect=w/h; r.setSize(w,h);
  if(textileView){
    const phone=w/h<.78;
    const [from,to]={
      court:[phone?[-12.38,2.5,8.7]:[-12.36,2.92,9.38],[-8.63,1.70,2.70]],
      counter:[phone?[-9.58,1.91,6.21]:[-9.86,1.89,5.99],[phone?-9.78:-9.94,1.32,4.22]],
      weave:[phone?[-9.08,1.57,4.91]:[-9.52,1.60,5.16],phone?[-9.43,1.34,4.14]:[-9.93,1.34,4.24]]
    }[textile];
    camera.fov=phone?63:49;camera.position.set(...from);target.set(...to);
  } else if(streetView){
    camera.fov=w/h<.86?73:52;
    camera.position.set(street.x+.05,1.72,8.25);
    target.set(street.x-.82,w/h<.86?2.26:2.57,-7.08);
  } else if(w/h<.86){
    camera.fov=73; camera.position.set(-.15,1.83,11.2); target.set(-5.3,3.65,-2);
  } else {
    camera.fov=51; camera.position.set(.4,1.85,10.8); target.set(-3.5,4.4,-4.2);
  }
  camera.lookAt(target); camera.updateProjectionMatrix();
}
resize(); addEventListener('resize',resize);
const loader=new GLTFLoader(), root='../../public/assets/wildshard-art/';
const use=async(name,x,y,z,yaw=0)=>{
  const {scene:model}=await loader.loadAsync(root+name+'.glb');
  model.position.set(x,y,z); model.rotation.y=yaw;
  model.traverse(o=>{if(o.isMesh){o.castShadow=!streetView || name==='town-gate-merchant-house';o.receiveShadow=true}});
  scene.add(model); return model;
};
// Procedural mineral finish on the existing plaster, limestone and fired roofs.
const finish = new WeakSet();
function weather(m){
  if(!m || finish.has(m) || !/limestone|plaster|fired roof|terracotta/i.test(m.name))return;
  finish.add(m);
  m.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vStone;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvStone=(modelMatrix*vec4(position,1.)).xyz;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
    varying vec3 vStone;
    float stonehash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
    float stoneNoise(vec3 x) {
      vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
      return mix(mix(mix(stonehash(i),stonehash(i+vec3(1,0,0)),f.x),
        mix(stonehash(i+vec3(0,1,0)),stonehash(i+vec3(1,1,0)),f.x),f.y),
        mix(mix(stonehash(i+vec3(0,0,1)),stonehash(i+vec3(1,0,1)),f.x),
        mix(stonehash(i+vec3(0,1,1)),stonehash(i+vec3(1,1,1)),f.x),f.y),f.z);
    }`).replace('#include <color_fragment>',`#include <color_fragment>
      float broad=stoneNoise(vStone*1.3), grain=stoneNoise(vStone*34.);
      float weathering=.69+.31*broad+.14*grain;
      diffuseColor.rgb*=weathering*mix(vec3(.89,.93,.91),vec3(1.08,1.0,.91),broad);
    `);
  };
}
try {
  let removed=0, fountain=null, textiles=null;
  if(!streetView){
  const [shell,stall]=await Promise.all([
    use('town-gate-plaza-shell',0,0,0),
    use('market-awning-stall',-9.9,0,4.2,.24),
    use('wsc-prop-006-west-flower-tub',-8.2,0,4.7),
    use('wsc-prop-006-west-flower-tub',4.9,0,-4.55,1.1),
    use('wsc-prop-015-pennant-string',-.5,5.05,-4,.13),
    use('wsc-prop-012-deciduous-tree-far',8,0,4),
  ]);
  // Replace only the source shell's water. Keep the W01 basin, façade and plaza placement.
  shell.traverse(o=>{if(o.isMesh && o.material?.name==='Fountain water'){o.visible=false;removed++} else if(o.isMesh)weather(o.material);});
  if(removed!==1)throw new Error('Expected exactly one shell water primitive, got '+removed);
  fountain=makeFountain();
  fountain.group.position.set(-5.7,.07,-1.8);
  scene.add(fountain.group);
  if(textileView){const {installTextiles}=await import("../saffron-bolt/placement.mjs");textiles=await installTextiles({scene,stall,loader,view:textile});}
  }
  let buildings=0;
  if(streetView){
    const ground=makeStreetGround();ground.position.x=street.x;ground.traverse(o=>{if(o.isMesh)o.castShadow=false});scene.add(ground);
    const doors=await Promise.all([
      use('town-gate-merchant-house',street.x-6.75,0,3.7,Math.PI/2),
      use('town-gate-merchant-house',street.x+6.75,0,-3.9,-Math.PI/2),
      use('town-gate-merchant-house',street.x-6.75,0,-12.2,Math.PI/2),
      use('town-gate-merchant-house',street.x+6.75,0,-18.15,-Math.PI/2),
    ]);
    buildings=doors.length;
    for(const home of doors)home.traverse(o=>{if(o.isMesh)weather(o.material)});
    for(const [side,z] of [[-1,3.7],[1,-3.9],[-1,-12.2]]){
      const bay=makeWorkshopBay();bay.rotation.y=-side*Math.PI/2;
      bay.position.set(street.x+side*3.60,.03,z-2.11);scene.add(bay);
    }
    const postern=makePostern();postern.position.set(street.x,0,-25.9);scene.add(postern);
    await Promise.all([
      use('wsc-prop-006-west-flower-tub',street.x-3.4,.08,-4.1,.2),
      use('wsc-prop-006-west-flower-tub',street.x+3.4,.08,2.4,2.04),
      use('wsc-prop-015-pennant-string',street.x,4.5,-5.72,.13),
      use('wsc-prop-015-pennant-string',street.x,4.6,-14.4,-.19),
      use('wsc-prop-012-deciduous-tree-far',street.x-2.35,-.005,-30.9),
    ]);
  }
  const started=performance.now();
  function frame(){
    fountain?.setTime(still ?? (performance.now()-started)*.001);
    r.render(scene,camera);
  }
  frame();
  document.documentElement.dataset.ready='true';
  window.capturePlaza=t=>{fountain?.setTime(t);r.render(scene,camera);return {calls:r.info.render.calls,
    triangles:r.info.render.triangles, meshes:fountain?.group.children.length??0, removed, buildings, textiles, aspect:camera.aspect};};
  if(still===null)r.setAnimationLoop(frame);
} catch(e) {
  document.getElementById('error').textContent=e.message;
  console.error(e);
}
