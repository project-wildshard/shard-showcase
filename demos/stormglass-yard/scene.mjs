import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {batch,box,mat,rod} from '../park-gate-verge/kit.mjs';
import {serviceLamp,drain,random as q} from './fixtures.mjs';
import {rainprintWater,footprint} from './rainprint.mjs';
const opts=new URLSearchParams(location.search),rainprint=opts.has('rainprint'),rawTime=Number(opts.get('t'));
const pinned=opts.has('t')&&Number.isFinite(rawTime),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const frameTime=pinned?Math.max(0,Math.min(300,rawTime)):.90;

const scene=new T.Scene(),camera=new T.PerspectiveCamera(55,1,.04,260);
scene.background=new T.Color('#222c45');scene.fog=new T.FogExp2('#525a72',.0105);
const renderer=new T.WebGLRenderer({antialias:true});renderer.toneMapping=T.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.21;renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));
document.body.append(renderer.domElement);
const room=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer);
scene.environment=pm.fromScene(room,.1).texture;scene.environmentIntensity=.30;room.dispose();pm.dispose();
const sky=new T.Mesh(new T.SphereGeometry(195,44,22),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 P;void main(){P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 P;
 float h(vec2 a){return fract(sin(dot(a,vec2(71.31,197.37)))*43119.17);}
 float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 d=normalize(P);float y=max(d.y,0.);
 vec2 uv=vec2(d.x*.9+d.z*.43,d.z*.9-d.x*.43)/(y+.27);
 float c=n(uv*2.55)*.58+n(uv*5.4)*.26+n(uv*12.4)*.11+n(uv*25.7)*.05;
 vec3 horizon=mix(vec3(.23,.26,.39),vec3(.57,.32,.25),pow(max(0.,dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(.86,0.,.52)))),7.));
 vec3 shade=mix(horizon,vec3(.075,.102,.155),smoothstep(0.,.53,y));
 shade*=1.17-.67*smoothstep(.40,.72,c)*smoothstep(.00,.10,y);shade+=vec3(.09,.08,.102)*(1.-smoothstep(.32,.43,c))*sin(min(1.,y)*3.14159);
 gl_FragColor=vec4(shade,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;scene.add(sky);
scene.add(new T.HemisphereLight('#b7ccff','#7c564b',1.06));
const dawn=new T.DirectionalLight('#ecab81',1.14);dawn.position.set(36,17,27);scene.add(dawn);
const fill=new T.DirectionalLight('#91aee4',1.32);fill.position.set(-25,22,-14);scene.add(fill);

const [ox,oz]=[179,66],local=(x,y,z)=>[x-ox,y,z-oz];
const g=new T.Group();
const coal=mat('#31383e',.81,.27),ash=mat('#4c4d50',.88),sheet=mat('#51595d',.68,.55),rust=mat('#845141',.66,.42),
  grout=mat('#303536',.93),tan=mat('#938372',.89),ochre=mat('#ba803c',.76,.18),wire=mat('#232832',.65,.52),copper=mat('#916247',.51,.60);
const brickcolors=['#555055','#665a59','#595558','#4c4a50','#77706d'].map(c=>mat(c,.87));
const floorColors=['#7d7e83','#35363c','#1d252c','#a09786'];
function canvasMap(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=768;
 const c=canvas.getContext('2d');c.fillStyle='#61636b';c.fillRect(0,0,768,768);
 for(let j=0;j<420;j++){
  c.globalAlpha=.047+q(j*79)*.095;c.fillStyle=floorColors[j%4];
  c.beginPath();c.ellipse(q(j*37)*768,q(j*61)*768,8+q(j*13)*69,4+q(j*17)*44,q(j*11)*6.28,0,6.29);c.fill();
 }
 for(let j=0;j<20740;j++){
  const v=q(j*83);c.globalAlpha=.08+.28*v;c.fillStyle=floorColors[j%4];
  c.fillRect(q(j*9)*768,q(j*71)*768,.4+3.9*v,.5+2.05*v);
 }
 c.globalAlpha=.6;c.strokeStyle='#2d353d';c.lineWidth=2;c.beginPath();c.moveTo(0,768);c.lineTo(0,0);c.lineTo(768,0);c.stroke();
 for(let j=1;j<=12;j++){
  const x=q(j*88)*730,z=q(j*31)*728;c.globalAlpha=.20+q(j*17)*.29;c.lineWidth=.65+q(j*67);c.beginPath();c.moveTo(x,z);
  for(let k=0;k<7;k++)c.lineTo(x+k*(3+q(j+61)*6),z+(q(j*33+k)-.5)*22+k*.77);c.stroke();
 }
 const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(30,30);t.anisotropy=8;
 return t;
}
const yard=new T.Mesh(new T.PlaneGeometry(185,185),new T.MeshStandardMaterial({map:canvasMap(),roughness:.69,metalness:.18}));
yard.rotation.x=-Math.PI/2;scene.add(yard);
let rainfall;
if(rainprint){
 rainfall=rainprintWater(local);rainfall.material.uniforms.time.value=frameTime;scene.add(rainfall);
}else{
const reflector=new Reflector(new T.CircleGeometry(1,64).scale(4.65,8.5,1),{color:0x70829a,textureWidth:384,textureHeight:384,clipBias:.002});
reflector.rotation.x=-Math.PI/2;reflector.position.set(...local(139,.006,26.3));scene.add(reflector);
const opacity=new T.Mesh(new T.CircleGeometry(1,64).scale(4.65,8.5,1),new T.MeshStandardMaterial({color:'#4c515a',map:canvasMap(),opacity:.76,transparent:true,roughness:.42,metalness:.28,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
opacity.material.map.repeat.set(2,3.3);opacity.rotation.x=-Math.PI/2;opacity.position.copy(reflector.position);opacity.position.y+=.002;opacity.renderOrder=2;scene.add(opacity);
}

const walls=[[126,14,140,14],[156,14,232,14],[232,14,232,118],[126,118,232,118],[126,14,126,58],[126,74,126,118]];
function wall(x,z,u,v){
 const L=Math.hypot(u-x,v-z),nx=(u-x)/L,nz=(v-z)/L;
 const cx=(x+u)/2,cz=(z+v)/2;
 const turn=-Math.atan2(nz,nx);
 box(g,coal,...local(cx,1.29,cz),L,2.58,.57).rotation.y=turn;
 for(let j=0;j<Math.ceil(L/3.3);j++){
  const A=j*3.3,B=Math.min((j+1)*3.3,L),m=(A+B)/2;
  const xx=x+m*nx,zz=z+m*nz;
  box(g,brickcolors[j%5],...local(xx,.65,zz),B-A-.021,1.30,.78).rotation.y=turn;
  box(g,sheet,...local(xx,2.44,zz),B-A-.025,.33,.86).rotation.y=turn;
  if(j%2===0)box(g,rust,...local(xx,1.69,zz),.16,1.52,.65).rotation.y=turn;
 }
}
walls.forEach(a=>wall(...a));
for(const x of [140,156]){
 box(g,ash,...local(x,2.38,14),.93,4.76,1.22);
 box(g,sheet,...local(x,4.78,14),1.14,.28,1.32);
 box(g,ochre,...local(x,1.43,14.65),.79,.32,.08);
}
for(const [x,z] of [[152,24],[198,27],[207,82],[159,102],[148,63],[186,53]]){
 const w=3.7+(x%5),d=3.8+(z%2),ht=2.2+(z%4)*.4;
 box(g,rust,...local(x,ht/2,z),w,ht,d);
 box(g,ash,...local(x,ht+.12,z),w+.30,.24,d+.20);
 for(let i=0;i<Math.floor(w*3);i++){
  const a=x-w/2+.16+i*.325;box(g,i%3===0?coal:sheet,...local(a,ht*.477,z+d/2+.035),.15,ht*.89,.13);
 }
 for(const a of [-1,1])box(g,sheet,...local(x+a*w*.47,ht*.516,z+d*.51),.24,ht,.20);
}
for(const [x,z,w,d] of [[175,-4,21,12],[200,-9,18,15],[222,-3,15,12],[239,32,11,19],[240,80,11,19],[112,39,13,19],[112,87,13,22]]){
 const ht=4.3+q(x*61)*6.7;
 box(g,coal,...local(x,ht/2,z),w,ht,d);
 box(g,ash,...local(x,ht+.13,z),w+.43,.29,d+.44);
 for(let i=0;i<Math.ceil(w/2.5);i++){
  const xx=x-w*.44+i*2.4;if(xx>x+w*.43)continue;
  box(g,sheet,...local(xx,ht*.59,z+d*.502),.21,ht*.81,.21);
 }
 for(let i=0;i<3;i++){
  const dx=-w*.24+i*w*.24,up=2.5+q(x*31+i)*6;
  rod(g,coal,local(x+dx,ht,z+.3),local(x+dx,ht+up,z+.3),.32,.26,8);
  rod(g,rust,local(x+dx,ht+up-.16,z+.3),local(x+dx,ht+up,z+.3),.38,.38,8);
 }
}
for(const [x,z] of [[141,19],[155,19],[126,58],[126,74],[178,29],[198,57],[131,68],[224,93]]){
 for(let j=0;j<8;j++){
  const o=box(g,j%4?ochre:grout,...local(x+j*.21,.009,z+(j%2)*.06),.19,.009,.38);o.rotation.y=.67;
 }
}
const loader=new GLTFLoader(),file='../../public/assets/wildshard-art/',assetKey='wsc-kit-007-storm-beacon';
const fit=await(await fetch('../../project/layouts/e9-beacon-ground-control-proof.json')).json();
const config=await(await fetch('../native-storm-beacons/states.json')).json();
const lowlamp=serviceLamp(), grate=drain();
const staticMeshes=[];
function place(object,x,y,z,yaw=0,collision=false){
 const o=object.clone(true);o.position.set(...local(x,y,z));o.rotation.y=yaw;scene.add(o);if(collision)staticMeshes.push(o);return o;
}
const names=[assetKey,assetKey+'-seat',assetKey+'-charged-lamp',assetKey+'-control','wsc-module-024-floodlight-tower-far'];
const models=await Promise.all(names.map(n=>loader.loadAsync(file+n+'.glb')));
const entries=[],lenses=[];
const ready=new URLSearchParams(location.search).has('unlit');
for(const c of fit.placements){
 const [x,y,z]=c.three_xyz,sign=c.yaw_deg===0?1:-1,px=x+(x<170?-1:1),pz=z-sign*2;
 box(g,coal,...local(px,6,pz),4,12,4);
 for(let i=0;i<7;i++){
  const yy=.83+i*1.64;
  for(const side of [-1,1]){
   box(g,brickcolors[(i+Math.round(x))%5],...local(px,yy,pz+side*2.02),3.88,1.59,.075);
   box(g,brickcolors[(i+2)%5],...local(px+side*2.02,yy,pz),.075,1.59,3.88);
  }
 }
 box(g,tan,...local(px,11.86,pz),4.24,.28,4.24);
 place(models[1].scene,px,12,pz);
 place(models[0].scene,px,14.533658,pz);
 const control=place(models[3].scene,x,y,z,c.yaw_deg*Math.PI/180,true);
 const lit=!ready&&(c.corner===1||c.corner===3),state=config.states[lit?'lit':'ready'];
 const lens=control.getObjectByName(config.lens);
 if(!lens?.isMesh)throw Error('Pinned lens missing');
 lens.material=lens.material.clone();lens.material.color.fromArray(state.base_linear);lens.material.emissive.fromArray(state.emission_linear);lens.material.emissiveIntensity=state.strength;
 if(lit){
  const mixer=new T.AnimationMixer(control);const action=mixer.clipAction(models[3].animations[0]);action.setLoop(T.LoopOnce,1);action.clampWhenFinished=true;action.play();mixer.update(.39);
  place(models[2].scene,px,14.533658,pz);
 }
 const beacon=new T.PointLight(lit?'#6febc7':'#eaa769',190,29,1.8);beacon.position.set(...local(px,17.2,pz));scene.add(beacon);
 const near=new T.PointLight(lit?'#75dbb3':'#ef9858',9,6,1.7);near.position.set(...local(x,1.49,z+sign*.4));scene.add(near);
 entries.push({corner:c.corner,control:[x,y,z],yaw:c.yaw_deg,pedestal:[px,pz],lit});lenses.push(lens);
}
const lamps=[[131.2,18.15,.65],[134.1,33.7,1.32],[143.7,36.8,2.16],[159.5,18,-.32],[139.3,66,1.34],[154.8,88,.36],[227.7,99,-.8],[224.1,38,-.34]];
for(const [x,z,a] of lamps){
 place(lowlamp,x,0,z,a,true);const p=new T.PointLight('#ffc489',38,14,1.7);
 p.position.set(...local(x+Math.sin(a)*.93,2.51,z+Math.cos(a)*.93));scene.add(p);
 for(let j=0;j<2;j++){const o=box(g,ochre,...local(x-.32+j*.66,.009,z+.51),.21,.009,.10);o.rotation.y=a;}
}
for(let j=0;j<5;j++)place(grate,132.7+j*2.49,0,21.37);
for(let j=0;j<4;j++)place(grate,138.0,0,25.5+j*2.49,Math.PI/2);
for(const [x,z] of [[164,20],[197,22],[221,107],[131,107]])place(models[4].scene,x,0,z,0);
// Give the archived proxy skin distinct construction scale without touching its envelope.
const slate=mat('#555b65',.72,.43);
const frost=mat('#877d6b',.80,.20);
function dressStone(){
 const c=document.createElement('canvas');c.width=c.height=512;
 const d=c.getContext('2d');d.fillStyle='#cbc2ba';d.fillRect(0,0,512,512);
 for(let i=0;i<420;i++){
  const x=q(i*671)*512,y=q(i*359)*512,w=3+q(i*13)*75,h=3+q(i*39)*39;
  d.globalAlpha=.042+q(i*121)*.097;d.fillStyle=i%4?'#3d3637':'#fce0c0';d.beginPath();d.ellipse(x,y,w,h,0,0,6.3);d.fill();
 }
 for(let i=0;i<4100;i++){
  d.globalAlpha=.062+q(i*231)*.18;d.fillStyle=i%3?'#4a4850':'#ecd0ba';
  d.fillRect(q(i*151)*512,q(i*179)*512,.55+q(i*11)*3,.5+q(i*9)*2.66);
 }
 for(let i=0;i<29;i++){
  const x=q(i*69)*512,y=q(i*51)*512;d.globalAlpha=.18;d.strokeStyle='#565763';d.lineWidth=.5+q(i*31)*1.15;
  d.beginPath();d.moveTo(x,y);d.bezierCurveTo(x+4,y+9,x-4,y+36,x+2,y+64*q(i+76));d.stroke();
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t;
}
const textured=new Set([...brickcolors,coal,tan,ash,slate,frost]);
const stoneMap=dressStone();for(const m of textured)m.map=stoneMap;
function remapFacade(o){
 if(!textured.has(o.material))return;
 const {position:p,normal:n,uv}=o.geometry.attributes;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i)+o.position.x,y=p.getY(i)+o.position.y,z=p.getZ(i)+o.position.z;
  uv.setXY(i,(Math.abs(n.getX(i))>.68?z:x)*.49,(Math.abs(n.getY(i))>.60?z:y)*.49);
 }
}
const paints=[];
function label(txt,sub,x,y,z,width,reverse=false){
 const c=document.createElement('canvas');c.width=640;c.height=200;
 const d=c.getContext('2d');d.fillStyle='#292e36';d.fillRect(0,0,640,200);
 d.strokeStyle='#af865d';d.lineWidth=5;d.strokeRect(10,10,620,180);
 d.fillStyle='#c7b89a';d.font='bold 77px sans-serif';d.textAlign='center';d.fillText(txt,320,98,600);
 d.fillStyle='#b99174';d.font='bold 30px sans-serif';d.fillText(sub,320,147,600);
 for(let j=0;j<3700;j++){d.globalAlpha=q(j*91)*.30;d.fillStyle=j%3?'#28282b':'#80908a';d.fillRect(q(j*57)*640,q(j*117)*200,1+q(j*61)*3,1+q(j*41)*3);}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const o=new T.Mesh(new T.PlaneGeometry(width,width*.3125),new T.MeshStandardMaterial({map,roughness:.84,metalness:.13}));
 o.rotation.y=reverse?Math.PI:0;o.position.set(...local(x,y,z));scene.add(o);paints.push(o);
}
for(const {corner,control:[x,,z],yaw,pedestal:[px,pz]} of entries){
 const side=yaw===0?1:-1;
 for(const y of [2.71,5.3,8.55,11.48]){
  box(g,slate,...local(px,y,pz),4.155,.11,4.155);
  for(const s of [-1,1])for(const dx of [-1.68,1.68])rod(g,wire,[...local(px+dx,y,pz+s*2.089)],[...local(px+dx,y,pz+s*2.105)],.043,.041,6);
 }
 for(const dx of [-1.84,1.83]){
  box(g,slate,...local(px+dx,6.08,pz+side*2.056),.16,11.65,.086);
  for(let i=0;i<14;i++)box(g,frost,...local(px+dx,.65+i*.82,pz+side*2.110),.108,.072,.045);
 }
 // Stay on the side opposite the control approach. These are visual conduits only.
 const offset=px>179?.63:-.63;
 for(let i=0;i<2;i++){
  const wx=x+offset+(i-.5)*.115;
  rod(g,wire,local(wx,.026,z+side*.08),local(wx,3.33,z+side*.08),.028,.028,6);
  for(const h of [.35,.91,1.82,2.49,3.17])box(g,sheet,...local(wx,h,z+side*.083),.087,.054,.05);
  rod(g,copper,local(wx,3.33,z+side*.08),local(px+offset*.33,3.60,z+side*.09),.030,.03,6);
 }
 label('0'+corner,'STORM RELAY',px,6.04,z+side*.074,1.44,side<0);
}
for(const [x,z,w,y] of [[117,6,11,5.6],[136,8.0,11,4.46],[149,.4,10,6.1],[111,21,14,8.26]]){
 box(g,coal,...local(x,y*.51,z),w,y,6.12);
 box(g,sheet,...local(x,y+.20,z),w+.31,.38,6.45);
 for(const sign of [-1,1]){
  box(g,slate,...local(x,y*.33,z+sign*3.13),w,.24,.30);
  box(g,sheet,...local(x,y*.87,z+sign*3.10),w,.21,.14);
 }
 for(let j=0;j<Math.floor(w*1.15);j++){
  const X=x-w*.44+.8*j;
  box(g,j%3?slate:ash,...local(X,y*.58,z+3.09),.16,y*.80,.20);
 }
 for(let i=0;i<3;i++){
  const X=x+(i-1)*w*.29,top=y+1.3+q(i+x)*3.1;
  rod(g,coal,local(X,y,z),local(X,top,z),.27,.22,9);
  rod(g,frost,local(X,top-.14,z),local(X,top,z),.32,.32,9);
 }
}
for(let j=0;j<6;j++){
 const p=132.40+j*1.17;
 box(g,slate,...local(p,.14,14.52),.99,.28,.22);
 box(g,frost,...local(p,.31,14.58),1.03,.084,.26);
}
for(const [x,z,l] of [[136,18.1,4.1],[128,23.3,4.7],[149.1,33.2,7.58]]){
 for(let j=0;j<Math.floor(l/.56);j++){
  const len=.21+q(j*119+x)*.22;
  const stripe=box(g,j%5?ochre:grout,...local(x+j*.56,.014,z),len,.007,.104);stripe.rotation.y=.06;
 }
}
g.traverse(o=>{if(o.isMesh)remapFacade(o);});

scene.add(batch(g));
const obstacles=[scene.children.at(-1),...staticMeshes];
scene.updateMatrixWorld(true);
const route=[[148,8],[148,20],[127,20],[231,20],[231,112],[127,112],[132,107],[132,66],[122,66]];
const ray=new T.Raycaster(),v=new T.Vector3(),down=new T.Vector3(0,-1,0);
let checked=0,hit=0,clearance=0,blocked=0,maxStep=0;const blockedAt=[];
const ground=[yard];
for(let k=1;k<route.length;k++){
 const [x,z]=route[k-1],[u,w]=route[k],L=Math.hypot(u-x,w-z),side=new T.Vector3((z-w)/L,0,(u-x)/L);
 const n=Math.ceil(L/.43);
 for(let i=0;i<n;i++){
  const a=(i+.5)/n,wx=x+(u-x)*a,wz=z+(w-z)*a;
  for(const j of [-.83,0,.83]){
   v.set(...local(wx,1.87,wz)).addScaledVector(side,j);ray.set(v,down);ray.far=2.5;checked++;
   const p=ray.intersectObjects(ground,false)[0];if(p){hit++;maxStep=Math.max(maxStep,Math.abs(p.point.y));}
  }
  for(const y of [.34,1.35]){
   v.set(...local(wx,y,wz)).addScaledVector(side,-.82);ray.set(v,side);ray.far=1.64;clearance++;
   if(ray.intersectObjects(obstacles,true).length){blocked++;if(blockedAt.length<10)blockedAt.push([wx,wz,y]);}
  }
 }
}
const rainG=new T.BufferGeometry(),rp=[],rc=[];
const cold=new T.Color('#899eb5');
for(let i=0;i<610;i++){
 const x=(q(i*91)-.5)*23,y=q(i*23+52)*11-.4,z=(q(i*131+7)-.5)*25;
 const length=.07+q(i*17)*.29,u=.21+q(i*13)*.64;
 rp.push(x,y,z,x+length*.22,y-length,z+length*.08);
 for(const a of [u,u*.09])rc.push(cold.r*a,cold.g*a,cold.b*a);
}
rainG.setAttribute('position',new T.Float32BufferAttribute(rp,3));
rainG.setAttribute('color',new T.Float32BufferAttribute(rc,3));
const rain=new T.LineSegments(rainG,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.38,depthWrite:false,fog:false,blending:T.AdditiveBlending}));
rain.renderOrder=3;scene.add(rain);

const view=new URLSearchParams(location.search).get('view')??'court';
function go(){
 camera.aspect=innerWidth/innerHeight;
 const mobile=camera.aspect<.65;
 let from,to;
 if(view==='waterline'){
  from=mobile?[140.5,.87,31.6]:[142.1,.94,32.22];to=[137.92,.75,25.0];
 }else if(view==='lip'){
  from=mobile?[138.7,3.3,31.3]:[140.6,3.62,31.4];to=[138.37,-.14,27.9];
 }else if(view==='switch'){
  from=mobile?[128.46,1.85,18.36]:[129.21,2.02,18.92];to=[127.10,1.50,16.2];
 }else if(view==='runoff'){
  from=mobile?[137.57,1.51,31.68]:[141.16,1.62,32.18];to=[133.28,2.90,18.55];
 }else{
  from=mobile?[138.30,2.09,28.07]:[143.77,2.53,29.20];to=[129.96,6.85,15.7];
 }
 camera.position.set(...local(...from));camera.lookAt(...local(...to));
 camera.fov=mobile?(view==='court'?76:67):(view==='switch'?53:55);camera.updateProjectionMatrix();
 sky.position.set(camera.position.x,0,camera.position.z);
 rain.position.set(camera.position.x,0,camera.position.z);
 renderer.setSize(innerWidth,innerHeight);renderer.render(scene,camera);
}
window.addEventListener('resize',go);go();
if(rainfall&&!pinned&&!reduced&&opts.has('motion'))renderer.setAnimationLoop(t=>{
 rainfall.material.uniforms.time.value=.90+t*.001;
 renderer.render(scene,camera);
});
if(rainfall&&pinned)window.rainprintSeek=value=>{
 if(!Number.isFinite(value)||value<0||value>300)throw RangeError('Rainprint time');
 rainfall.material.uniforms.time.value=value;renderer.render(scene,camera);
};
window.stormProof=()=>({view,origin:[ox,oz],entries,wallSegments:walls,serviceLamps:lamps.length,drains:9,route,checked,hit,clearance,blocked,blockedAt,maxStep,
 effect:rainfall?{footprint,actualTime:rainfall.material.uniforms.time.value,pinned,reduced,animated:!pinned&&!reduced&&opts.has('motion')}:null,activeLenses:lenses.map(o=>o.material.emissiveIntensity),camera:camera.position.toArray(),draws:renderer.info.render.calls,triangles:renderer.info.render.triangles});
document.documentElement.dataset.ready='true';

// Optional editorial overlays can reuse this exact stage without cloning its geometry.
export const stormStage={scene,camera,renderer,sky,rain,go,local,route,walls,yard};
