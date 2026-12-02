import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,pipe,rod,flue,flight,stair,seed} from './kit.mjs';
import {stageCauseway} from './causeway.mjs';
import {mount,crowns,signalMast,signalLamp} from './skyline.mjs';
const options=new URLSearchParams(location.search);

const scene=new T.Scene(),camera=new T.PerspectiveCamera(62,1,.026,100);
scene.background=new T.Color('#84a9bc');scene.fog=new T.Fog('#a8b3b8',30,69);
const r=new T.WebGLRenderer({antialias:true});r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.13;
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(r.domElement);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);
scene.environment=pm.fromScene(env,.11).texture;scene.environmentIntensity=.43;env.dispose();pm.dispose();
const sun=new T.DirectionalLight('#ffcca4',2.81);
sun.position.set(-11,16,10);sun.target.position.set(-1,2,-3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-24,right:24,top:17,bottom:-17,near:.5,far:48});
sun.shadow.normalBias=.029;scene.add(sun,sun.target,new T.HemisphereLight('#b0d6f6','#b7836a',.86));
// Frozen weather gradient and soft fair-weather cloud shapes in world space; no image dependency.
const sky=new T.Mesh(new T.SphereGeometry(71,40,22),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,fog:false,uniforms:{
  horizon:{value:new T.Color('#d2ddd6')},zenith:{value:new T.Color('#628eac')},cloud:{value:new T.Color('#f5eadc')}
 },
 vertexShader:`varying vec3 vSky;void main(){vSky=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
 fragmentShader:`uniform vec3 horizon,zenith,cloud;varying vec3 vSky;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.0-2.0*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
 void main(){vec3 d=normalize(vSky);float h=max(d.y,0.0);
 vec3 base=mix(horizon,zenith,pow(clamp(h*2.45,0.0,1.0),0.50));
 vec2 p=(d.xz/(0.16+h))*vec2(1.54,0.78)+vec2(4.90,10.15);
 float q=0.57*n(p)+0.27*n(p*2.1)+0.11*n(p*4.18)+0.05*n(p*8.42);
 float mask=smoothstep(0.56,0.72,q)*smoothstep(0.018,0.215,h)*0.71;
 gl_FragColor=vec4(mix(base,cloud,mask),1.0);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
}));sky.renderOrder=-100;scene.add(sky);

const masonry=new T.Group(), under=new T.Group(), ground=new T.Group();
const iron=mat('#343f43',.65,.56), shale=mat('#313c42',.79,.36), copper=mat('#9c663e',.61,.56), weather=mat('#8b7658',.82,.39);
const brick=['#9b553a','#9b6249','#a66849','#88513c','#a77553'].map(n=>mat(n,.88));
const mortar=mat('#7d6352',.93), cap=mat('#9e8266',.88), lime=mat('#b28c66',.91), dark=mat('#72554b',.88);
const gravel=['#8c6454','#94715e','#8a6655','#a27b65','#916859','#a5836d','#997965','#786359'].map(n=>mat(n,.96));
function place(o,x,y,z,a=0,scale=1,parent=scene){
 const v=o.clone(true);v.position.set(x,y,z);v.rotation.y=a;v.scale.setScalar(scale);
 v.traverse(s=>{if(s.isMesh){s.castShadow=s.receiveShadow=true}});parent.add(v);return v;
}
function b(g,m,x,y,z,w,h,d){
 const o=box(g,m,x,y,z,w,h,d),a=o.geometry.attributes;
 for(let j=0;j<a.uv.count;j++){
  const X=x+a.position.getX(j),Y=y+a.position.getY(j),Z=z+a.position.getZ(j);
  a.uv.setXY(j,(Math.abs(a.normal.getX(j))>.5?Z:X)*.39,(Math.abs(a.normal.getY(j))>.5?Z:Y)*.39);
 }
 return o;
}
const c=document.createElement('canvas');c.width=c.height=512;
const ctx=c.getContext('2d');ctx.fillStyle='#c4b6a8';ctx.fillRect(0,0,512,512);
for(let i=0;i<21400;i++){
 const v=seed(i*389);ctx.globalAlpha=.03+.28*v;ctx.fillStyle=i%3?'#554239':'#f4e6d7';
 ctx.fillRect(seed(i*63+21)*512,seed(i*139+18)*512,.44+v*5,.35+v*2.2);
}
for(let i=0;i<295;i++){
 const v=seed(823*i);ctx.fillStyle=i%2?'#8f6f61':'#d3c7b8';ctx.globalAlpha=.045+.25*v;
 ctx.beginPath();ctx.ellipse(seed(i*923+7)*512,seed(i*616+19)*512,1.5+v*24,1+v*44,v*.50,0,6.29);ctx.fill();
}
const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8;
for(const m of [...brick,...gravel,mortar,cap,lime,dark]){
 m.map=m.bumpMap=tex;m.color.multiplyScalar(1.63);m.bumpScale=gravel.includes(m)?.017:.038;
}

