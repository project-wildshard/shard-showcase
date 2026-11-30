import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,mouth,fern,rod,seed} from './kit.mjs';

const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.05,210);
const renderer=new T.WebGLRenderer({antialias:true});
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.015;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(renderer.domElement);
scene.fog=new T.FogExp2('#b4c5b7',.0102);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer);
scene.environment=pm.fromScene(env,.13).texture;scene.environmentIntensity=.47;env.dispose();pm.dispose();
const sky=new T.Mesh(new T.SphereGeometry(165,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 p;
 float h(vec2 p){return fract(sin(dot(p,vec2(121.3,67.5)))*43758.55);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 d=normalize(p);float e=max(0.,d.y);vec2 q=d.xz/(.16+e)*2.21;vec3 b=mix(vec3(.94,.75,.55),vec3(.086,.32,.54),smoothstep(0.,.85,sqrt(e)));
 float a=n(q*.61)*.43+n(q*1.55)*.31+n(q*3.05)*.16+n(q*7.04)*.10;
 float m=smoothstep(.57,.68,a)*smoothstep(.04,.24,e);
 vec3 c=mix(vec3(.73,.66,.58),vec3(1.,.89,.72),smoothstep(.48,.76,a));
 gl_FragColor=vec4(mix(b,c,m*.88),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;scene.add(sky);
const hemi=new T.HemisphereLight('#c8e0fa','#826747',.91);
const sun=new T.DirectionalLight('#ffdaaa',2.59);sun.position.set(-16,27,24);sun.target.position.set(0,0,-8);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-39,right:39,top:36,bottom:-33,near:1,far:115});
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.04;sun.shadow.bias=-.00015;scene.add(hemi,sun,sun.target);

// South mouth [−200, 0, 74] is the local origin; negative Z leads into the Rock.
const ceilProfile=[[0,2.8,2.0],[-2,3.1,2.15],[-7,3.35,2.30],[-15,3.18,2.05],[-22,4.4,3.35]];
const run=z=>-.272727*Math.max(0,-z);
const shale=new T.Color('#8b6848'),rich=new T.Color('#c19768'),clay=new T.Color('#76523a');
const moss=new T.Color('#737747'),stem=new T.Color('#46563b'),pathColor=new T.Color('#9b7955');
function geometry(v,c,ii){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ii);g.computeVertexNormals();return g;
}
function finish(m){
 m.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vNook;').replace('#include <begin_vertex>','#include <begin_vertex>\nvNook=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vNook;
float rHash(vec3 p){return fract(sin(dot(p,vec3(71.4,113.6,29.9)))*43758.54);}
float rNoise(vec3 q){
vec3 i=floor(q), f=fract(q);f=f*f*(3.-2.*f);
return mix(mix(mix(rHash(i),rHash(i+vec3(1,0,0)),f.x),mix(rHash(i+vec3(0,1,0)),rHash(i+vec3(1,1,0)),f.x),f.y),
mix(mix(rHash(i+vec3(0,0,1)),rHash(i+vec3(1,0,1)),f.x),mix(rHash(i+vec3(0,1,1)),rHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}`).replace('#include <color_fragment>',`#include <color_fragment>
float aa=rNoise(vNook*.72),bb=rNoise(vNook*22.15),cc=rNoise(vNook*6.89);
float rib=sin((vNook.y+vNook.x*.087)*11.+aa*2.5+cc*.8);
float shadow=1.-.18*pow(.5+.5*rib,8.);
diffuseColor.rgb*=shadow*(.69+.43*aa+.19*bb+.17*cc);`);
 };return m;
}
const rockmat=finish(new T.MeshStandardMaterial({vertexColors:true,roughness:.97,side:T.DoubleSide}));
function addRock(v,c,ii,name,shadow=true){
 const o=new T.Mesh(geometry(v,c,ii),rockmat);o.name=name;o.receiveShadow=true;o.castShadow=shadow;scene.add(o);return o;
}
function crag(lip){
 const p=[],co=[],ix=[],n=54,t=new T.Color();
 const pos=lip.children[0].geometry.attributes.position, col=lip.children[0].geometry.attributes.color;
 const layers=[[-1.92,4.5,4.45,-.21],[-3.05,5.4,5.2,-.48],[-4.29,6.7,5.8,-1.13],[-5.5,8.65,6.29,-2.32],
  [-6.73,9.74,6.51,-3.15],[-7.8,10.53,7.1,-3.69],[-9.43,12.55,8.17,-4.8],[-10.59,14.05,8.86,-5.11],
  [-11.43,15.21,10.25,-5.44],[-12.4,16.28,10.12,-5.87],[-13.75,16.42,11.48,-6.19],
  [-15.36,17.41,11.86,-7.35],[-17.30,18.51,13.13,-8.75],[-19.3,18.35,14.71,-9.28],[-21.65,17,15.28,-10.17],
  [-24.0,17.28,16.0,-10.37],[-28.3,18.69,15.95,-10.50],[-32.0,19.52,15.86,-10.7],[-35.0,17.94,14.02,-11.57]];
 for(let j=0;j<layers.length;j++)for(let i=0;i<=n;i++){
  const [z,w,h,cx]=layers[j],a=Math.PI*i/n;
  const bump=1+.07*Math.sin(a*9+.27*j)+.046*Math.sin(a*19+j*.37)+.047*Math.cos(a*6-.80*j);
  const x=cx+w*Math.cos(a)*bump,y=-.18+h*Math.pow(Math.sin(a),.82)*bump,zz=z+.59*Math.sin(a*7+.37*j)+.19*Math.sin(a*18);
  if(j===0){
   const k=pos.count-n-1+i;p.push(pos.getX(k),pos.getY(k),pos.getZ(k));co.push(col.getX(k),col.getY(k),col.getZ(k));continue;
  }
  p.push(x,y,zz);const deposits=.30+.26*Math.cos(y*5.1+x*.54)+.11*Math.sin(z*.67+x*.32);
  t.copy(shale).lerp(rich,deposits).lerp(clay,.14+.12*Math.sin(y*12.7+x*.43)).lerp(moss,Math.max(0, .21+.33*Math.sin(x*.71+z*.44))*Math.max(.03,Math.sin(a)-.11));
  t.multiplyScalar(.89+.22*seed(i*9+j*27));co.push(t.r,t.g,t.b);
  if(i&&j){const k=j*(n+1)+i, a=k-n-2;ix.push(a,k-1,a+1,a+1,k-1,k)}
 }
 addRock(p,co,ix,'South Rock exposed bedding');
}
const lip=mouth();lip.traverse(o=>{if(o.isMesh) finish(o.material)});scene.add(lip);crag(lip);
{
 const v=[],c=[],ix=[],n=54,t=new T.Color();
 const pos=lip.children[0].geometry.attributes.position,col=lip.children[0].geometry.attributes.color;
 for(let j=0;j<=72;j++)for(let i=0;i<=n;i++){
  const z=-2.28-j*.265,a=Math.PI*i/n,bc=ceilProfile.findIndex(k=>k[0]<=z),b=ceilProfile[Math.max(1,bc)],f=ceilProfile[Math.max(0,bc-1)];
  const u=Math.max(0,Math.min(1,(z-f[0])/(b[0]-f[0])));
  const h=T.MathUtils.lerp(f[1],b[1],u),w=T.MathUtils.lerp(f[2],b[2],u);
  const ripple=1+.037*Math.sin(13*a+z*.83)+.022*Math.cos(a*6-z*.71);
  const x=w*Math.cos(a)*ripple-.19*(Math.sin(a)**2),y=run(z)-.055+h*Math.sin(a)*ripple;
  if(j===0){v.push(pos.getX(i),pos.getY(i),pos.getZ(i));c.push(col.getX(i),col.getY(i),col.getZ(i));continue}
  v.push(x,y,z);t.copy(shale).lerp(clay,.36+.22*Math.cos(z*.93+a*17)).multiplyScalar(.82+.19*seed(i*17+j*33));c.push(t.r,t.g,t.b);
  if(i&&j){const k=j*(n+1)+i,b=k-n-2;ix.push(b,k-1,b+1,b+1,k-1,k)}
 }
 addRock(v,c,ix,'First 21 m of the existing slope profile',false);
 const backColor=new T.Color('#271f19'),vv=[0,-5.78,-21.31],cc=[backColor.r,backColor.g,backColor.b],tt=[];
 for(let i=0;i<=n;i++){
  const j=v.length/3-(n+1)+i;vv.push(v[j*3],v[j*3+1],v[j*3+2]-.02);cc.push(backColor.r,backColor.g,backColor.b);
  if(i)tt.push(0,i,i+1);
 }
 // Dark cinema backing at the cropped end, not a blockage or game collision.
 addRock(vv,cc,tt,'Art-camera backing at the crop boundary',false);
}
const tints=new T.Color(),v=[],c=[],ix=[],n=121,m=123;
function groundY(x,z){
 if(z<=0&&Math.abs(x)<2.65)return run(z);
 const w=Math.abs(x-(.3+3.5*Math.sin(z*.057)));const trail=Math.exp(-w*w*.055);
 return (1-trail)*(.24*Math.sin(x*.34+z*.52)+.23*Math.cos(x*.18-z*.25)+.15*Math.sin(z*.99))-.026;
}
for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
 const x=-55+i*110/n,z=j<=26?(j-26)*22.1/26:(j-26)*82.9/(m-26);
 // The ground around the cave meets the carved ramp only beneath the crag.
 const y=groundY(x,z);
 const trace=Math.abs(x-(.3+3.5*Math.sin(z*.057)));
 v.push(x,y,z);tints.copy(pathColor).lerp(moss,Math.min(.80,.16+trace*.091)).lerp(stem,Math.min(.49,trace*.043));
 tints.multiplyScalar(.90+.16*seed(i*913+j*563));c.push(tints.r,tints.g,tints.b);
 if(i&&j){const k=j*(n+1)+i,b=k-n-2;ix.push(b,k-1,b+1,b+1,k-1,k)}
}
const floor=addRock(v,c,ix,'Weathered path and crag apron',false);
const path=new T.Group(),harsh=mat('#977755'),mellow=mat('#b09471'),lowGreen=mat('#44582e'),ochre=mat('#977143'),steel=mat('#4f4d3b',.74,.28);
const gL=new T.MeshStandardMaterial({color:'#edba61',emissive:'#da7636',emissiveIntensity:1.65,roughness:.54});
for(const [x,z] of [[-2.31,.38],[2.29,.29],[-1.98,-5.81],[1.78,-12.25]]){
 const y=groundY(x,z);
 rod(path,steel,[x,y+.02,z],[x,y+1.13,z],.048,.029,7);
 box(path,steel,x,y+1.20,z,.214,.29,.214);
 box(path,gL,x,y+1.205,z,.172,.159,.229);
 box(path,ochre,x,y+1.352,z,.237,.061,.237);
 const lamp=new T.PointLight('#ffa864',16,6.6,2);lamp.position.set(x,y+1.255,z+.12);scene.add(lamp);
}
for(let i=0;i<410;i++){
 const x=(seed(i*91+7)-.5)*40,z=.35+seed(i*53+9)*22,w=Math.abs(x-(.3+3.5*Math.sin(z*.057)));
 if(w<1.60||i%4!==2&&w<4)continue;
 const o=new T.Mesh(new T.IcosahedronGeometry(.025+seed(i*127+41)**2*.20,1),i%3?harsh:mellow);
 o.position.set(x,groundY(x,z)+.024,z);o.scale.set(1.3,.45,.67);o.rotation.y=seed(i*88)*6.28;path.add(o);
 if(i%4===2)for(let j=0;j<6;j++){
  const xx=x+(seed(i*29+j*13)-.5)*.8,zz=z+(seed(i*23+j*41)-.5)*.54,yy=groundY(xx,zz),h=.075+seed(i*37+j*49)*.36;
  rod(path,j%3?lowGreen:ochre,[xx,yy,zz],[xx+h*.26,yy+h,zz+.13],.020,.0025,4);
 }
}
scene.add(batch(path));
const loader=new GLTFLoader();
const names=['wsc-prop-046-conifer-tree-far','wsc-prop-012-deciduous-tree-far','wsc-prop-036-landscape-boulder','wsc-prop-047-wildflower-clump','wsc-prop-049-cache-chest','wsc-module-016-rock-lookout-platform'];
const [fir,tree,boulder,flowers,cache,look]=await Promise.all(names.map(async n=>(await loader.loadAsync('../../public/assets/wildshard-art/'+n+'.glb')).scene));
const bounds=o=>new T.Box3().setFromObject(o,true);
function place(src,x,y,z,r=0,s=1,ground=true){
 const o=src.clone(true);o.position.set(x,y,z);o.rotation.y=r;o.scale.setScalar(s);
 if(ground)o.position.y+=y-bounds(o).min.y;
 o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});scene.add(o);return o;
}
function repeat(src,rows){
 src.updateMatrixWorld(true);const low=bounds(src).min.y,t=new T.Object3D(),m=new T.Matrix4();
 src.traverse(o=>{
  if(!o.isMesh)return;const r=new T.InstancedMesh(o.geometry,o.material,rows.length);
  rows.forEach(([x,y,z,a,s],i)=>{t.position.set(x,y-s*low,z);t.scale.setScalar(s);t.rotation.y=a;t.updateMatrix();r.setMatrixAt(i,m.multiplyMatrices(t.matrix,o.matrixWorld))});
  r.castShadow=true;r.receiveShadow=true;scene.add(r);
 });
}
const ferns=fern();
const fernRows=[[2.79,.44,1.12],[-3.18,.48,1],[-3.49,1.56,.79],[-4.84,3.9,1.22],[4.66,4.81,.81],[6.48,8.01,1.06],
 [-5.63,8.94,.94],[-4.05,12.24,1.12],[5.6,13.94,1.23],[10.0,21.8,1.14],[7.8,5.9,.90],[3.96,1.17,.85]];
repeat(ferns,fernRows.map(([x,z,s],i)=>[x,groundY(x,z),z,seed(i*15)*6.28,s]));
repeat(fir,Array.from({length:47},(_,i)=>{
 const x=(i%2?1:-1)*(11.3+seed(i*87)*35),z=seed(i*67)*58-3.2;
 return [x,groundY(x,z),z,seed(i*31)*6.28,.81+seed(i*45)*.72];
}));
repeat(tree,[[-15,0,8,.4,.99],[14.9,0,21,2.1,1.07],[-11,0,27,-1.9,1.3],[24,0,30,.8,1.2]]);
for(let i=0;i<fernRows.length;i++){
 const [x,z,s]=fernRows[i];place(boulder,x+.29,groundY(x,z),z-.42,seed(i*14)*6.28,.27+.36*seed(i*28));
 if(i%3===0)place(flowers,x+.58,groundY(x,z),z+.42,seed(i*29)*6.28,.81);
}
place(cache,-6.7,groundY(-6.7,4.12),4.12,.27,.91);
place(look,-10,16,-34,0,1,false);

scene.updateMatrixWorld(true);
const hitRay=new T.Raycaster(),down=new T.Vector3(0,-1,0),pr=new T.Vector3();
let tries=0,hits=0,delta=0;
for(let k=0;k<=92;k++)for(let j=-2;j<=2;j++){
 const z=-10.38+k*.278,x=j*.33;pr.set(x,2.0,z);hitRay.set(pr,down);
 const hit=hitRay.intersectObject(floor,false)[0];tries++;
 if(hit){hits++;if(z<-.35)delta=Math.max(delta,Math.abs(hit.point.y-run(z)))}
}
for(let j=0;j<29;j++){
 const side=j%2?1:-1,z=seed(j*71+3)*16+1.34;
 const x=side*(5.32+seed(j*61+9)*7.8);
 place(flowers,x,groundY(x,z),z,seed(j*11)*6.28,.53+seed(j*117)*.58);
}
const eyes={
 approach:{from:[7.5,1.95,13.8],to:[-.4,2.8,-2.0]},
 threshold:{from:[.22,1.62,5.35],to:[-.24,1.44,-4.93]},
 fern:{from:[4.47,1.05,3.46],to:[2.8,.55,.50]},
};
const view=new URLSearchParams(location.search).get('view')??'approach',current=eyes[view]??eyes.approach;
function go(){
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();camera.position.set(...current.from);camera.lookAt(...current.to);
 sky.position.set(current.from[0],0,current.from[2]);renderer.setSize(innerWidth,innerHeight);renderer.render(scene,camera);
}
window.addEventListener('resize',go);go();
window.fernlockProof=()=>({view,tries,hits,maxRampDelta:delta,nominalGradeDeg:15.255,worldSouthMouth:[-200,0,74],ferns:fernRows.length,
 draws:renderer.info.render.calls,triangles:renderer.info.render.triangles});
document.documentElement.dataset.ready='true';
