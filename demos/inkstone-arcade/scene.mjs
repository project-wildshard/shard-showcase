import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,mesh,seed} from '../bracken-deck/kit.mjs';

const Q=new URLSearchParams(location.search),view=Q.get('view')||'approach',mobile=innerWidth/innerHeight<.72;
const shots={
 approach:[[[-32.02,3.17,7.9],[-45.7,2.69,12.61]],[[-51.58,2.76,7.78],[-44.8,2.84,12.8]]],
 split:[[[-61.4,19.9,-8.9],[-34.5,1.45,7.85]],[[-55.4,17.1,-11.37],[-37.1,3.55,7.45]]],
 enamel:[[[-48.65,2.01,9.17],[-46.0,1.72,12.8]],[[-47.29,2.01,9.72],[-46.24,1.47,12.7]]]
};
const night=view==='enamel';
const [from,to]=shots[view][+mobile];
const camera=new T.PerspectiveCamera(mobile?(view==='enamel'?58:65):view==='enamel'?51:view==='split'?62:55,innerWidth/innerHeight,.057,310);
camera.position.set(...from);camera.lookAt(...to);
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=night?1.02:1.11;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
document.body.append(renderer.domElement);
const scene=new T.Scene();
scene.background=new T.Color('#849fa4');scene.fog=new T.FogExp2(night?'#41566a':'#889590',night?.0091:.0058);
const sky=new T.Mesh(new T.SphereGeometry(291,34,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{dusk:{value:night?1:0}},
 vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir; uniform float dusk;
 float h(vec2 x){return fract(sin(dot(x,vec2(117.7,311.7)))*43758.5453);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(dir);float e=max(0.,d.y);vec3 sky=mix(mix(vec3(.77,.63,.48),vec3(.20,.29,.36),dusk),mix(vec3(.10,.25,.32),vec3(.037,.089,.17),dusk),smoothstep(0.,.88,sqrt(e)));
 vec2 uv=d.xz/(e+.21)*2.7;float q=n(uv)*.44+n(2.*uv)*.29+n(uv*4.)*.19+n(uv*7.)*.08;
 sky=mix(sky,mix(vec3(.82,.71,.61),vec3(.29,.34,.40),dusk),smoothstep(.575,.725,q)*smoothstep(.022,.18,e)*.92);
 gl_FragColor=vec4(sky,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;sky.position.x=from[0];sky.position.z=from[2];scene.add(sky);
const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(room,.105).texture;scene.environmentIntensity=night?.26:.36;room.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight(night?'#8fb6e9':'#bfcfd4',night?'#3b353e':'#78634a',night?.89:1.18));
const sun=new T.DirectionalLight(night?'#8dafd3':'#ffe0b0',night?1.04:2.55);sun.position.set(-66,30,32);sun.target.position.set(-40,0,9);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-34,right:34,bottom:-37,top:37,near:.3,far:90});sun.shadow.mapSize.set(3072,3072);sun.shadow.normalBias=.023;sun.shadow.bias=-.00013;
scene.add(sun,sun.target);
const rim=new T.DirectionalLight('#a1c6da',.48);rim.position.set(-14,17,-10);scene.add(rim);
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
import {ARCHIVE} from '../stable-route/route.mjs';
const load=n=>l.loadAsync(n).then(v=>v.scene);
const put=(o,x,y,z,k=1,yaw=0)=>{
 o.position.set(x,y,z);o.scale.setScalar(k);o.rotation.y=yaw;
 o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;}});scene.add(o);return o;
};
const stone=grain('#887967',['#a99a7b','#7e6e5f','#786b59','#bdab8d'],[17,19]);
stone.name='Salt-worn lime flagstones';
const bronze=mat('#927b4c',.70,.52),tile=mat('#597066',.72,.14),inset=mat('#958571',.94);
const grit=['#8e8069','#98917a','#726b60','#ada083'].map(c=>mat(c,.97));
const floorRect=({x,z,w,d,y,material})=>{
 const o=mesh(scene,new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),material,x,y,z);o.receiveShadow=true;return o;
};
function paving(){
 const ornament=new T.Group();
 // Removable paver inset overlays, not a replacement for the 40 m base.
 const m=floorRect({x:-44,z:12.26,w:15.4,d:4.52,y:.097,material:stone});
 for(const side of [-1,1]){
  box(ornament,bronze,-44,.106,12.28+side*2.16,15.1,.012,.047);
  for(let i=0;i<56;i++){
   const x=-51.44+i*.269;
   box(ornament,i%9===0?bronze:tile,x,.104,12.28+side*1.996,.245,.010,.116);
  }
 }
 for(let i=0;i<12;i++){
  const x=-50.9+i*1.295;
  box(ornament,grit[i%4],x,.103,12.22,.014,.007,3.65);
 }
 for(const x of [-49.7,-44,-38.3]){
  for(let i=0;i<5;i++){
   const o=box(ornament,grit[i%4],x-0.52+i*.26,.110,9.26,.242,.009,.55);o.rotation.y=i*.15-.3;
  }
 }
 scene.add(batch(ornament));return m;
}
function textureTown(town){
 // Give existing meshes light-scale stone/plaster variation, keeping their
 // model positions, material identities and the original art entirely intact.
 const done=new WeakSet();
 town.traverse(o=>{
  const m=o.material;if(!o.isMesh||!m?.isMeshStandardMaterial||done.has(m)||!/(W0b|stone|brick|limestone|plaster|terracotta)/i.test(m.name))return;
  done.add(m);m.roughness=.86;
  m.onBeforeCompile=shader=>{
   shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 townP;').replace('#include <begin_vertex>','#include <begin_vertex>\ntownP=(modelMatrix*vec4(position,1.)).xyz;');
   shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
    varying vec3 townP;
    float th(vec3 p){return fract(sin(dot(p,vec3(121.9,73.07,141.5)))*43758.5453);}
    float tn(vec3 p){
      vec3 f=fract(p),i=floor(p); f=f*f*(3.-2.*f);
      return mix(mix(mix(th(i),th(i+vec3(1,0,0)),f.x),mix(th(i+vec3(0,1,0)),th(i+vec3(1,1,0)),f.x),f.y),
                 mix(mix(th(i+vec3(0,0,1)),th(i+vec3(1,0,1)),f.x),mix(th(i+vec3(0,1,1)),th(i+vec3(1,1,1)),f.x),f.y),f.z);
    }
   `).replace('#include <color_fragment>',`#include <color_fragment>
    float a=tn(townP*3.2),b=tn(townP*62.);
    diffuseColor.rgb*=.87+.19*a+.065*b;
   `);
  };
 });
}
async function main(){
 if(ARCHIVE.mainStreet.join()!=='-128,-56,-6,6'||ARCHIVE.plaza.join()!=='-56,-16,-20,20')throw Error('Wrong W0b coordinates');
 const [town,arch,sign,fern]=await Promise.all([
  load('./town-source.glb'),load('./wsc-module-089-inkstone-arcade.glb'),load('./wsc-prop-145-glazed-civic-directory.glb'),
  load(donor+'wsc-prop-006-west-flower-tub.glb')
 ]);
 textureTown(town);put(town,0,0,0);
 const pavingFloor=paving();
 put(arch,-44,.093,12.26);put(sign,-46.22,.106,13.24,1,Math.PI);
 for(const [x,z,k,a] of [[-51.25,10.1,.72,.43],[-37.25,10.19,.63,-.25]])put(fern.clone(true),x,.093,z,k,a);
 if(night){
  const light=new T.PointLight('#ffb46e',19,8,1.92);light.position.set(-44,3.70,12.2);scene.add(light);
  const l2=new T.PointLight('#fde4bc',12,7,1.92);l2.position.set(-48.52,3.7,12.2);scene.add(l2);
 }
 scene.updateMatrixWorld(true);
 const bs=new T.Box3().setFromObject(arch,true),ds=new T.Box3().setFromObject(sign,true);
 // Measure the original ground on both ordinary circulation and the overlay.
 function group(prefix,g=town){const out=[];g.traverse(o=>{if(o.isMesh&&o.name.includes(prefix))out.push(o);});return out;}
 const grounds=group('source_ground_plane');
 if(!grounds.length)throw Error('Archive ground not found: '+town.children.filter(o=>/TOWN/.test(o.name)).map(o=>o.name).slice(-19).join('|'));
 const ray=new T.Raycaster(),down=V(0,-1,0);
 const source=(x,z)=>{
  ray.set(V(x,1,z),down);ray.far=1.3;
  const y=ray.intersectObjects(grounds,false)[0]?.point.y;
  if(!Number.isFinite(y))throw Error('Missing archive ground at '+x+','+z);
  return y;
 };
 let plazaSamples=0,arcadeOpeningRays=0,civicLaneRays=0,trophyFaceProbes=0;
 for(let i=0;i<=39;i++)for(let j=0;j<=39;j++){
  source(-55.5+i,-19.5+j);
  plazaSamples++;
 }
 for(const cx of [-48.6,-44,-39.4])for(let i=-5;i<=5;i++)for(const h of [.43,1.2,1.92,2.49]){
  ray.set(V(cx+i*.173,h,9.81),V(0,0,1));ray.far=4.89;
  const hit=ray.intersectObjects([arch,sign],true)[0];
  if(hit)throw Error('Blocked arcade pass '+JSON.stringify([cx,i,h,hit.point.toArray()]));
  arcadeOpeningRays++;
 }
 // An east-west lane through the square remains continuous at z=+4.16.
 const fixed=group('22m_obelisk');
 for(let i=0;i<14;i++){
  const z=3.67+i*.077;
  for(const y of [.47,1.32,2.1]){
   ray.set(V(-55.49,y,z),V(1,0,0));ray.far=38.53;
   if(ray.intersectObjects([...fixed,arch,sign],true).length)throw Error('South bypass blocked '+[z,y]);
   civicLaneRays++;
  }
 }
 // Keep the bank between the arcade and face of the existing Trophy Wall clear.
 for(let i=0;i<19;i++){
  const x=-46.65+i*.5;
  for(const h of [.43,1.35,1.9]){
   ray.set(V(x,h,14.60),V(0,0,1));ray.far=2.88;
   if(ray.intersectObjects([arch,sign],true).length)throw Error('Arcade encroaches on Trophy Wall approach');
   trophyFaceProbes++;
  }
 }
 const originalGround=source(-44.143,13.234);
 const proof={view,plazaArchive_m:[40,40],mainStreetArchive_m:72,plazaSamples,civicLaneRays,arcadeOpeningRays,trophyFaceProbes,
  arcadeWidth_m:+bs.getSize(V()).x.toFixed(4),nearestArcadeEdgeToSouthLane_m:+(bs.min.z-(3.67+13*.077)).toFixed(4),
  overlayStep_mm:+((pavingFloor.position.y-originalGround)*1000).toFixed(3),directoryTop_m:+ds.max.y.toFixed(4),originalLandmarkMeshes:fixed.length};
 if(!fixed.length||Math.abs(proof.overlayStep_mm)>8)throw Error(JSON.stringify(proof));
 renderer.render(scene,camera);window.inkstoneProof=()=>proof;document.documentElement.dataset.ready='true';
}
main().catch(e=>{document.querySelector('#error').textContent=e.stack;console.error(e);});
