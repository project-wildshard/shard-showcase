import * as T from 'three';
import {buildRainwoodCascade} from './rainwood-cascade.mjs';
import {sailStep,makeSurveySail} from './survey-sail.mjs';
import {createBridgewatchOutpost,outpostCanAdvance,outpostEntry,fire} from './bridgewatch-outpost.mjs';
import {makeRegionFormations} from './region-formations.mjs';
import {climate} from './frontier-climate.mjs';
import {coverGorgeChunk} from './gorge-ground-cover.mjs';
import {rampY,bridgeEntry,bridgeCanAdvance,HALF_ROUTE,RAMP} from "./wayfarer-traversal.mjs";
import {createWayfarerArches,ford} from './wayfarer-arches.mjs';
import {TILE,WATER,SPAWN,windowPlan,land,height,tileHeight,renderedHeight,treeSeeds,move,noise,clip,mix} from './world.mjs';

const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.10;renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;
document.body.prepend(renderer.domElement);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(62,innerWidth/innerHeight,.38,3300);
scene.fog=new T.FogExp2('#98afba',.00066);
const sail=makeSurveySail();camera.add(sail);scene.add(camera);
scene.add(new T.HemisphereLight('#d6e6f0','#6e7360',1.98));
const sun=new T.DirectionalLight('#ffe5b8',2.37);sun.position.set(-440,360,-240);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.26;sun.shadow.bias=-.00024;Object.assign(sun.shadow.camera,{left:-190,right:190,top:144,bottom:-144,near:2,far:710});sun.shadow.camera.updateProjectionMatrix();scene.add(sun,sun.target);
const tiles=new Map(),offset=new T.Vector2(),liveWorld=new T.Group();
scene.add(liveWorld);
const wayfarer=createWayfarerArches();liveWorld.add(wayfarer.mesh);
const outpost=createBridgewatchOutpost();liveWorld.add(outpost.root);
const cascade=buildRainwoodCascade();liveWorld.add(cascade.root);
const coals=new T.Mesh(new T.SphereGeometry(.62,17,10),new T.MeshStandardMaterial({color:'#7f4d3c',emissive:'#b33e19',emissiveIntensity:.38,roughness:.91}));
coals.position.set(fire.x,fire.y-.01,fire.z);coals.scale.set(1,.27,1);liveWorld.add(coals);
const flame=new T.Mesh(new T.ConeGeometry(.385,.55,13).translate(0,.21,0),new T.MeshBasicMaterial({color:'#e08a3a',transparent:true,opacity:.76,side:T.DoubleSide}));
flame.position.set(fire.x,fire.y+.14,fire.z);liveWorld.add(flame);
const rampSurface=new T.MeshStandardMaterial({color:'#a2967f',roughness:.93,side:T.DoubleSide});
for(const [a,b] of [[ford.west-RAMP,ford.west],[ford.east,ford.east+RAMP]]){
 const pos=[],ix=[];
 for(let i=0;i<=32;i++){
  const x=mix(a,b,i/32);
  for(const dz of [-HALF_ROUTE,0,HALF_ROUTE])pos.push(x,rampY(x,ford.z+dz)+.025,ford.z+dz);
  if(i)for(let j=0;j<2;j++){const k=i*3+j;ix.push(k-3,k,k-2,k,k+1,k-2);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setIndex(ix);g.computeVertexNormals();
 const ramp=new T.Mesh(g,rampSurface);ramp.receiveShadow=true;liveWorld.add(ramp);
}
const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.93});
material.onBeforeCompile=(s)=>{
 s.uniforms.frontierOrigin={value:offset};
 s.vertexShader='uniform vec2 frontierOrigin; varying vec3 pFrontier;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
 '#include <worldpos_vertex>\n pFrontier=(modelMatrix*vec4(transformed,1.)).xyz+vec3(frontierOrigin.x,0.,frontierOrigin.y);');
 s.fragmentShader=`varying vec3 pFrontier;
 float ftHash(vec2 p){vec3 q=fract(p.xyx*vec3(.1131,.1073,.1171));q+=dot(q,q.yzx+21.31);return fract((q.x+q.y)*q.z);}
 float ftN(vec2 q){vec2 a=floor(q),p=fract(q);p=p*p*(3.-2.*p);return mix(mix(ftHash(a),ftHash(a+vec2(1.,0.)),p.x),mix(ftHash(a+vec2(0.,1.)),ftHash(a+1.),p.x),p.y);}
 `+s.fragmentShader.replace('#include <normal_fragment_begin>',`
 #include <normal_fragment_begin>
 {
 vec3 p=pFrontier;vec2 t=p.xz;
 vec3 plane=normalize(cross(dFdx(p),dFdy(p)));
 float rock=1.-smoothstep(.39,.80,abs(plane.y));
 float rooms=ftN(t*.034),strata=ftN(vec2(p.x*.14+p.z*.07,p.y*.19));
 float rib=smoothstep(.44,.81,.5+.5*sin(p.y*.88+p.x*.098+2.9*rooms));
 float mineral=rock*(.26+.35*strata+.23*rib);
 float pix=max(length(dFdx(t)),length(dFdy(t)));
 float grain=(ftN(t*1.9)-.5)*(1.-smoothstep(.36,1.8,pix));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.305,.296,.262),mineral)*(.81+.35*rooms+.33*grain);
 }`);
};
material.customProgramCacheKey=()=>'frontier-local-rock-1';
const frost=new T.Color('#b5c0bd'),ochre=new T.Color('#a26e44'),moss=new T.Color('#3d694d');
const low=new T.Color('#49633d'),lush=new T.Color('#52754b'),dry=new T.Color('#92845c'),stone=new T.Color('#938d75'),high=new T.Color('#b5ad93'),shore=new T.Color('#797762');
function ground(cx,cz,n){
 const p=[],colors=[],ix=[];
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  const x=(cx+i/n)*TILE,z=(cz+j/n)*TILE,v=land(x,z),y=tileHeight(cx,cz,i,j,n);
  const c=low.clone().lerp(lush,clip(v.moisture*1.27)).lerp(dry,noise(x*.004,z*.004)*.49);
  const eco=climate(x,z,v),w=eco.w;
  c.lerp(moss,w[2]*.76).lerp(ochre,w[1]*.82).lerp(frost,w[0]*.88);
  if(y<WATER+10)c.lerp(shore,clip((WATER+10-y)/13)*.78);
  c.lerp(stone,clip((y-66)/71)*.68*(1.-w[0]*.6)).lerp(high,clip((y-135)/82)*.60*(1.-w[0]*.58));
  if(i&&j){const k=j*(n+1)+i,a=k-n-1;ix.push(a-1,k-1,a,a,k-1,k);}
  p.push(i*TILE/n,y,j*TILE/n);colors.push(...c.toArray());
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(ix);
 g.computeVertexNormals();
 // Analytic normals are shared at borders regardless of tessellation.
 const normal=g.attributes.normal;
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  const x=(cx+i/n)*TILE,z=(cz+j/n)*TILE,a=height(x-2,z)-height(x+2,z),b=height(x,z-2)-height(x,z+2),l=Math.hypot(a,4,b);
  normal.setXYZ(j*(n+1)+i,a/l,4/l,b/l);
 }
 g.computeBoundingSphere();
 const mesh=new T.Mesh(g,material);mesh.receiveShadow=true;return mesh;
}
const bark=new T.MeshStandardMaterial({color:'#5a4734',roughness:.94}),leaf=[
 new T.MeshStandardMaterial({color:'#3d5839',roughness:.87}),
 new T.MeshStandardMaterial({color:'#68723c',roughness:.87}),
 new T.MeshStandardMaterial({color:'#2e503d',roughness:.9})];