b(under,mortar,0,-.095,1,70,.172,77);
for(let a=0;a<43;a++)for(let j=0;j<40;j++){
 const x=-16.431+j*.836+(a%2?.268:0),z=21.45-a*.836;
 const tile=b(ground,gravel[Math.floor(seed(a*7+j*23)*8)],x,-.034,z,.819,.068,.818);
 tile.rotation.y=(seed(a*43+j*23)-.5)*.006;
}
const soil=batch(under),paving=batch(ground);scene.add(soil,paving);
for(const s of [-1,1]){
 // Mortar backing stops outside the standing arch. Horizontal courses double as ironwork datum.
 b(masonry,mortar,s*4.62,2.14,-.89,4.91,4.29,1.48);
 for(let j=0;j<12;j++)for(let i=0;i<7;i++){
  const z=-.092+seed(j*9+i*12)*.016;
  const w=(i===0||i===6)&&j%2?.34:.64;
  const x=s*(2.30+i*.703+(j%2?.12:0));
  b(masonry,brick[Math.floor(seed(j*73+i*29+19*s)*5)],x,.18+j*.36,z,w,.335,.226);
 }
 for(const x of [s*2.61,s*6.86]){
  b(masonry,cap,x,.24,.121,.75,.47,.65);
  b(masonry,shale,x,2.01,.142,.44,3.86,.248);
  for(let j=0;j<10;j++){
   b(masonry,iron,x,.626+j*.332,.268,.49,.060,.062);
   if(j%3===0)rod(masonry,copper,[x,.73+j*.332,.263],[x,.73+j*.332,.323],.039,.039,9);
  }
 }
 b(masonry,cap,s*4.62,4.36,-.89,5.19,.221,1.79);
 b(masonry,copper,s*4.62,4.55,-.88,5.29,.16,1.91);
 pipe(masonry,copper,[[s*6.47,.14,.41],[s*6.47,1.13,.41],[s*6.22,1.55,.41],[s*5.88,1.63,.41],[s*5.88,2.47,.42],[s*5.88,3.72,.42],[s*5.83,4.57,-.41]],.12,34);
 for(const y of [.49,2.19,3.69])b(masonry,shale,s*(y<1?6.47:5.88),y,.34,.32,.055,.214);
 for(let i=0;i<5;i++){
  const x=s*(7.11+i*2.1),z=-1.91-i*.87;
  b(masonry,brick[i%5],x,1.27,z,2.14,2.55,3.90);
  b(masonry,cap,x,2.54,z,2.22,.19,4.10);
  for(let j=0;j<3;j++)b(masonry,shale,x+(j-1)*.46,2.01,z+1.97,.189,.42,.043);
 }
}
b(masonry,mortar,0,2.30,-2.91,14.18,4.6,3.0);
b(masonry,brick[3],0,4.44,-1.52,14.34,.24,2.75);
b(masonry,shale,0,4.71,-1.41,12.5,.34,2.6);
for(let j=0;j<25;j++){
 const x=-6.20+j*.52;
 b(masonry,j%3?copper:weather,x,4.79,-.22,.21,.21,.52).rotation.x=.17;
}
for(let p=0;p<=2;p++){
 const x=[-5.55,1.77,5.54][p],h=[2.22,3.44,2.57][p],z=[-1.44,-2.02,-1.84][p];
 rod(masonry,p===1?brick[3]:dark,[x,4.64,z],[x,4.64+h,z],.57,.49,18);
 for(let j=0;j<6;j++){
  const y=4.78+h*j/6;rod(masonry,j%3?shale:copper,[x,y,z],[x,y+.047,z],.583-j*.009,.580-j*.009,18);
 }
 place(flue(),x,4.64+h,z,p*.17,p===1?1.03:.82);
}
const loader=new GLTFLoader(),staged=[];
const names=['wsc-arch-007-training-vault-portal','wsc-prop-061-keyhole-banner','wsc-prop-062-vault-information-sign','wsc-prop-014-far-planting','wsc-prop-057-foundry-furnace','wsc-prop-012-deciduous-tree-far','wsc-prop-066-orange-cover-barrier'];
const [arch,banner,sign,plant,furnace,tree,barrier]=await Promise.all(names.map(async n=>(await loader.loadAsync('../../public/assets/wildshard-art/'+n+'.glb')).scene));
function fit(o,x,y,z,a,scale){
 const bb=new T.Box3().setFromObject(o,true);const out=place(o,x,y-bb.min.y*scale,z,a,scale);staged.push(out);return out;
}
const floorStair=place(stair(),0,0,0),archObj=place(arch,0,flight.landing,0);
fit(banner,-3.28,1.18,.46,0,.94);fit(banner,3.28,1.18,.46,0,.94);
fit(sign,-3.24,0,3.11,.22,.81);
fit(furnace,5.55,0,2.71,-.32,.89);
fit(barrier,6.92,0,6.23,-.14,.9);
fit(plant,-5.19,0,3.18,.27,1.12);fit(plant,-2.69,0,1.65,-.11,.73);
fit(plant,3.11,0,2.99,.31,.86);fit(plant,8.6,0,4.48,1.58,.91);
for(const [x,z,angle,scale] of [[-7.73,-1.4,.48,1.27],[7.6,-2.1,.38,1.16],[-10.3,2.5,2.18,1.42],[10.9,-5.2,.25,1.24]])fit(tree,x,0,z,angle,scale);

