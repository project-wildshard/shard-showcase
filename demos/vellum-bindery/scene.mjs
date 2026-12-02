import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,mesh,seed} from '../bracken-deck/kit.mjs';

const Q=new URLSearchParams(location.search),view=Q.get('view')||'approach',mobile=innerWidth/innerHeight<.72;
const shots={
 street:[[[-94.0,7.32,-4.48],[-81.0,4.20,7.94]],[[-92.3,7.10,-5.10],[-81.83,4.25,7.85]]],
 front:[[[-83.20,2.91,-4.85],[-81.91,3.84,7.72]],[[-82.13,2.56,-5.55],[-81.81,3.60,7.13]]],
 press:[[[-76.18,2.01,4.20],[-78.28,1.68,7.19]],[[-77.72,1.98,4.11],[-78.19,1.65,7.10]]]
};
const night=view==='press';
const [from,to]=shots[view][+mobile];
const camera=new T.PerspectiveCamera(mobile?(view==='press'?58:65):view==='press'?51:view==='split'?62:55,innerWidth/innerHeight,.057,310);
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
const sun=new T.DirectionalLight(night?'#8dafd3':'#ffe0b0',night?1.04:2.55);sun.position.set(-66,24,-27);sun.target.position.set(-82,0,7);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-34,right:34,bottom:-37,top:37,near:.3,far:90});sun.shadow.mapSize.set(3072,3072);sun.shadow.normalBias=.023;sun.shadow.bias=-.00013;
scene.add(sun,sun.target);
const rim=new T.DirectionalLight('#a1c6da',.67);rim.position.set(-102,17,-29);scene.add(rim);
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
import {lot,placement} from './kit.mjs';
const load=n=>l.loadAsync(n).then(v=>v.scene);
const put=(o,x,y,z,k=1,yaw=0)=>{
 o.position.set(x,y,z);o.scale.setScalar(k);o.rotation.y=yaw;
 o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;}});scene.add(o);return o;
};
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
 const [town,shop,press,plan]=await Promise.all([
  load('./town-source.glb'),load('./wsc-module-091-vellum-bindery.glb'),load('./wsc-prop-150-handpress.glb'),
  fetch('../../scripts/blender/west-town/layout.mjs').then(r=>r.ok).then(ok=>{if(!ok)throw Error('Town layout unavailable');return import('../../scripts/blender/west-town/layout.mjs')})
 ]);
 const row=plan.HUB.toLet[1];if(row.join()!==lot.join())throw Error('Incorrect archived lot');
 textureTown(town);put(town,0,0,0);scene.updateMatrixWorld(true);
 const baseline=Q.has('baseline'),hidden=[];
 function mask(test){
  const out=[];town.traverse(o=>{if(test(o.name))out.push(o)});
  if(out.length!==1)throw Error('Missing exact placeholder: '+JSON.stringify(out.map(x=>x.name)));
  for(const o of out){if(!baseline)o.visible=false;hidden.push(o);}
 }
 mask(n=>/^TOWN.*LOT_04_tolet$/i.test(n.replace(/ /g,'_')));
 mask(n=>/^TOWN.*TO_LET_fascia_4$/i.test(n.replace(/ /g,'_')));
 textureTown(shop);
 const root=put(shop,...placement), tool=put(press,-78.19,.814,7.30,.92,.09);
 root.visible=tool.visible=!baseline;
 if(!baseline){
  const lamp=new T.PointLight('#ffcc87',night?2.8:1.85,4.5,2);lamp.position.set(-77.87,2.34,7.62);scene.add(lamp);
  const l2=lamp.clone();l2.position.x=-85.91;scene.add(l2);
 }
 scene.updateMatrixWorld(true);
 const sb=new T.Box3().setFromObject(root,true),tb=new T.Box3().setFromObject(tool,true);
 if(sb.min.x<lot[0]||sb.max.x>lot[1]||sb.min.z<lot[2]||sb.max.z>lot[3])throw Error('Outside lot: '+JSON.stringify(sb));
 const groups=prefix=>{const out=[];town.traverse(o=>{if(o.isMesh&&o.name.includes(prefix))out.push(o)});return out};
 const source=groups('source_ground_plane'),from=V(0,0,0),down=V(0,-1,0),ray=new T.Raycaster();
 const heights=[];
 for(let x=-127.5;x<=-56.5;x++)for(const z of [-5.99,-5.64,-3,-1,0,1,3,5.64,5.99]){
  ray.set(from.set(x,1,z),down);ray.far=1.20;
  const hit=ray.intersectObjects(source,false)[0];if(!hit)throw Error('Missing preserved street support '+[x,z]);
  heights.push(+hit.point.y.toFixed(5));
 }
 let clear=0;
 for(let x=-89.45;x<-74.49;x+=.250)for(const y of [.23,.94,1.68]){
  ray.set(from.set(x,y,-5.99),V(0,0,1));ray.far=11.98;
  if(!baseline&&ray.intersectObjects([root,tool],true).length)throw Error('New street obstruction '+[x,y]);
  clear++;
 }
 let doorClear=0;
 for(const x of [-82.83,-82.42,-82,-81.58,-81.17])for(const y of [.37,1.13,1.9,2.42]){
  ray.set(from.set(x,y,5.99),V(0,0,1));ray.far=2.02;
  if(!baseline&&ray.intersectObject(root,true).length)throw Error('Recessed entry obstructed before its closed doors '+[x,y]);
  doorClear++;
 }
 const originals=[groups('LOT_01_shop').length,groups('LOT_02_shop').length,groups('22m_obelisk').length];
 if(originals.some(x=>x===0))throw Error('Missing stock town landmarks '+originals);
 renderer.render(scene,camera);
 window.binderyProof=()=>({view,baseline,lot,mappedLot:[...row],baselineMasked:hidden.map(o=>[o.name,!o.visible]),street:{nominalWidth_m:12,nominalLength_m:72,heights,clear},doorClear,
  controls:originals,building:[sb.min.toArray(),sb.max.toArray()],press:[tb.min.toArray(),tb.max.toArray()],draws:renderer.info.render.calls,triangles:renderer.info.render.triangles});
 document.documentElement.dataset.ready='true';
}
main().catch(e=>{document.querySelector('#error').textContent=e.stack;console.error(e);});
