import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
import {start,north,south,finish,span,center,axis,across,angle,at,ribbon} from './kit.mjs';
import {station,origin,rock,grass} from '../aldersill-way/kit.mjs';
const V=(...p)=>new T.Vector3(...p),W=(p)=>p.clone().add(V(...origin));
const loader=new GLTFLoader(),load=url=>loader.loadAsync(url).then(r=>r.scene);
const scene=new T.Scene();
scene.background=new T.Color('#b4bfaf');scene.fog=new T.FogExp2('#adc7b9',.0074);
const view=new URLSearchParams(location.search).get('view')||'stream',portrait=innerWidth/innerHeight<.7;
const poses={
 stream:portrait?[[-166.45,2.12,86.20],[-180.4,1.31,87.11],60]:[[-167.8,2.1,84.3],[-179.15,1.55,87.35],52],
 deck:portrait?[[-176.8,3.48,75.9],[-182.05,2.81,98.1],62]:[[-174.9,3.75,74.46],[-182.75,2.45,98.2],46],
 park:portrait?[[-183.1,2.35,105.2],[-184.8,1.8,114.8],58]:[[-178.2,2.35,105.8],[-188.65,1.85,114.1],53]
};
const initialPose=poses[view];
const camera=new T.PerspectiveCamera(initialPose[2],innerWidth/innerHeight,.095,368);
camera.position.set(...initialPose[0]);camera.lookAt(...initialPose[1]);
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(innerWidth,innerHeight);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.13;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
document.body.append(renderer.domElement);
const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(room,.06).texture;scene.environmentIntensity=.27;room.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight('#d7e5de','#80705a',1.05));
const sun=new T.DirectionalLight('#ffdaa6',2.56);
sun.position.set(-182,40,50);sun.target.position.set(-185,0,102);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-48,right:48,top:43,bottom:-43,far:116,near:.2});
sun.shadow.mapSize.set(3072,3072);sun.shadow.normalBias=.034;sun.shadow.bias=-.00012;
scene.add(sun,sun.target);
const back=new T.DirectionalLight('#c0e0de',.45);back.position.set(-79,15,80);scene.add(back);
const sky=new T.Mesh(new T.SphereGeometry(339,38,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 p;
 float h(vec2 p){return fract(sin(dot(p,vec2(157.1,391.2)))*43758.5453);}
 float n(vec2 p){vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(q),h(q+vec2(1,0)),f.x),mix(h(q+vec2(0,1)),h(q+1.),f.x),f.y);}
 void main(){vec3 d=normalize(p);float k=max(d.y,0.);
 vec3 base=mix(vec3(.68,.708,.575),vec3(.18,.37,.49),smoothstep(0.,.72,sqrt(k)));
 vec2 v=d.xz/(k+.14)*1.7;float f=.45*n(v)+.3*n(v*2.1)+.16*n(v*4.2)+.09*n(v*9.5);
 base=mix(base,vec3(.81,.759,.62),smoothstep(.46,.74,f)*smoothstep(.01,.16,k)*.74);
 gl_FragColor=vec4(base,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.position.set(initialPose[0][0],0,initialPose[0][2]);sky.renderOrder=-100;scene.add(sky);

const worldPath=[...Array.from({length:115},(_,i)=>at(0,i/114).p),...Array.from({length:70},(_,i)=>north.clone().lerp(south,i/69)),...Array.from({length:136},(_,i)=>at(1,i/135).p)];
for(let i=0;i<=34;i++)worldPath.push(W(station(.69+i/34*.31).p));
const creek=x=>87+2.8*Math.sin((x+181)*.064)+.82*Math.sin((x+179)*.24);
const waterY=-.31;
function grade(x,z){
 let d=Infinity,joint;
 for(const q of worldPath){const s=(q.x-x)**2+(q.z-z)**2;if(s<d){d=s;joint=q;}}
 d=Math.sqrt(d);const edge=Math.max(0,Math.min(1,(d-2.1)/9));
 const valley=Math.abs(z-creek(x));
 const cliff=Math.min(1,Math.max(0,(-x-182)/23))*Math.min(1,Math.max(0,(80-z)/17));
 const crest=cliff*(4+13*Math.sin((x+z)*.046)**4+3*Math.sin(x*.68+z*.27)**2)*edge;
 const roll=.56*Math.sin(.112*x+.096*z)+.64*Math.cos(z*.176-x*.097)+.23*Math.cos(x*.246+z*.31);
 let y=joint.y-.12+edge*(roll+.02)+crest,wet=0;
 if(valley<8.1){
  wet=Math.pow(1-Math.min(1,valley/8.1),.80);
  y=T.MathUtils.lerp(y,-.91+roll*.11,wet);
 }
 if(z>=113&&x< -197) y=T.MathUtils.lerp(y,-.032,Math.min(1,(z-113)/13)*Math.min(1,(-x-197)/12));
 if(z>=118&&Math.abs(x+191)<6)y=-.025;
 return {y,d,wet,crest};
}
function texture(base,list,n){
 const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d');
 ctx.fillStyle=base;ctx.fillRect(0,0,512,512);
 for(let i=0;i<16000;i++){
  const r=seed(i*19+6),x=seed(i*199+72)*512,y=seed(i*37+879)*512;
  ctx.fillStyle=list[i%list.length];ctx.globalAlpha=.12+.45*r;ctx.fillRect(x,y,.45+r*n,.40+r*1.91);
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t;
}
function terrain(){
 const g=new T.PlaneGeometry(145,122,188,170).rotateX(-Math.PI/2).translate(-190,0,98);
 const p=g.attributes.position,uv=g.attributes.uv,colors=[];
 const mud=new T.Color('#776b55'),bank=new T.Color('#8c866a');
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),{y,d,wet,crest}=grade(x,z);
  p.setY(i,y);uv.setXY(i,x*.43,z*.43);
  const col=grass[Math.floor(seed(i*393+42)*grass.length)].clone().lerp(bank,crest*.031).lerp(mud,Math.min(.75,wet*.94+Math.max(0,.39-d*.048)));
  colors.push(col.r,col.g,col.b);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
 const mesh0=mesh(scene,g,new T.MeshStandardMaterial({map:texture('#e2d9b9',['#a29b7b','#f4e7c6','#8d896b','#c5b999'],2.52),vertexColors:true,roughness:1}));mesh0.receiveShadow=true;
}
function stream(){
 const g=new T.PlaneGeometry(145,27,1,1).rotateX(-Math.PI/2).translate(-187,waterY,87);
 const water=new T.ShaderMaterial({
  vertexShader:'varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;
  void main(){
   float bend=87.+2.8*sin((v.x+181.)*.064)+.82*sin((v.x+179.)*.24);
   float phase=v.x*7.7+sin(v.y*2.35)*2.1+sin(v.x*.79+v.y*.6)*1.45;
   float ripple=sin(phase)*.52+sin(phase*1.87+v.y*.8)*.2+sin(v.x*2.8-v.y*3.16)*.28;
   float bank=abs(v.y-bend);
   float poolShading=.5+.5*sin(v.x*.42+v.y*.65+sin(v.x*.17));
   vec3 deep=mix(vec3(.031,.092,.075),vec3(.118,.229,.192),poolShading);
   vec3 shallows=vec3(.14,.215,.151);
   vec3 base=mix(deep,shallows,smoothstep(.8,4.9,bank)*.64)+ripple*vec3(.016,.028,.025);
   float shimmer=smoothstep(.58,.91,ripple)*smoothstep(.43,.93,poolShading);
   float strand=pow(.5+.5*sin(v.x*16.1+sin(v.y*11.9)*4.3),10.);
   vec3 glint=vec3(.49,.65,.55)*(shimmer*.31+strand*smoothstep(2.4,5.1,bank)*.035);
   gl_FragColor=vec4(base+glint,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 });
 mesh(scene,g,water);
}
function dressing(){
 const reed=new T.Group(),stones=new T.Group(),dots=new T.Group();
 const m=['#465d45','#687e50','#8b9657','#536f53','#879473'].map(color=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:1}));
 const clay=['#737b71','#657167','#787e72','#8b8979','#646860'].map(c=>mat(c,1));
 const color2=mat('#cbc184',.92);
 for(let i=0;i<540;i++){
  const x=-156-seed(i*79+241)*57,z=creek(x)+(seed(i*23+9)-.5)*16.5;
  const h=grade(x,z);if(h.d<2.9||h.y<waterY-.12)continue;
  const scale=.23+seed(i*91)*.85;
  if(i%5===0){
   rock(stones,clay[i%clay.length],x,h.y-.075,z,scale*.59,scale*.43,scale*.51,i*89+12);
  }
  if(h.wet<.12&&i%4!==0)continue;
  const v=[],ind=[];
  for(let blade=0;blade<5;blade++){
   const ang=seed(i*69+blade*35)*6.28,dx=Math.cos(ang),dz=Math.sin(ang),r=scale*(.4+.7*seed(i*47+blade*741));
   const xx=x+dx*.096,zz=z+dz*.096,k=v.length/3;
   v.push(xx-dz*.029,h.y-.05,zz+dx*.029,xx+dz*.029,h.y-.05,zz-dx*.029,xx+dx*.11+dz*.015,h.y+r*.61,zz+dz*.11-dx*.015,xx+dx*.11-dz*.015,h.y+r*.61,zz+dz*.11+dx*.015,xx+dx*.36,h.y+r*.92,zz+dz*.36);
   ind.push(k,k+1,k+2,k,k+2,k+3,k+3,k+2,k+4);
   if(i%9===0&&blade%3===0)rod(dots,color2,[xx+dx*.34,h.y+r*.885,zz+dz*.34],[xx+dx*.375,h.y+r*.97,zz+dz*.375],.022,.012,5);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ind);g.computeVertexNormals();mesh(reed,g,m[i%m.length]);
 }
 for(let i=0;i<245;i++){
  const x=-136-seed(i*65+87)*109,z=51+seed(i*79+589)*79;
  const h=grade(x,z);if(h.d<3.25||h.y<waterY)continue;
  const s=.18+seed(i*99+113)*.65+Math.min(2.4,h.crest*.29);
  rock(stones,clay[i%clay.length],x,h.y-.04,z,s,s*.68,s*.91,i*61+5533);
 }
 scene.add(batch(stones),batch(reed),batch(dots));
}
function plus(o,x,y,z,a=0,k=1,shadow=true){
 o.position.set(x,y,z);o.rotation.y=a;o.scale.setScalar(k);
 o.traverse(m=>{if(m.isMesh){m.castShadow=shadow;m.receiveShadow=true;}});
 scene.add(o);o.updateMatrixWorld(true);return o;
}
const e='../../public/assets/wildshard-art/';
const here=new URL('./',import.meta.url);
const old='../aldersill-way/';
const f=val=>+val.toFixed(5);
export async function mountCrossing(extend){
 const [park,oldTrail,b,m,o,p,atlas]=await Promise.all([
  load(new URL('w5a-launch-pinned.glb',here).href),load(old+'wsc-module-085-aldersill-trail.glb'),load(new URL('wsc-module-086-aldersill-footbridge.glb',here).href),
  load(new URL('wsc-prop-141-hover-park-milepost.glb',here).href),load(e+'wsc-prop-012-deciduous-tree-far.glb'),
  load(e+'wsc-prop-046-conifer-tree-far.glb'),
  fetch('../../project/layouts/wsc-scene-009-round5-atlas.json').then(r=>r.json())
 ]);
 const bounds=atlas.surface.zones['11'].geometry;
 if(bounds.join()!==[-234,-100,112,234].join())throw Error('Hover Park layout changed');
 plus(park,0,0,0);plus(oldTrail,...origin);
 const roadmat=new T.MeshStandardMaterial({vertexColors:true,roughness:.97,map:texture('#d2c5a7',['#908373','#e6d5b3','#c5b79b','#a5a08b'],3.17)});
 const before=oldTrail.getObjectByName('Continuous_foot_surface');
 if(!before)throw Error('Prior trail floor missing');
 before.material.map=roadmat.map;
 const a=[0,1].map(i=>{const r=mesh(scene,ribbon(i),roadmat);r.receiveShadow=true;return r;});
 const bridge=plus(b,...center.toArray(),angle);
 const behind=at(1,.79),post=behind.p.clone().addScaledVector(behind.n,4.17);
 plus(m,post.x,grade(post.x,post.z).y,post.z,Math.PI+.17);
 terrain();stream();dressing();
 const grove=[
  [-172,61,.88],[-170,68,1.16],[-186,75,1.12],[-191,72,1.22],[-194.7,90,.87],
  [-187,101,1.07],[-170,106,.95],[-181,117,.88],[-205,117,1.08],
  [-169,118,1.1],[-175,122,.97],[-167,94,1.09],[-205,96,1.10],[-201,83,1.0]
 ];
 for(const [i,[x,z,sz]] of grove.entries()){
  const q=grade(x,z);if(q.d>3.8)plus((i%4===2?p:o).clone(true),x,q.y-.09,z,i*2.399,sz);
 }
 for(let i=0;i<86;i++){
  const x=-155-seed(i*49+13)*100,z=54+seed(i*79+99)*71;
  const q=grade(x,z);
  if(q.d<7.9||q.y<waterY+.42||z>112&&x< -194||x> -171&&z>76&&z<93)continue;
  plus((i%4?p:o).clone(true),x,q.y-.08,z,seed(i*167)*6.28,.68+seed(i*55)*.69,i<22);
 }
 // Short flattened gravel forecourt ends at atlas Park north boundary region (not a launch-lane claim).
 const fore=mesh(scene,new T.CircleGeometry(5.72,54).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:'#8c846d',map:roadmat.map,roughness:1}),-192,.018,121.19);
 fore.scale.set(1.08,1,.88);fore.receiveShadow=true;
 scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(),down=V(0,-1,0);
 const hit=(q,...o)=>{ray.set(q.clone().add(V(0,2.9,0)),down);ray.far=5.5;return ray.intersectObjects(o,true)[0]?.point.y;};
 const floor=[],seams=[],gaps=[],boundarySamples=[];
 for(let i=1;i<91;i++){
  const t=i/91,p=north.clone().lerp(south,t);
  for(const u of [-2.04,-1.36,-.68,0,.68,1.36,2.04]){
   const v=p.clone().addScaledVector(across,u);const y=hit(v,bridge);floor.push(y);
   if(y!==undefined)gaps.push(v.y-y);
   for(const n of [0,1]){
    const s=at(n,t);floor.push(hit(s.p.clone().addScaledVector(s.n,u),a[n]));
   }
  }
 }
 const last=station(1),first=at(0,0);
 for(let i=-10;i<=10;i++){
  const side=i*.211;
  const l=start.clone().addScaledVector(last.n,side),n=north.clone().addScaledVector(across,side),s=south.clone().addScaledVector(across,side);
  for(const [q,dir,lmesh,rmesh] of [[l,first.t,before,a[0]],[n,axis,a[0],bridge],[s,axis,bridge,a[1]]]){
   const yp=hit(q.clone().addScaledVector(dir,-.016),lmesh),yn=hit(q.clone().addScaledVector(dir,.016),rmesh);
   if(!Number.isFinite(yp)||!Number.isFinite(yn))throw Error('Shared joint missing floor at '+q.toArray()+' heights '+yp+', '+yn);
   seams.push(Math.abs(yp-yn));
  }
 }
 for(let i=0;i<=100;i++){const q=at(1,i/100).p;if(q.z>=bounds[2])boundarySamples.push(q);}
 const proof={view,sampleCount:floor.length,floorHits:floor.filter(Number.isFinite).length,seamHits:seams.length,
   maxSeamLip_mm:f(Math.max(...seams)*1000),maxDeckGroove_mm:f(Math.max(...gaps)*1000),span_m:f(span),clear_width_m:4.60,
   threshold:bounds[2],start:start.toArray(),finish:finish.toArray(),lastInsidePark:boundarySamples.at(-1)?.toArray(),
   routeLength_m:f([0,1].reduce((sum,which)=>sum+Array.from({length:180},(_,i)=>at(which,i/180).p.distanceTo(at(which,(i+1)/180).p)).reduce((s,v)=>s+v,0),span)),
   archivedLaunchBounds:new T.Box3().setFromObject(park,true).getSize(V(0,0,0)).toArray()};
 if(proof.floorHits!==proof.sampleCount||proof.seamHits!==63||proof.maxSeamLip_mm>18||!proof.lastInsidePark||Math.abs(proof.archivedLaunchBounds[2]-45)>.28)throw Error(JSON.stringify(proof));
 if(extend)await extend({scene,camera,renderer,grade,creek,waterY,view,portrait,sun,back,sky,plus,bridge,at,north,south,across,proof});
 renderer.render(scene,camera);window.crossingProof=()=>proof;document.documentElement.dataset.ready='true';
}
if(!document.documentElement.hasAttribute('data-crossing-manual'))mountCrossing().catch(e=>{document.querySelector('#error').textContent=e.stack;console.error(e);});
