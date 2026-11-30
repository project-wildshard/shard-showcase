import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,rod,seed,catchScreen,cradle} from './kit.mjs';
const scene=new T.Scene(),camera=new T.PerspectiveCamera(52,1,.05,230),r=new T.WebGLRenderer({antialias:true});
r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.17;
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
document.body.append(r.domElement);
scene.background=new T.Color('#9fbfca');scene.fog=new T.FogExp2('#aabfb4',.013);
const room=new RoomEnvironment(),p=new T.PMREMGenerator(r);scene.environment=p.fromScene(room,.1).texture;scene.environmentIntensity=.41;room.dispose();p.dispose();
scene.add(new T.HemisphereLight('#d6e8ef','#7a7248',.92));
const sun=new T.DirectionalLight('#ffe3b1',2.58);sun.position.set(21,29,24);sun.target.position.set(0,0,0);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-34,right:35,top:27,bottom:-30,near:1,far:80});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.034;
scene.add(sun,sun.target);
const sky=new T.Mesh(new T.SphereGeometry(165,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 P;void main(){P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 P;
 float h(vec2 p){return fract(sin(dot(p,vec2(121.3,67.5)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 d=normalize(P);float y=max(d.y,0.);
 vec2 q=d.xz/(.24+y)*2.09;float m=n(q*.71)*.50+n(q*1.67)*.28+n(q*4.32)*.16+n(q*9.62)*.06;
 vec3 color=mix(vec3(.74,.81,.73),vec3(.18,.48,.68),smoothstep(0.,.69,sqrt(y)));
 float c=smoothstep(.54,.67,m)*smoothstep(.027,.17,y);
 color=mix(color,vec3(.97,.91,.80),c*.82);
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;scene.add(sky);
const g=new T.Group(),props=[], track=[];
const world=(x,y,z)=>[x+42,y,z-196],range=[-1,1];
const stone=['#876d53','#a89874','#9d865f','#957d60','#b5a782'].map(c=>mat(c,.90));
const grass=['#69774b','#818953','#667046','#a2a15f','#66633e'].map(c=>mat(c,.93));
const timber=['#6a4f38','#886044','#ae8256','#997248'].map(c=>mat(c,.80));
const iron=mat('#405349',.42,.51), ochre=mat('#bc7844',.62,.18), pale=mat('#d8bd84',.74);
function tex(base,tones){
 const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d');ctx.fillStyle=base;ctx.fillRect(0,0,512,512);
 for(let i=1;i<220;i++){const x=seed(i*31)*512,y=seed(i*49)*512;ctx.globalAlpha=.06+seed(i*37)*.11;ctx.fillStyle=tones[i%3];ctx.beginPath();ctx.ellipse(x,y,9+seed(i*17)*56,7+seed(i*73)*30,seed(i*11)*3,0,6.29);ctx.fill();}
 for(let i=1;i<10300;i++){
  ctx.globalAlpha=.08+seed(i*13)*.27;ctx.fillStyle=tones[i%3];ctx.fillRect(seed(i*2)*512,seed(i*7)*512,.39+seed(i*19)*3.65,.51+seed(i*41)*1.8);
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t;
}
const turf=tex('#70804d',['#a5a36a','#454e32','#796e46']),paving=tex('#aca286',['#664c3a','#c4b188','#ede1a0']);
function floor(x,z,w,d,y,map,s=4){
 const t=map.clone();t.repeat.set(w/s,d/s);
 const o=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map:t,roughness:.92}));
 o.position.set(x,y,z);o.rotation.x=-Math.PI/2;o.receiveShadow=true;scene.add(o);return o;
}
floor(-2,0,164,127,-.035,turf,7);
const apron=floor(-15.8,0,32,8.1,.04,paving,4.8);track.push(apron);
const spectator=floor(0,6.36,45,4.65,.045,paving,4.8);
const rampGeo=new T.BufferGeometry();
rampGeo.setAttribute('position',new T.Float32BufferAttribute([0,0,-2,0,0,2,24,6,2,24,6,-2],3));rampGeo.setIndex([0,1,2,0,2,3]);
rampGeo.setAttribute('uv',new T.Float32BufferAttribute([0,0,0,1,7,1,7,0],2));rampGeo.computeVertexNormals();
const ramp=new T.Mesh(rampGeo,new T.MeshStandardMaterial({map:paving,roughness:.82}));ramp.receiveShadow=true;scene.add(ramp);track.push(ramp);
for(const side of range){
 for(let j=0;j<24;j++){
  const x=j+.5,h=x*.25;
  if(h>.3)box(g,stone[j%5],x,h*.5-.075,side*2.10,.992,h+.01,.35);
  const top=box(g,stone[(j+2)%5],x,h-.022,side*2.17,1.023,.111,.41);top.rotation.z=Math.atan(.25);
 }
 rod(g,iron,[0,.071,side*1.98],[24,6.067,side*1.98],.039,.039,7);
 for(let j=0;j<12;j++){
  const x=-1-j*1.30;
  box(g,stone[j%5],x,.037,side*3.56,1.16,.145,.38);
  if(j%3===0)box(g,pale,x,.115,side*3.56,.28,.01,.21);
 }
 for(let j=0;j<21;j++){
  const x=-12.1+j*1.59,z=side*(j<10?4.10:3.18+Math.max(0,.48*Math.sin(j*.4)));
  const h=Math.max(.45,x*.249+.21);
  if(j>8&&j<13&&side===1)continue;
  rod(g,timber[j%4],[x,h-.39,z],[x,h+.46,z],.039,.033,7);
  if(j>0&&!(side===1&&j===13))rod(g,timber[j%4],[x-1.49,Math.max(.45,(x-1.49)*.249+.21)+.39,z],[x,h+.39,z],.028,.027,7);
 }
}
const slabs=new T.Group();
for(let i=0;i<46;i++){
 const x=-23+i*.98;
 for(const z of [4.18,8.53])box(slabs,stone[i%5],x,.043,z,.966,.095,.28);
 if(i%4===0)for(let j=0;j<3;j++)box(slabs,stone[(i+j+1)%5],x+(j-1)*.26,.053,6.70+(j%2)*.17,.23,.016,.27);
}
scene.add(batch(slabs));
for(const [x,z,wx,wz,h] of [[-25,-10,14,7,3.4],[-5,-14,13,8,2.8],[16,-13,16,10,3.7],[37,-9,12,12,4.6],[-34,12,12,11,2.4],[-7,19,13,9,3.1],[19,18,17,8,2.6],[-40,-35,35,16,12],[1,-50,40,19,11],[54,-33,26,23,10]]){
 const geo=new T.PlaneGeometry(wx*2,wz*2,24,17);geo.rotateX(-Math.PI/2);
 const a=geo.attributes.position,uv=geo.attributes.uv;
 for(let i=0;i<a.count;i++){
  const px=a.getX(i),pz=a.getZ(i),d=Math.max(0,1-(px/wx)**2-(pz/wz)**2);
  a.setY(i,-.046+h*d**1.35*(.8+.11*Math.sin(px*.51+pz*.38)+.15*Math.cos(px*.39-pz*.2)));
  uv.setXY(i,(x+px)*.29,(z+pz)*.29);
 }
 geo.computeVertexNormals();
 const o=new T.Mesh(geo,new T.MeshStandardMaterial({map:turf,roughness:.96}));o.position.set(x,0,z);o.receiveShadow=true;scene.add(o);
}
function place(obj,x,y,z,rot=0,scale=1,obstacle=false){
 const o=obj.clone(true);o.position.set(x,y,z);o.rotation.y=rot;o.scale.setScalar(scale);o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});scene.add(o);if(obstacle)props.push(o);return o;
}
const src='../../public/assets/wildshard-art/',loader=new GLTFLoader();
const names=['w4b-release-stand','w4b-skittle-scoreboard','wsc-plan-004-rolling-ball','wsc-plan-005-skittle-pin','w4b-ball-gate-bar','w4b-ball-gate-yoke','wsc-prop-012-deciduous-tree-far','wsc-prop-046-conifer-tree-far'];
const assets=await Promise.all(names.map(n=>loader.loadAsync(src+n+'.glb'))),a=assets.map(o=>o.scene);
const bench=await (await fetch('../../project/layouts/w4b-skittle-bench.json')).json();
const lever=await (await fetch('../../project/layouts/w4b-player-lever-proof.json')).json();
const {x:gx,z:gz,baseY:gy}=lever.gate;
place(a[4],...world(gx,gy,gz));place(a[5],...world(gx,gy,gz));
place(a[0],...world(lever.stand.x,lever.stand.y,lever.stand.z),0,1,true);
place(a[1],-17,.04,-2.4,.42,1,true);
const bodies=[];
for(let i=0;i<4;i++){
 const x=-19.5-1.8*i,y=(x+42)*.25+.8/Math.cos(Math.atan(.25))+.014;
 bodies.push({type:'ball',world:[x,y,196]});place(a[2],...world(x,y,196));
}
for(let j=0;j<4;j++)for(let i=0;i<=j;i++){
 const x=-50-j*1.2,z=196+(i-j*.5)*1.1;
 bodies.push({type:'pin',world:[x,.688,z]});place(a[3],...world(x,.688,z));
}
place(catchScreen(),-13.88,.04,.05,Math.PI/2,1,true);
place(cradle(),-17.1,.043,4.60,-.17,1,true);
function grove(proto,rows,broad){
 proto.updateMatrixWorld(true);
 const b=new T.Box3().setFromObject(proto,true),tr=new T.Object3D(),mat4=new T.Matrix4();
 proto.traverse(o=>{
  if(!o.isMesh)return;
  const m=o.material.clone(),bark=/bark|wood|trunk/i.test(m.name),tints=['#cfac65','#a9ac69','#d6bb7b','#b08253','#93a466'].map(c=>new T.Color(c));
  const key=new T.InstancedMesh(o.geometry,m,rows.length);key.castShadow=key.receiveShadow=true;
  rows.forEach(([x,y,z,s,v],i)=>{
   tr.position.set(x,y-b.min.y*s,z);tr.rotation.y=v;tr.scale.setScalar(s);tr.updateMatrix();
   key.setMatrixAt(i,mat4.multiplyMatrices(tr.matrix,o.matrixWorld));
   if(broad&&!bark)key.setColorAt(i,tints[i%5]);
  });scene.add(key);
 });
}
const broad=[],pine=[];
for(let i=0;i<69;i++){
 const side=i%3===0?1:-1,z=side*(10+seed(i*17+9)*39),x=-54+seed(i*29+11)*123;
 if(z>0&&z<14&&x>-25&&x<36)continue;
 const y=.31+seed(i*83)*1.55,s=.83+seed(i*97)*1.44;
 (i%3===1?pine:broad).push([x,y,z,s,seed(i*61)*6.28]);
}
broad.push([-19.4,.02,-6.4,1.15,.88],[-21.5,.03,11.5,.87,.70],[6.1,.05,-6.8,1.04,2.73],[19.9,.07,-8.4,1.29,2.70]);
grove(a[6],broad,true);grove(a[7],pine,false);
for(let i=0;i<174;i++){
 const side=i%4===0?1:-1,z=side*(4.28+seed(i*53)*4.0),x=-22.7+seed(i*19)*47;
 if(side===1&&z<8.91)continue;
 if(side===-1&&x>-19&&x<-15&&z>-5.5)continue;
 for(let j=0;j<4;j++){
  const px=x+(seed(i*99+j)-.5)*.32,pz=z+(seed(i*21+j)-.5)*.32,h=.15+seed(i*413+j)*.44;
  rod(g,grass[(i+j)%5],[px,-.021,pz],[px+(seed(i+j*4)-.48)*.25,h,pz+.11],.029,.002,3);
 }
 if(i%5===1){
  const flower=new T.Mesh(new T.IcosahedronGeometry(.049,0),i%2?ochre:pale);
  flower.position.set(x,.31,z);flower.scale.set(1,.57,1);g.add(flower);
 }
}
for(let i=0;i<75;i++){
 const side=i%4===0?1:-1,x=-22+seed(i*29)*48,z=side*(3.15+seed(i*31)*6.29);
 if(side===1&&z<8.99)continue;
 const m=new T.Mesh(new T.IcosahedronGeometry(.14+seed(i*103)*.23,0),stone[i%5]);
 m.scale.set(.9,.43,.8+seed(i*61)*.55);m.position.set(x,.027,z);m.rotation.y=seed(i*51)*6.28;g.add(m);
}
const linen=['#bd6c42','#e3bf78','#779184','#c39558'].map(x=>mat(x,.93));
for(const [l,u,z] of [[-16.4,-10.35,-4.82],[-2.25,4.75,-4.60]]){
 for(const x of [l,u]){
  box(g,stone[1],x,.081,z,.37,.19,.34);
  rod(g,timber[1],[x,.135,z],[x,3.09,z],.073,.052,8);
  rod(g,iron,[x,3.072,z],[x,3.16,z],.087,.079,8);
 }
 const sag=f=>2.88-.27*4*f*(1-f);
 for(let k=0;k<12;k++){
  const f=k/12,q=(k+1)/12;
  rod(g,timber[3],[l+(u-l)*f,sag(f),z],[l+(u-l)*q,sag(q),z],.017,.017,5);
  if(k%2===0)continue;
  const x=l+(u-l)*f,y=sag(f);
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([x-.14,y+.015,z,x+.20,y+.012,z,x+.08,y-.39,z+.116],3));
  geo.setAttribute('uv',new T.Float32BufferAttribute([0,1,1,1,.5,0],2));geo.computeVertexNormals();
  const m=linen[k%4];m.side=T.DoubleSide;g.add(new T.Mesh(geo,m));
 }
}
const dressing=batch(g);scene.add(dressing);props.push(dressing);scene.updateMatrixWorld(true);
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0);
let laneSamples=0,laneHits=0,maxLaneError=0,walkSamples=0,walkHits=0,clearance=0,blocked=0;const blockedAt=[];
for(let i=0;i<=140;i++){
 const x=-12+i*.256;
 for(const z of [-1.70,-.85,0,.85,1.70]){
  ray.set(new T.Vector3(x,9,z),down);laneSamples++;
  const o=ray.intersectObjects(track,false)[0];
  const y=Math.max(x*.25,.04);if(o){laneHits++;maxLaneError=Math.max(maxLaneError,Math.abs(y-o.point.y));}
 }
}
for(let i=0;i<=220;i++){
 const x=-21.5+i*.20;
 for(const z of [5.7,6.5,7.3]){
  ray.set(new T.Vector3(x,1.87,z),down);walkSamples++;
  if(ray.intersectObject(spectator,false)[0])walkHits++;
 }
 for(const y of [.28,.88,1.6]){
  ray.set(new T.Vector3(x,y,5.8),new T.Vector3(0,0,1));ray.far=1.58;clearance++;
  if(ray.intersectObjects(props,true).length){blocked++;if(blockedAt.length<10)blockedAt.push([x,y]);}
  ray.far=Infinity;
 }
}
const mode=new URLSearchParams(location.search).get('view')??'vista';
function render(){
 const ratio=innerWidth/innerHeight,phone=ratio<.65;camera.aspect=ratio;
 let from,to;
 if(mode==='catch'){
  from=phone?[-6.9,2.38,3.7]:[-5.92,2.24,4.08];to=[-12.92,1.10,.13];
 }else if(mode==='release'){
  from=phone?[21.86,8.44,4.09]:[23.45,8.36,6.83];to=[17.20,5.47,.68];
 }else{
  from=phone?[-19.75,5.65,8.75]:[-15.9,6.62,16.85];to=phone?[5.65,2.48,.3]:[3.1,2.10,-.25];
 }
 camera.position.set(...from);camera.lookAt(...to);camera.fov=phone?70:54;camera.updateProjectionMatrix();
 sky.position.set(camera.position.x,0,camera.position.z);r.setSize(innerWidth,innerHeight);r.render(scene,camera);
}
window.addEventListener('resize',render);render();
window.millProof=()=>({mode,ramp:bench.ramp,stand:lever.stand,gate:lever.gate,bodies,board:[-59,.04,193.6],boardYaw:.42,
 laneSamples,laneHits,maxLaneError,walkSamples,walkHits,clearance,blocked,blockedAt,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