const stem=new T.CylinderGeometry(.039,.087,1,7).translate(0,.5,0);
function crown(seed){
 const g=new T.IcosahedronGeometry(1,2),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  const f=.88+.19*noise(13*x+y*5.4+seed,14*z+2.4*y,SEED_ART+seed);
  p.setXYZ(i,x*f,y*f,z*f);
 }
 g.computeVertexNormals();return g;
}
const SEED_ART=289731;
const shapes=[crown(1),crown(2),crown(3)],m=new T.Matrix4(),q=new T.Quaternion(),v=new T.Vector3(),s=new T.Vector3();
function makeVeg(cx,cz,r,nSeg){
 const p=treeSeeds(cx,cz).filter(a=>{const c=climate(a.x,a.z);return c.w[0]<.40&&c.w[1]<.52;});
 const group=new T.Group();
 if(!p.length)return group;
 const trunks=new T.InstancedMesh(stem,bark,p.length);
 const lobes=shapes.map((shape,k)=>new T.InstancedMesh(shape,leaf[k],p.length*(r<=2?3:1)));
 const n=[0,0,0];
 for(const [i,a] of p.entries()){
  const x=a.x-cx*TILE,z=a.z-cz*TILE,h=a.scale,north=a.kind===1,rot=a.rot;
  const root=renderedHeight(cx,cz,a.x,a.z,nSeg);
  q.setFromAxisAngle(v.set(0,1,0),rot);
  trunks.setMatrixAt(i,m.compose(v.set(x,root-.4,z),q,s.set(h*.55,h*.75,h*.55)));
  for(let w=0;w<3;w++)for(let k=0;k<(r<=2?3:1);k++){
   const t=(k*.666+w*.333)*Math.PI*2+rot,shift=(w===2?.09:.155)*h*(k===0?.67:1),radius=h*(north?.225:.267)*(w===2?.71:1)-k*.055;
   lobes[w].setMatrixAt(n[w]++,m.compose(v.set(x+Math.cos(t)*shift,root+h*(.54+.127*w)+k*h*.030,z+Math.sin(t)*shift),q,s.set(radius*1.08,radius*(north?1.31:.68),radius)));
  }
 }
 group.add(trunks,...lobes);return group;
}