// Portal art only. The first layer is a clipped baked-looking filament wave, never used as a trigger.
const shield=new T.ShaderMaterial({depthWrite:false,transparent:true,side:T.DoubleSide,uniforms:{
 phase:{value:.827},cyan:{value:new T.Color('#4fedff')},deep:{value:new T.Color('#0b5f8c')},white:{value:new T.Color('#adfff0')}
},vertexShader:`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
fragmentShader:`varying vec2 vU;uniform float phase;uniform vec3 cyan,deep,white;
 void main(){
 vec2 p=2.0*vU-1.0;float a=atan(p.y,p.x);float rad=length(p);
 if(rad>1.0)discard;
 float cross1=sin(a*3.0+rad*24.0+sin(a*5.0+phase)*.8);
 float cross2=sin(a*8.0-rad*15.0+sin(a*4.0-phase)*1.25);
 float rim=pow(max(0.0,1.0-abs(rad-.931)*15.5),3.2);
 float fil=pow(max(0.0,sin((rad+.09*cross1+.039*cross2)*24.0-phase)),7.5);
 float fold=pow(max(0.0,sin(a*4.0+rad*23.0+phase*.30+1.5*cross2)),12.0)*smoothstep(.43,.95,rad);
 float plume=smoothstep(.24,.96,.58+.16*cross1+.11*cross2+.16*sin(a*9.0-rad*7.0));
 float sparks=pow(max(0.0,sin(a*33.0+rad*38.0)*cos(a*43.0-rad*47.0)),14.0)*smoothstep(.50,1.0,rad);
 vec3 color=mix(deep,cyan,.31+rim*.43+fil*.19+plume*.21)+white*(rim*.78+sparks*.65+fold*.20);
 float alpha=(.74+fil*.05+rim*.19)*(1.0-smoothstep(.967,1.0,rad));
 gl_FragColor=vec4(color,alpha);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
const arc=new T.Mesh(new T.PlaneGeometry(3.286,3.286),shield);arc.position.set(0,2.855,.145);scene.add(arc);
const throat=new T.PointLight('#4acdf6',13,5.5,2);throat.position.set(0,2.34,.93);scene.add(throat);
const side=new T.PointLight('#f8a356',20,5.7,2);side.position.set(5.50,.92,3.0);scene.add(side);
for(const s of [-1,1]){
 for(const z of [5.2,8.55,12.4]){
  const x=s*(1.91+Math.max(0,z-5.2)*.143);
  b(masonry,iron,x,.013,z,.58,.032,.247);
  for(let j=-2;j<=2;j++)b(masonry,weather,x+j*.090,.033,z,.039,.022,.185);
 }
}
// Put a silhouette above the approach without placing any tower in its local walking envelope.
const a0=[-8.6,5.24,1.4],a1=[0,6.8,-4.53],a2=[9,6.11,-9.27];
pipe(masonry,iron,[a0,a1,a2],.124,50);
for(const offset of [-.288,.288]){
 pipe(masonry,copper,[[a0[0],a0[1]+offset,a0[2]],[a1[0],a1[1]+offset,a1[2]],[a2[0],a2[1]+offset,a2[2]]],.059,44);
}
for(let j=0;j<14;j++){
 const t=j/13,x=-8.60+t*17.60,y=5.24+2.08*Math.sin(t*2.42),z=1.4-t*10.67;
 const cl=rod(masonry,iron,[x,y-.29,z],[x,y+.29,z],.038,.038,7);
 cl.rotation.z=.26;
}
for(let i=0;i<12;i++){
 const s=i%2?-1:1,x=s*(16+seed(i*31)*13),z=-11-i*.9,h=3+seed(i*3)*6;
 b(masonry,brick[i%5],x,h*.5,z,4.9,h,6.0);
 b(masonry,shale,x,h,z,5.14,.27,6.23);
 if(i%3===0)rod(masonry,shale,[x,h,z],[x,h+3.8,z],.57,.49,14);
}
for(let i=0;i<22;i++){
 const x=(seed(i*81+17)-.5)*12.9,z=.83+seed(i*19+51)*5.9;
 if(Math.abs(x)<2.17)continue;
 const f=b(masonry,gravel[i%7],x,.022,z,.09+seed(i*13)*.13,.046,.034+seed(i*38)*.09);f.rotation.y=seed(i*17)*6.28;
}
const built=batch(masonry);scene.add(built);
const causeway=options.has('route')?await stageCauseway({scene,loader,place,brick,mortar,texture:tex}):null;
const newKit=options.has('skyline')?[place(signalMast(),...mount),place(signalLamp(),...mount)]:null;
scene.updateMatrixWorld(true);
const signalTargets=crowns.map(([x,y,z])=>new T.Vector3(x+mount[0]+.019,y+mount[1],z+mount[2]+.105));
const signals=(from)=>{
 const ray=new T.Raycaster(),fixtures=[built,...staged, ...(causeway?.roots??[]),...newKit];
 return signalTargets.map(t=>{
  const eye=new T.Vector3(...from),d=t.clone().sub(eye);ray.set(eye,d.clone().normalize());ray.far=d.length();
  const blocker=ray.intersectObjects(fixtures,true)[0];
  return {distance:+d.length().toFixed(3),clear:!!blocker?.object.material.emissiveIntensity && blocker.object.material.emissiveIntensity===.74,hit: blocker?.object.material.color.getHexString()??null};
 });
};
const mountProof=()=>{
 const ray=new T.Raycaster(),landing=[];
 for(const x of [-.40,0,.40])for(const z of [-.32,0,.32]){
  ray.set(new T.Vector3(mount[0]+x,mount[1]+.03,mount[2]+z),new T.Vector3(0,-1,0));ray.far=.15;
  landing.push(ray.intersectObject(built,true)[0]?.point.y??null);
 }
 const full=new T.Box3().setFromObject(newKit[0],true).union(new T.Box3().setFromObject(newKit[1],true));
 return {mount,footSupport:landing,top:+full.max.y.toFixed(3),bounds:full.getSize(new T.Vector3()).toArray().map(n=>+n.toFixed(3))};
};


const q=new T.Raycaster(),down=new T.Vector3(0,-1,0);
let floor=0,total=0;
for(let j=0;j<48;j++)for(let i=-5;i<=5;i++){
 q.set(new T.Vector3(i*.23,1.26,3.31+j*.24),down);
 const first=q.intersectObjects([soil,paving],true)[0];total++;if(first&&first.point.y>=-.012&&first.point.y<.012)floor++;
}
const treads=[];
for(let j=0;j<flight.steps;j++){
 const z=.50+(j+.5)*flight.run;
 q.set(new T.Vector3(.30,2.00,z),down);
 treads.push(q.intersectObject(floorStair,true)[0]?.point.y??null);
}
let apertureHits=0;
for(let i=-4;i<=4;i++)for(let j=0;j<=10;j++){
 q.set(new T.Vector3(i*.19,flight.landing+.13+j*.251,2.6),new T.Vector3(0,0,-1));q.far=3.35;
 if(q.intersectObject(archObj,true).length)apertureHits++;
}
const bounds=new T.Box3().setFromObject(archObj,true);
const views={
 'signal-route':{from:[-.60,1.74,17.42],to:[1.61,4.65,-1.06]},
 'signal-step':{from:[-.52,1.74,10.18],to:[1.20,4.52,-.45]},
 'signal-detail':{from:[4.72,7.13,2.74],to:[4.01,7.27,-3.05]},
 arrival:{from:[.44,1.78,9.17],to:[.01,3.05,.08]},
 threshold:{from:[-3.78,2.04,6.72],to:[-.24,2.82,.24]},
 flue:{from:[5.31,5.83,4.93],to:[2.09,6.30,-1.81]},
 bay:{from:[3.28,1.73,30.4],to:[-.30,1.73,37.65]},
 lane:{from:[-.38,1.73,24.9],to:[.06,2.31,2.1]},
 overview:{from:[17.5,25.4,34.7],to:[-.10,1.15,19.0]}
};
const view=options.get('view')??(causeway?'walk':'arrival'),preset=views[view]??views.arrival;
const still=options.has('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
let routeT=0;
const routeEffect=causeway?(()=>{
 const {path,routeBase,roots,bay,mouth,localToWorld,layout}=causeway;
 const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),floorMeshes=[soil,paving,routeBase];
 const fixtures=[...roots,...staged,built,floorStair,archObj,...(newKit??[])];
 let samples=0,supports=0,clearanceSamples=0,obstacles=0,min=Infinity,max=-Infinity;
 const sides=[-.99,-.66,-.33,0,.33,.66,.99],heights=[.27,.93,1.72];
 for(let i=0;i<=80;i++){
  const t=i/80,p=path.getPointAt(t),wb=path.getTangentAt(t),lateral=new T.Vector3(-wb.z,0,wb.x).normalize();
  for(const a of sides){
   const point=p.clone().addScaledVector(lateral,a);point.y=2.12;
   ray.set(point,down);ray.far=3;
   const h=ray.intersectObjects(floorMeshes,true)[0];samples++;
   if(h&&Math.abs(h.point.y)<.02){supports++;min=Math.min(min,h.point.y);max=Math.max(max,h.point.y);}
  }
  for(const y of heights){
   const a=p.clone().addScaledVector(lateral,-1.05);
   ray.set(a.setY(y),lateral);ray.far=2.10;
   clearanceSamples++;if(ray.intersectObjects(fixtures,true).length)obstacles++;
  }
 }
 const frameXY=localToWorld(bay);
 return {markerDistance:causeway.markerDistance,routeLength:path.getLength(),floorSamples:samples,supports,clearanceSamples,obstacles,minFloor:min,maxFloor:max,
  surfaceArch:layout.arch_x_z,coverBay:frameXY,coverBayYaw:causeway.yaw+causeway.angle,mouthWorld:localToWorld(mouth),endWorld:localToWorld(path.getPointAt(1))};
})():null;
let ui;
if(causeway&&view==='walk'&&!options.has('still')){
 ui=document.createElement('section');ui.className='route-ui';ui.setAttribute('aria-label','Local art preview controls');
 const heading=document.createElement('strong');heading.textContent='SLAG CAUSEWAY';
 const caption=document.createElement('label');caption.textContent='Cover bay to Vault steps';
 const slider=document.createElement('input');slider.type='range';slider.min='0';slider.max='100';slider.value='0';slider.id='route-position';
 caption.htmlFor=slider.id;
 slider.addEventListener('input',()=>window.routeSeek(Number(slider.value)/100));
 ui.append(heading,caption,slider);document.body.append(ui);
}
function render(){
 camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect<.60?(view==='arrival'?67:70):62;
 let shot=camera.aspect<.60&&view==='threshold'?{from:[-3.18,1.98,7.57],to:[-.29,2.72,.38]}:preset;
 if(causeway&&view==='walk'){
  const p=causeway.path.getPointAt(routeT),t=causeway.path.getTangentAt(routeT);
  shot={from:[p.x,1.71,p.z],to:[p.x+t.x*4,1.91+routeT*.67,p.z+t.z*4]};
 }
 if(causeway&&view==='overview'&&camera.aspect<.60){
  shot={from:[15.2,31.40,39.1],to:[0,1.14,19.8]};
 }
 camera.updateProjectionMatrix();camera.position.set(...shot.from);camera.lookAt(...shot.to);
 r.setSize(innerWidth,innerHeight);r.render(scene,camera);
}
window.routeSeek=value=>{
 if(!causeway||typeof value!=='number'||!Number.isFinite(value))return;
 routeT=Math.min(1,Math.max(0,value));if(ui)ui.querySelector('input').value=String(Math.round(routeT*100));render();
};
window.addEventListener('resize',render);render();
if(!still)r.setAnimationLoop(t=>{
 shield.uniforms.phase.value=.827+t*.00093;
 r.render(scene,camera);
});
window.galleryProof=()=>({view,still,visualPhase:shield.uniforms.phase.value,total,floor,treads,apertureHits,apertureSamples:99,archSurfaceXZ:[224,-122],archSill:archObj.position.y,
 archBounds:bounds.getSize(new T.Vector3()).toArray(),draws:r.info.render.calls,triangles:r.info.render.triangles,route:routeEffect,routeT,camera:camera.position.toArray(),skyline:newKit?{...mountProof(),sightlines:signals(camera.position.toArray()),frame:signalTargets.map(p=>p.clone().project(camera).toArray())}:null});
document.documentElement.dataset.ready='true';
