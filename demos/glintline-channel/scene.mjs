import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,mesh,seed} from '../bracken-deck/kit.mjs';

const Q=new URLSearchParams(location.search),view=Q.get('view')||'arrival',mobile=innerWidth/innerHeight<.72;
const shots={
 arrival:[[[1.6,3.45,-36.0],[3.75,1.35,-16.25]],[[2.80,3.77,-33.00],[1.75,1.45,-17.55]]],
 cradle:[[[27.4,27.5,-29.5],[0,.55,-.95]],[[8.1,38.2,-34.7],[0,.55,-.85]]],
 hardware:[[[10.25,2.24,-30.87],[7.70,1.30,-25.96]],[[9.55,3.14,-35.70],[8.56,1.22,-26.06]]],
};
const [from,to]=shots[view][+mobile];
const camera=new T.PerspectiveCamera(mobile?(view==='cradle'?59:view==='hardware'?66:60):52,innerWidth/innerHeight,.057,190);
camera.position.set(...from);camera.lookAt(...to);
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.025;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
document.body.append(renderer.domElement);
const scene=new T.Scene();
scene.background=new T.Color('#9eafb9');scene.fog=new T.FogExp2('#a5b4bd',.0063);
const sky=new T.Mesh(new T.SphereGeometry(151,34,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{},
 vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;
 float h(vec2 x){return fract(sin(dot(x,vec2(117.7,311.7)))*43758.5453);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(dir);float e=max(0.,d.y);vec3 sky=mix(vec3(.86,.79,.67),vec3(.12,.45,.69),smoothstep(0.,.88,sqrt(e)));
 vec2 uv=d.xz/(e+.21)*2.7;float q=n(uv)*.44+n(2.*uv)*.29+n(uv*4.)*.19+n(uv*7.)*.08;
 sky=mix(sky,vec3(.88,.87,.79),smoothstep(.575,.725,q)*smoothstep(.022,.18,e)*.92);
 gl_FragColor=vec4(sky,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;sky.position.x=from[0];sky.position.z=from[2];scene.add(sky);
const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(room,.105).texture;scene.environmentIntensity=.37;room.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight('#d4e8fc','#816447',.89));
const sun=new T.DirectionalLight('#ffe0b6',2.24);sun.position.set(-24,19,-18);sun.target.position.set(2,0,1);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-34,right:34,bottom:-37,top:37,near:.3,far:90});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.023;sun.shadow.bias=-.00013;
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
const sand=grain('#a4a18a',['#c5b89f','#746e62','#b6ac8d','#5e594c'],[13,13]);
const paving=grain('#737d79',['#9f9e8a','#53635d','#aca88b','#53594f'],[12,14]);
const inside=grain('#966e46',['#b3915e','#654b36','#bf985e','#856440'],[2.7,12]);
const aabb=o=>new T.Box3().setFromObject(o,true);
function add(o,x,y,z,angle=0,s=1){
 o.position.set(x,y,z);o.rotation.y=angle;o.scale.setScalar(s);o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});
 scene.add(o);return o;
}
function ray(from,dir,objs,far=11){return new T.Raycaster(V(...from),V(...dir),0,far).intersectObjects(objs,true)[0]}
async function main(){
 const [proof,ip,wall,inlay,board,sign,rack,tree]=await Promise.all([
 read('w5a-launch-channel-proof.json'),read('w5a-launch-channel-inlay.json'),
 f(donor+'wsc-kit-003-d7-launch-wall.glb'),f(donor+'w5a-channel-release-inlays.glb'),f(donor+'wsc-prop-032-hoverboard.glb'),
 f('./wsc-prop-135-glintline-entry-marker.glb'),f('./wsc-prop-136-glintline-board-rack.glb'),
 f(donor+'wsc-prop-012-deciduous-tree-far.glb'),
 ]);
 const O=proof.guide.origin;
 if(O.join()!=='-220,0,142.5'||proof.floor.size.join()!=='8,0.021,45'||ip.mount.join()!==O.join()||ip.collider!==false)throw Error('Authored scene no longer matches the stage');
 const world=(x,y,z)=>[x-O[0],y-O[1],z-O[2]];
 const walls=proof.rows.map(row=>add(wall.clone(true),...world(row.x,row.y,row.z),row.yaw));
 const finished=new WeakSet();
 for(const w of walls)w.traverse(o=>{
  if(!o.isMesh||!o.material.name.includes('orange')||finished.has(o.material))return;
  const m=o.material;finished.add(m);
  m.onBeforeCompile=s=>{
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 D7Local;').replace('#include <begin_vertex>','#include <begin_vertex>\nD7Local=position;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 D7Local;float hD7(vec2 p){return fract(sin(dot(p,vec2(75.39,173.71)))*43948.126);}
   float nD7(vec2 x){vec2 a=floor(x),q=fract(x);q=q*q*(3.-2.*q);return mix(mix(hD7(a),hD7(a+vec2(1,0)),q.x),mix(hD7(a+vec2(0,1)),hD7(a+1.),q.x),q.y);}
   `).replace('#include <color_fragment>',`#include <color_fragment>
   vec2 t=D7Local.xz;float rolling=nD7(t*vec2(1.4,.46))*.21+nD7(t*vec2(4.8,16.5))*.105;
   float grit=nD7(t*66.);
   float sole=1.-smoothstep(.32,1.65,D7Local.y);
   diffuseColor.rgb*=vec3(1.00,.89,.79)*(.63+rolling+.085*grit-.095*sole);`);
  };
 });
 add(inlay,0,0,0);
 inlay.traverse(o=>{if(o.isMesh)o.castShadow=false});
 const floor=box(scene,inside,...world(...proof.floor.center),...proof.floor.size);
 const platform=box(scene,paving,0,-.19,0,61,.38,73),outer=box(scene,sand,0,-.285,0,185,.12,156);
 for(const o of [floor,platform,outer])o.receiveShadow=true;
 const fixtureSign=add(sign,6.95,0,-25.95,Math.PI+.06),rest=add(rack,9.48,0,-26.46,Math.PI-.13);
 // Archived board examples sit in the external card rack; they never occupy the tested floor.
 for(const [i,x] of [.325,.785].entries()){
  const b=board.clone(true);b.position.set(x,.731,-.078);b.rotation.set(1.45,0,.045*(i?1:-1));rest.add(b);
  b.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
 }
 const landscape=new T.Group();scene.add(landscape);
 const dark=mat('#455e56',.88),taupe=mat('#8e8b70',.93),ivory=mat('#aaa08b',.88);
 const moss=['#727950','#868650','#495541','#9a8e58'].map(c=>mat(c,.94));
 const edging=mat('#837c65',.87),bands=[mat('#cc925a',.84),mat('#6f9890',.83)];
 for(const [n,x,z,w,d] of [[0,8.15,-26.42,6.95,4.2],[1,-10.95,-27.1,5.7,3.8],[2,17.0,6.40,4.7,28.6],[3,-17,4.5,4.2,26]]){
  for(let u=0;u<Math.ceil(w/.8);u++)for(let v=0;v<Math.ceil(d/.66);v++){
   const W=.8,D=.66,X=x-w*.5+(u+.5)*W,Z=z-d*.5+(v+.5)*D;
   const c=(u===0||v===0||u===Math.ceil(w/.8)-1||v===Math.ceil(d/.66)-1)?edging:[taupe,ivory,dark,taupe,ivory][Math.floor(seed(n*64+u*11+v*31)*5)];
   box(landscape,c,X,.009+seed(u*45+v*53)*.002,Z,W-.022,.019,D-.020);
   if(n===0&&v===0&&u>=2&&u<8)box(landscape,bands[u%2],X,.0205,Z,.62,.003,.44);
  }
 }
 const wet=mat('#776f5b',.96);
 for(let i=0;i<131;i++){
  const side=i%2?-1:1,x=side*(15.5+seed(i*47+7)*9),z=seed(i*53+45)*61-30;
  const k=seed(i*7+45);
  if(Math.abs(z+26)<4&&Math.abs(x)<15.9)continue;
  const o=mesh(landscape,new T.IcosahedronGeometry(1,i%5===0?1:0),i%3?moss[i%4]:wet,x,k*.13+.003,z);
  o.scale.set(.13+k*.51,.038+k*.335,.17+k*.39);o.rotation.y=i*2.399;
 }
 scene.remove(landscape);const outside=batch(landscape);scene.add(outside);
 // Park context remains well beyond the lips and the floor. Tree positions are illustrative.
 for(const [x,z,d,q] of [[-23,27,1.22,.9],[-18,34,.8,-.1],[23,25,1.06,.38],[19,33,.92,.53],[22,-1,.85,1.13],[-24,0,.95,.28],[-23,-25,1.06,2.1],[23,-31,.84,.30]])add(tree.clone(true),x,-.003,z,q,d);
 for(let i=0;i<25;i++){
  const x=-37+i*3.15+seed(i*94+74)*1.68,z=34+seed(i*39+88)*13.4;
  add(tree.clone(true),x,-.008,z,seed(i*53)*6.28,.42+seed(i*48)*.85);
 }
 const distant=new T.Group();
 for(let i=0;i<17;i++){
  const o=mesh(distant,new T.IcosahedronGeometry(1,2),moss[i%4],-79+i*10,-2.6,52+seed(i*45)*17);
  o.scale.set(14+seed(i*15)*15,4+seed(i*62)*8,11+seed(i*19)*15);
 }
 scene.add(batch(distant));
 scene.updateMatrixWorld(true);
 const solids=[fixtureSign,rest,outside];
 for(const o of [fixtureSign,rest]){
  const b=aabb(o);if(b.max.z>-23.25||b.min.y<-.012)throw Error('Fixture overlaps launch area: '+JSON.stringify(b));
 }
 const witness=[floor,platform,...walls],withDressing=[...witness,...solids];
 const kept={floor:0,wall:0,cues:0,entrySections:0};
 for(let j=0;j<91;j++){
  const z=-22.35+j*(44.7/90);
  for(let i=0;i<9;i++){
   const x=-3.8+i*.95, a=ray([x,8,z],[0,-1,0],withDressing);
   if(!a||a.object!==floor||Math.abs(a.point.y-proof.floor.top)>1e-6)throw Error('Original floor mismatch '+[x,z]);kept.floor++;
  }
  for(const sign of [-1,1])for(const dx of [.4,1.125,2.37,3.95,5.6,7.4,8.45]){
   const x=sign*(4+dx),a=ray([x,8,z],[0,-1,0],witness),b=ray([x,8,z],[0,-1,0],withDressing);
   if(!a||!b||a.object!==b.object||a.object===platform||Math.abs(a.point.y-b.point.y)>1e-6)throw Error('Original wall mismatch '+[x,z]);kept.wall++;
  }
 }
 for(const sign of [-1,1])for(let j=-6;j<=6;j++)for(const [dx,h] of [[-.2,.25],[.02,-.25],[-.61,0]]){
  const a=ray([sign*(2+dx),.26,j*3.4+h],[0,-1,0],[inlay],.28);
  if(!a||Math.abs(a.point.y-proof.floor.top-ip.max_above_floor_m)>1e-6)throw Error('Exact contact cue mismatch');
  kept.cues++;
 }
 for(let i=0;i<17;i++)for(const y of [.20,.70,1.20,1.75,2.35]){
  if(ray([-3.72+i*.465,y,-32],[0,0,1],solids,10.5))throw Error('Central apron blocked');kept.entrySections++;
 }
 renderer.render(scene,camera);
 window.glintProof=()=>({view,exactOrigin:O,exactWalls:proof.rows,exactFloor:proof.floor,kept,fixtures:[fixtureSign,rest].map(o=>({center:o.position.toArray(),bounds:[aabb(o).min.toArray(),aabb(o).max.toArray()]})),triangles:renderer.info.render.triangles});
 document.documentElement.dataset.ready='true';
}
main().catch(e=>{document.querySelector('#error').textContent=e.message;console.error(e)});