const water=new T.Mesh(new T.PlaneGeometry(TILE*13,TILE*13).rotateX(-Math.PI/2),new T.ShaderMaterial({
 uniforms:{clock:{value:0},origin:{value:offset},fogColor:{value:new T.Color('#98afba')}},
 vertexShader:`varying vec3 surf; void main(){vec4 q=modelMatrix*vec4(position,1.);surf=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
 fragmentShader:`uniform float clock;uniform vec2 origin;uniform vec3 fogColor;varying vec3 surf;
 void main(){
 vec2 p=surf.xz+origin;
 float a=sin(p.x*.232+p.y*.27-clock*1.1),b=sin(p.x*.13-p.y*.34-clock*.71),c=sin(p.x*.92+p.y*.63-clock*1.8);
 vec3 N=normalize(vec3(.018*a+.025*c,1.0,.023*b+.016*a));
 vec3 V=normalize(cameraPosition-surf);
 float f=pow(1.-clamp(dot(N,V),0.,1.),3.1),sun=pow(max(0.,dot(reflect(-normalize(vec3(-.65,.5,-.4)),N),V)),105.);
 float stream=.5+.5*sin(p.y*.135+(p.x*.04+a*.27)+clock*.5);
 float glint=pow(max(0.,a*b*c),6.)*(1.-f);
 vec3 rgb=mix(vec3(.049,.174,.145)+vec3(.048,.075,.063)*stream,vec3(.24,.405,.467),f*.79)+vec3(.57,.5,.32)*sun+vec3(.10,.17,.15)*glint;
 float d=distance(cameraPosition,surf);
 rgb=mix(rgb,fogColor,1.-exp(-d*d*.0000004356));
 gl_FragColor=vec4(rgb,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
}));
water.position.y=WATER;scene.add(water);
const sky=new T.Mesh(new T.SphereGeometry(3130,52,27),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{clock:{value:0}},
 vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 d;uniform float clock;
 float h(vec2 q){vec3 p=fract(q.xyx*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
 float n(vec2 p){vec2 u=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(u),h(u+vec2(1.,0.)),f.x),mix(h(u+vec2(0.,1.)),h(u+1.),f.x),f.y);}
 void main(){
 vec3 v=normalize(d);float u=clamp(v.y,0.,1.);
 vec3 col=mix(vec3(.59,.70,.72),vec3(.139,.336,.52),pow(u,.55));
 vec3 ss=normalize(vec3(-.59,.48,-.41));float s=clamp(dot(v,ss),0.,1.);
 col+=vec3(.86,.59,.35)*pow(s,14.)*.40+vec3(.9,.76,.50)*smoothstep(.9991,.9997,s);
 if(u>.018){vec2 p=v.xz/(u+.18)*3.0+vec2(clock*.0074,.04);
 float cloud=n(p)*.55+n(p*2.18+7.)*.26+n(p*5.27-12.)*.14+n(p*13.1)*.05;
 float veil=smoothstep(.48,.68,cloud)*smoothstep(.02,.52,u)*.88;
 col=mix(col,mix(vec3(.56,.64,.69),vec3(.91,.90,.84),smoothstep(.59,.79,cloud)),veil);}
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
}));
sky.renderOrder=-10;scene.add(sky);

const mode=new URLSearchParams(location.search).get('entry'),vista=mode==='wayfarer',crossing=mode==='bridge-west';
const expeditions={
 'rainwood':{x:305,z:3490,yaw:3.14159,pitch:-.085},
 'rainwood-falls':{x:214,z:3270,yaw:.923,pitch:.20},
 'ochre':{x:-385,z:17850,yaw:3.45575,pitch:-.085},
 'whitecrown':{x:180,z:-16640,yaw:0,pitch:-.085},
};
const entry=mode==='bridgewatch'?outpostEntry:expeditions[mode]??(crossing?bridgeEntry:vista?{x:-76,z:-215,yaw:Math.atan2(ford.x+76,ford.z+215),pitch:-.028}:SPAWN);
let state={...entry,y:rampY(entry.x,entry.z),vy:0},seen=new Set(),newChunks=0,gone=0,zone='',active=false,flying=false,drag,last=0,t=0;
function stream(force=false){
 const p=windowPlan(state.x,state.z),k=p.cx+':'+p.cz;if(!force&&zone===k)return;
 zone=k;offset.set(p.cx*TILE,p.cz*TILE);seen.add(k);liveWorld.position.set(-offset.x,0,-offset.y);
 sun.target.position.set(ford.x-offset.x,21,ford.z-offset.y);
 sun.position.copy(sun.target.position).add(new T.Vector3(-322,268,-268));
 renderer.shadowMap.needsUpdate=true;
 const needed=new Map(p.tiles.map(a=>[a.key,a]));
 for(const [k,old] of tiles){
  const a=needed.get(k);
  if(a&&old.n===a.n&&old.detailed===(a.ring<=1)&&old.formed===(a.ring<=3))continue;
  liveWorld.remove(old.group);old.mesh.geometry.dispose();old.detail?.mesh.geometry.dispose();old.forms?.mesh.geometry.dispose();old.group.traverse(o=>{if(o.isInstancedMesh)o.dispose();});tiles.delete(k);gone++;
 }
 for(const a of p.tiles){
  if(tiles.has(a.key))continue;
  const group=new T.Group(),mesh=ground(a.x,a.z,a.n);
  group.position.set(a.x*TILE,0,a.z*TILE);group.add(mesh,makeVeg(a.x,a.z,a.ring,a.n));
  const detailed=a.ring<=1,detail=detailed?coverGorgeChunk(a.x,a.z,a.n):null;
  if(detail&&(detail.tufts||detail.slabs))group.add(detail.mesh);
  const formed=a.ring<=3,forms=formed?makeRegionFormations(a.x,a.z,a.n):null;
  if(forms)group.add(forms.mesh);
  liveWorld.add(group);tiles.set(a.key,{group,mesh,n:a.n,detailed,detail,formed,forms});newChunks++;
 }
}
function look(){
 camera.position.set(state.x-offset.x,state.y+1.72,state.z-offset.y);
 const y=state.yaw,p=state.pitch;
 camera.lookAt(camera.position.x+Math.sin(y)*Math.cos(p),camera.position.y+Math.sin(p),camera.position.z+Math.cos(y)*Math.cos(p));
 sky.position.copy(camera.position);
}
const keys=new Set(),button=document.querySelector('#walk'),launch=document.querySelector('#sail'),ui=document.querySelector('#telemetry'),hearth=document.querySelector('#hearth'),waystation=document.querySelector('#waystation');
let discovered=false;try{discovered=localStorage.getItem('wildshard-frontier-bridgewatch-discovered')==='1';}catch{}
const nearFire=()=>Math.hypot(state.x-fire.x,state.z-fire.z)<3.36&&Math.abs(state.y-fire.y)<1.2;
function recordWaystation(){
 if(!active||flying||!nearFire())return;
 discovered=true;
 try{localStorage.setItem('wildshard-frontier-bridgewatch-discovered','1');}catch{}
}
hearth.onclick=recordWaystation;
window.addEventListener('keydown',e=>{if(e.code==='KeyE'&&!e.repeat)recordWaystation();});
function toggleSail(){
 if(!active)return;
 flying=!flying;sail.visible=flying;
 launch.textContent=flying?'Stow survey sail':'Raise survey sail';
 if(!flying)state.vy=0;
}
launch.onclick=toggleSail;
window.addEventListener('keydown',e=>{if(e.code==='KeyG'&&!e.repeat)toggleSail();});
const onkey=e=>['KeyC','KeyW' ,'KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code);
window.addEventListener('keydown',e=>{if(active&&onkey(e)){keys.add(e.code);e.preventDefault();}});
window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',()=>keys.clear());
button.onclick=()=>{active=!active;button.textContent=active?'Pause exploration':'Walk the frontier';launch.hidden=!active;if(!active)keys.clear();};
const cv=renderer.domElement;
cv.addEventListener('pointerdown',e=>{if(!active)return;drag=[e.clientX,e.clientY,e.pointerId];cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag[2])return;
 state.yaw-=(e.clientX-drag[0])*.005;state.pitch=clip(state.pitch-(e.clientY-drag[1])*.004,-1.22,1.22);drag=[e.clientX,e.clientY,e.pointerId];});
for(const event of ['pointerup','pointercancel'])cv.addEventListener(event,()=>{drag=null;});
document.querySelectorAll('[data-k]').forEach(el=>{
 const k=el.dataset.k;
 el.onpointerdown=e=>{if(active)keys.add(k);el.setPointerCapture(e.pointerId);};
 el.onpointerup=el.onpointercancel=()=>keys.delete(k);
});
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
function frame(now){
 const dt=last?Math.min(.22,(now-last)/1000):0;last=now;t+=dt;
 if(active){
  const input={forward:keys.has('KeyW')||keys.has('ArrowUp'),back:keys.has('KeyS')||keys.has('ArrowDown'),left:keys.has('KeyA')||keys.has('ArrowLeft'),
   right:keys.has('KeyD')||keys.has('ArrowRight'),fast:keys.has('ShiftLeft')||keys.has('ShiftRight'),jump:keys.has('Space'),climb:keys.has('Space'),descend:keys.has('KeyC')};
  const n=Math.max(1,Math.ceil(dt/.049));
  for(let i=0;i<n;i++)state=flying?sailStep(state,input,dt/n,rampY):move(state,input,dt/n,rampY,(s,x,z)=>bridgeCanAdvance(s,x,z)&&outpostCanAdvance(s,x,z));
  if(flying){sail.rotation.z=.075*Math.sin(t*2.15)+((input.right?1:0)-(input.left?1:0))*.13;sail.position.y=.023*Math.sin(t*5.1);}
 }
 stream();look();
 flame.scale.set(.73+.27*Math.sin(t*9.1),.81+.21*Math.sin(t*7.31+.2),.72+.23*Math.cos(t*8.35));
 waystation.textContent=discovered?'Waystation recorded: Bridgewatch Hollow':nearFire()?'Press E to record Bridgewatch Hollow':'';
 hearth.hidden=!active||flying||!nearFire()||discovered;
 water.material.uniforms.clock.value=t;sky.material.uniforms.clock.value=t;
 cascade.root.visible=Math.abs(state.z-3340)<2400;cascade.update(t,innerHeight);
 renderer.render(scene,camera);
 ui.textContent=climate(state.x,state.z).name+' · '+tiles.size+' live terrain chunks · '+Math.round(state.x)+', '+Math.round(state.z)+' m';
 requestAnimationFrame(frame);
}
stream(true);look();renderer.render(scene,camera);
window.frontierState=()=>({player:{...state},region:climate(state.x,state.z).name,active,travelMode:flying?'survey sail':'walking',liveChunks:tiles.size,residentSpanMetres:11*TILE,vegetationTufts:[...tiles.values()].reduce((a,v)=>a+(v.detail?.tufts??0),0),formations:[...tiles.values()].reduce((a,v)=>{a.hoodoos+=v.forms?.hoodoos??0;a.moraines+=v.forms?.moraines??0;a.karst+=v.forms?.karst??0;return a;},{hoodoos:0,moraines:0,karst:0}),
 waystationRecorded:discovered,hearthDistance:Math.hypot(state.x-fire.x,state.z-fire.z),outpost:outpost.receipt,cascade:cascade.receipt,entry:mode==='bridgewatch'?'Bridgewatch Hollow':crossing?'West approach to the arches':vista?'Wayfarer overlook':'Original frontier field',landmark:{...wayfarer.receipt,sceneryOnly:false,crossingIntegrated:true},visitedChunks:[...seen],origin:[offset.x,offset.y],created:newChunks,disposed:gone,fpsTriangles:renderer.info.render.triangles});
document.documentElement.dataset.ready='true';
requestAnimationFrame(frame);
