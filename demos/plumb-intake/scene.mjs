import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,pipe,perch,intakeBasin,rod,seed} from './kit.mjs';
const scene=new T.Scene(),camera=new T.PerspectiveCamera(63,1,.027,95);
scene.background=new T.Color('#96bbcb');scene.fog=new T.Fog('#96bbcb',37,85);
const r=new T.WebGLRenderer({antialias:true});r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.14;
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
r.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(r.domElement);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);
scene.environment=pm.fromScene(env,.09).texture;scene.environmentIntensity=.44;env.dispose();pm.dispose();
const sun=new T.DirectionalLight('#ffe3bd',2.70);
sun.position.set(-13,15,4);sun.target.position.set(1,2,-9);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-21,right:21,top:18,bottom:-18,near:.5,far:51});
sun.shadow.normalBias=.035;
scene.add(sun,sun.target,new T.HemisphereLight('#bce8ff','#a77d5a',1.02));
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
const common=new T.Group(),debris=new T.Group();
const iron=mat('#2d3f43',.65,.53), cream=mat('#b5a28b',.93), orange=mat('#a9542d',.76,.37), ochre=mat('#b77a4f',.82,.22);
const faded=mat('#cba380',.82,.21), dark=mat('#273941',.78,.40), sand=mat('#866c51',.95);
const brick=[mat('#745044',.93),mat('#926849',.93),mat('#9a735c',.89),mat('#a07963',.93),mat('#827061',.84)];
const pavement=['#877a6c','#847970','#7d746a','#8c7d70','#7b766f','#9e8f7c','#918079'].map(c=>mat(c,.95));
const teal=mat('#487b78',.69,.43), rust=mat('#65544a',.76,.39);
function place(o,x,y,z,a=0){
 const v=o.clone(true);v.position.set(x,y,z);v.rotation.y=a;v.traverse(s=>{if(s.isMesh){s.castShadow=s.receiveShadow=true}});scene.add(v);return v;
}
function b(m,x,y,z,w,h,d){
 const o=box(common,m,x,y,z,w,h,d),a=o.geometry.attributes;
 for(let j=0;j<a.uv.count;j++){
  const X=x+a.position.getX(j),Y=y+a.position.getY(j),Z=z+a.position.getZ(j);
  a.uv.setXY(j,(Math.abs(a.normal.getX(j))>.5?Z:X)*.46,(Math.abs(a.normal.getY(j))>.5?Z:Y)*.46);
 }
 return o;
}
function texturedSurface(){
 const c=document.createElement('canvas');c.width=c.height=512;
 const g=c.getContext('2d');g.fillStyle='#c5bfaf';g.fillRect(0,0,512,512);
 for(let i=0;i<16500;i++){
  const v=seed(i*23),x=seed(i*13+71)*512,y=seed(i*63+42)*512;
  g.fillStyle=i%3?'#494239':'#eee8d9';g.globalAlpha=.015+v*.26;
  g.fillRect(x,y,.42+v*3,.42+v*2.2);
 }
 for(let i=0;i<205;i++){
  const v=seed(i*219),x=seed(i*113+18)*512,y=seed(i*29+5)*512;
  g.fillStyle=i%3?'#7b6557':'#f1e5c3';g.globalAlpha=.028+v*.14;
  g.beginPath();g.ellipse(x,y,.3+v*17,.3+v*39,Math.sin(i)*.31,0,6.29);g.fill();
 }
 const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=8;
 return m;
}
const grain=texturedSurface();
for(const m of [...brick,...pavement,cream,orange,ochre,faded]){
 m.map=m.bumpMap=grain;m.color.multiplyScalar(1.57);m.bumpScale=pavement.includes(m)?.016:.037;
}
function fitFloor(){
 for(let i=0;i<32;i++){
  let x=-11+seed(17*i)*.21;
  for(let j=0;j<11;j++){
   const w=j===10?11.2-x:1.63+seed(i*71+j*16)*.58;
   const z=8.46-i*.976,m=pavement[Math.floor(seed(i*63+j*103)*7)];
   b(m,x+w/2,-.053+seed(i*27+j*121)*.010,z,w-.026,.100,.935);x+=w;
  }
 }
}
fitFloor();
const floor=new T.Group();
box(floor,cream,0,-.115,-6.39,23.80,.17,31.7);
const slab=batch(floor);scene.add(slab);
b(sand,0,-.25,-14,100,.30,94);
for(const s of [-1,1]){
 const x=s*7.64;
 // Low covered side channels, not present in the central pedestrian relief.
 for(let j=0;j<13;j++){
  const z=6-j*2.1;
  b(dark,x,.012,z,.68,.042,1.94);
  for(let k=0;k<10;k++)b(k%5===0?rust:iron,x,.046,z-.83+k*.183,.59,.026,.034);
  for(const d of [-.38,.38])b(ochre,x+d,.042,z,.051,.082,1.99);
 }
 for(let row=0;row<6;row++){
  for(let j=0;j<24;j++){
   const y=.17+row*.352,z=7.75-j*1.13+(.47*(row%2)),m=brick[Math.floor(seed(row*41+j+7*s)*5)];
   b(m,s*(10.45+seed(row*17+j)*.065),y,z,.51,.336,1.104);
  }
 }
 for(let j=0;j<7;j++){
  const z=6.8-j*4.05;
  b(cream,s*10.29,1.03,z,.74,2.1,.46);b(ochre,s*10.33,2.125,z,.89,.16,.62);
  if(j===2||j===4) {
   pipe(common,teal,[[s*9.96,.18,z-1.3],[s*9.96,1.34,z-1.3],[s*9.96,1.88,z-1.0],[s*9.96,1.88,z],[s*10.42,1.88,z+.40]],.085);
  }
 }
 for(let j=0;j<19;j++)b(cream,s*10.47,2.113,7.9-j*1.45,.64,.15,1.40);
}
// Staggered orange headworks match the East mockup's tall silhouettes and leave a wide central view.
const stations=[[-7.1,-2.4,5.11],[-6.62,-15.7,4.22],[6.68,-11.83,4.65]];
const mounts=[];
for(let i=0;i<stations.length;i++){
 const [x,z,h]=stations[i];const w=i===0?3.18:2.84;const front=z+1.39;
 b(cream,x,.43,z,w+.38,.86,2.97);
 b(orange,x,.82+h*.5,z,w,h,2.70);
 b(ochre,x,.96+h*.5,front-.04,w-.23,h-.24,.10);
 const sideX=x+(x<0?w/2:-w/2);
 for(let k=0;k<5;k++){
  const lz=z+(k-2)*.45;
  b(ochre,sideX,.92+h*.515,lz,.145,h-.24,.402);
  b(orange,sideX+(x<0?.08:-.08),.97+h*.464,lz,.045,h*.75,.37);
  b(iron,sideX+(x<0?.121:-.121),h+.424,lz,.060,.113,.264);
 }
 for(const zz of [z-1.21,z+1.27]){
  const ex=sideX+(x<0?.14:-.14);
  b(iron,ex,.74+h*.50,zz,.116,h+.2,.097);
  rod(common,iron,[ex,1.17,zz],[ex,1.17+h*.58,z],.046,.046,8);
  rod(common,ochre,[ex,1.17+h*.58,z],[ex,.95+h*.91,zz],.04,.04,8);
 }
 for(let k=0;k<20;k++){
  const px=x+(seed(k*87+i*23)-.5)*(w-.3), py=.99+seed(k*27+i*21)*h*.78;
  const streak=b(k%3?ochre:faded,px,py,front+.051,.008+seed(k*51)*.038,.06+seed(k*73)*.31,.005);
  streak.rotation.z=(seed(k*17)-.5)*.23;
 }
 for(let row=0;row<3;row++)for(let col=-1;col<=1;col++){
  const y=1.44+row*(h-.7)/3;
  b(orange,x+col*(w-.23)/3,y+.51,front+.031,(w-.29)/3-.029,1.01,.036);
 }
 for(const dx of [-w/2+.079,w/2-.079]){
  b(iron,x+dx,.62+h*.51,front+.10,.100,h+.35,.115);
  for(let k=0;k<7;k++)rod(common,rust,[x+dx,1.11+k*.61,front+.152],[x+dx,1.11+k*.61,front+.177],.028,.023,6);
 }
 b(iron,x,h+.93,z,w+.39,.18,3.04);
 for(let k=0;k<7;k++){
  b(iron,x+k*.32-.96,h+.67,front+.118,.14,.054,.16);
  if(k%2===0)
   rod(common,rust,[x+k*.32-.96,h+.72,front+.194],[x+k*.32-.96,h+.72,front+.217],.031,.031,6);
 }
 for(let k=0;k<3;k++){
  const o=b(rust,sideX+(x<0?.106:-.106),h*.68+k*.118,z+.61,.079,.038,.73);
  o.rotation.x=Math.PI*.014;
 }
 b(faded,x,h+1.16,z,w+.14,.29,2.81);
 for(let n=-3;n<=3;n++)b(iron,x+n*.215,h+1.153,front+.043,.105,.136,.032);
 const metal=i===1?rust:teal;
 pipe(common,metal,[[x+w*.41,.24,front+.17],[x+w*.41,1.86,front+.17],[x+w*.40,2.33,front+.17],[x+w*.14,2.53,front+.17],[x+w*.13,3.24,front+.17]],i===0?.103:.079);
 for(const ht of [1.13,1.83,2.78])b(iron,x+w*.410,ht,front+.155,.295,.049,.21);
 b(dark,x-.56,.78,front+.135,.98,1.42,.16);
 b(teal,x-.56,.78,front+.257,.74,1.16,.079);
 b(ochre,x-.81,.98,front+.312,.065,.175,.049);
 const p=place(perch(),x+.12,3.02+i*.63,front+.136,i===2?-.06:.06);
 mounts.push(p);
}
for(const x of [-9.55,9.55]){
 b(iron,x,4.26,-21.2,.236,8.52,.22);
 pipe(common,iron,[[x,5.99,-21.2],[x,8.02,-21.2],[x*.85,8.49,-21.2],[x*.70,8.49,-21.2]],.098,26);
 const c=x>0?1:-1;
 b(iron,x-c*2.63,8.52,-21.2,1.26,.30,.48);
 b(faded,x-c*2.63,8.355,-21.13,1.20,.08,.34);
}
for(let j=0;j<9;j++){
 if(j===4)continue;
 const x=-8.75+j*2.19,h=3.12+seed(j+234)*1.90;
 b(j%2?orange:ochre,x,h*.5,-25.3,2.18,h,3.42);b(cream,x,h,-25.15,2.21,.16,3.52);
 for(let k=0;k<3;k++)b(dark,x+(k-1)*.49,h-.68,-23.578,.18,.41,.036);
}
// Paired raised process lines, framed across the gap into the rear industrial district.
for(const dy of [0,.62]){
 pipe(common,iron,[[-9.8,3.6+dy,-24.2],[-9.8,6.13+dy,-24.2],[-9.02,6.83+dy,-24.2],[0,6.83+dy,-24.2],[9.02,6.83+dy,-24.2],[9.8,6.13+dy,-24.2],[9.8,3.6+dy,-24.2]],.151,60);
 for(let j=-5;j<=5;j++)rod(common,rust,[j*1.61-.041,6.83+dy,-24.2],[j*1.61+.041,6.83+dy,-24.2],.196,.196,12);
}
for(let j=0;j<2;j++){
 const sign=j?-1:1,x=sign*16.1,z=j?-10.7:-13.8,w=j?6.4:5.33;
 b(brick[j+1],x,1.91,z,w,3.81,10.2);
 b(iron,x,3.80,z,w+.31,.19,10.88);
 for(let k=0;k<5;k++){
  b(dark,x-w*.38+k*w*.19,2.48,z+5.13,w*.115,.79,.086);
  b(teal,x-w*.38+k*w*.19,2.48,z+5.183,.035,.79,.045);
 }
 for(let k=0;k<8;k++)b(ochre,x-w*.437+k*w*.125,3.95,z,.09,.20,10.92);
}
for(let i=0;i<8;i++){
 const x=-31+i*9.4,z=-40-seed(i*7)*7,w=7+seed(i*11)*4,h=5+seed(i*9)*7;
 b(brick[i%5],x,h*.5,z,w,h,4.43);
 b(w%2>1?teal:dark,x,h+.02,z,w+.5,.29,4.57);
 if(i%3===1){rod(common,dark,[x,h,z],[x,h+4,z],.55,.48,12);rod(common,iron,[x,h+3.82,z],[x,h+4,z],.61,.61,12);}
}
const loader=new GLTFLoader();
const names=['wsc-prop-041-industrial-tank','wsc-prop-056-plant-pot-distance','wsc-prop-013-tall-industrial-lamp','wsc-prop-009-stacked-pallets','wsc-prop-014-far-planting'];
const [tank,plant,lamp,pallets,planting]=await Promise.all(names.map(async n=>(await loader.loadAsync('../../public/assets/wildshard-art/'+n+'.glb')).scene));
place(tank,7.65,0,-19.35,.1);place(lamp,4.11,0,-17.17,Math.PI*.57);
place(pallets,8.15,0,-14.41,.49);place(pallets,-8.04,0,-5.71,-.18);
place(planting,9.07,0,-20.9,0);
pipe(common,rust,[[-5.68,.37,-2.62],[-5.68,-.31,-4.89],[-4.96,-.31,-5.62],[-3.45,-.31,-5.62],[-2.58,.15,-5.79],[-2.27,.65,-5.88]],.126,28);
for(const [x,z] of [[-5.68,-3.01],[-2.64,-5.77]]){
 b(iron,x,.17,z,.31,.39,.31);b(ochre,x,.035,z,.39,.085,.37);
}
for(const [x,z,a] of [[-9.4,3.25,.3],[9.32,-4.92,.82],[-9.41,-11.2,1.20],[9.25,-17.4,.1]])place(plant,x,0,z,a);
const basin=place(intakeBasin(),-.32,0,-4.90,.129);
const verts=[];for(let j=0;j<8;j++){
 const a=Math.PI*(j+.5)/4,b=Math.PI*(j+1.5)/4;
 verts.push(0,.85,0,1.538*Math.cos(b),.85,1.538*Math.sin(b),1.538*Math.cos(a),.85,1.538*Math.sin(a));
}
const surf=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3));
surf.setAttribute('uv',new T.Float32BufferAttribute(verts.filter((_,i)=>i%3!==1).map(v=>.5+v/3.08),2));
surf.computeVertexNormals();
const rc=document.createElement('canvas');rc.width=rc.height=256;
const ctx=rc.getContext('2d'),px=ctx.createImageData(256,256);
for(let y=0;y<256;y++)for(let x=0;x<256;x++){
 const u=x/256,v=y/256,src=Math.hypot((u-.26)*1.3,(v-.75)*.86);
 const wave=1.2*Math.sin(6.283*(15*src+.55*Math.sin(v*8.2)))+.40*Math.cos(6.283*(11*u+13*v))+.22*Math.cos(6.283*(30*u-18*v));
 const off=(y*256+x)*4;px.data.set([122+27*wave,153+29*wave,139+26*wave,255],off);
}
ctx.putImageData(px,0,0);const ripple=new T.CanvasTexture(rc);ripple.anisotropy=8;ripple.colorSpace=T.SRGBColorSpace;
const water=new T.MeshPhysicalMaterial({color:'#80b6a5',roughness:.215,metalness:.48,clearcoat:1,clearcoatRoughness:.19,bumpMap:ripple,bumpScale:.072,map:ripple});
const bsurf=new T.Mesh(surf,water);bsurf.position.copy(basin.position);bsurf.rotation.copy(basin.rotation);scene.add(bsurf);
for(let i=0;i<8;i++){
 const a=Math.PI*(i+1)/4+.129,x=-.32+2.55*Math.cos(a),z=-4.9+2.55*Math.sin(a);
 const p=b(i%2?ochre:faded,x,.018,z,.33,.026,.038);p.rotation.y=-a+Math.PI/2;
}
for(let i=0;i<320;i++){
 let x=(seed(i*39+7)-.5)*19.7,z=8-seed(i*25+8)*31;
 if(Math.abs(x)<2.1 || (x< -3.4&&x> -5.3) || Math.hypot(x+.32,z+4.9)<2.35)continue;
 const o=box(debris,pavement[i%7],x,.009,z,.016+seed(8*i)*.085,.013+seed(58*i)*.044,.02+seed(i*17)*.12);
 o.rotation.y=seed(i*42)*6.283;
}
for(const [label,sub,x,y,z] of [['03','PLUMB / INTAKE',-7.32,2.22,-.921],['07','RETURN SUMP',6.01,2.34,-10.341]]){
 const c=document.createElement('canvas');c.width=512;c.height=256;
 const g=c.getContext('2d');g.fillStyle='#dec3a0';g.fillRect(0,0,512,256);g.strokeStyle='#745449';g.lineWidth=11;g.strokeRect(12,12,488,232);
 g.fillStyle='#332e2c';g.font='bold 125px monospace';g.fillText(label,31,141);g.font='bold 42px sans-serif';g.fillText(sub,31,214);
 g.globalAlpha=.18;for(let j=0;j<3400;j++){g.fillStyle=j%3?'#6b4839':'#ded6c4';g.fillRect(seed(j*11)*512,seed(j*17)*256,.5+seed(j*41)*8,.4+seed(j*49)*3)}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const m=new T.Mesh(new T.PlaneGeometry(1.38,.69),new T.MeshStandardMaterial({map,roughness:.87}));
 m.position.set(x,y,z);scene.add(m);
}
const architecture=batch(common);scene.add(architecture,batch(debris));
scene.updateMatrixWorld(true);
const raycaster=new T.Raycaster(),p=new T.Vector3(),down=new T.Vector3(0,-1,0);
let probes=0,hits=0,min=Infinity,max=-Infinity;
// Two unobstructed ribbons outside the silhouette of the intake footprint.
for(const x of [-4.75,-4.45,-4.15,-3.85,-3.55,3.55,3.85,4.15,4.45,4.75])for(let j=0;j<71;j++){
 p.set(x,1.2,7.5-j*.38);raycaster.set(p,down);const h=raycaster.intersectObjects([slab,architecture],true)[0];
 probes++;if(h){hits++;min=Math.min(min,h.point.y);max=Math.max(max,h.point.y);}
}
const bounds=new T.Box3().setFromObject(basin,true),y=mounts.map(o=>o.position.y+.568);
const views={
 intake:{from:[.66,2.11,2.80],to:[-.32,2.23,-7.81]},
 crosscourt:{from:[8.10,3.49,-.69],to:[-2.38,2.02,-7.74]},
 perch:{from:[-4.84,3.12,2.39],to:[-6.86,3.26,-.73]},
};
const view=new URLSearchParams(location.search).get('view')??'intake',preset=views[view]??views.intake;
function render(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();camera.position.set(...preset.from);camera.lookAt(...preset.to);r.setSize(innerWidth,innerHeight);r.render(scene,camera);}
window.addEventListener('resize',render);render();
window.galleryProof=()=>({view,probes,hits,min,max,perches:mounts.length,perchDeckMeters:y,basinBounds:[bounds.min.toArray(),bounds.max.toArray()],draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
