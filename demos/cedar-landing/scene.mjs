import {rampLength,deckHeight} from './kit.mjs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';

const Q=new URLSearchParams(location.search),view=Q.get('view')||'arrival',archiveRail=Q.get('rail')==='archive',mobile=innerWidth/innerHeight<.72;
const shots={
 arrival:[[[-104.5,15.3,-12.5],[-113.8,13.2,-16.3]],[[-103.7,15.8,-12.7],[-112.8,13.3,-16.05]]],
 route:[[[-108.1,18.15,-24.25],[-113.05,12.55,-15.55]],[[-108.3,17.95,-25.1],[-112.1,12.59,-15.4]]],
 fins:[[[-110.58,13.37,-18.17],[-109.18,13.12,-21.23]],[[-110.02,13.37,-18.65],[-109.2,13.13,-21.21]]],
};
const [from,to]=shots[view][+mobile];
const camera=new T.PerspectiveCamera(mobile?(view==='route'?62:55):view==='arrival'?45:51,innerWidth/innerHeight,.057,280);
camera.position.set(...from);camera.lookAt(...to);
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.075;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
document.body.append(renderer.domElement);
const scene=new T.Scene();
scene.background=new T.Color('#a3b3b4');scene.fog=new T.FogExp2('#aab9bb',.0061);
const sky=new T.Mesh(new T.SphereGeometry(240,34,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{},
 vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;
 float h(vec2 x){return fract(sin(dot(x,vec2(117.7,311.7)))*43758.5453);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(dir);float e=max(0.,d.y);vec3 sky=mix(vec3(.89,.78,.62),vec3(.08,.29,.43),smoothstep(0.,.88,sqrt(e)));
 vec2 uv=d.xz/(e+.21)*2.7;float q=n(uv)*.44+n(2.*uv)*.29+n(uv*4.)*.19+n(uv*7.)*.08;
 sky=mix(sky,vec3(.90,.79,.64),smoothstep(.575,.725,q)*smoothstep(.022,.18,e)*.92);
 gl_FragColor=vec4(sky,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;sky.position.x=from[0];sky.position.z=from[2];scene.add(sky);
const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(room,.105).texture;scene.environmentIntensity=.32;room.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight('#d4e5ef','#6a5445',.98));
const sun=new T.DirectionalLight('#ffdcad',2.57);sun.target.position.set(-116,10,-15);sun.position.copy(sun.target.position).add(new T.Vector3(-13,31,41));
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-34,right:34,bottom:-33,top:33,near:.3,far:101});sun.shadow.mapSize.set(3072,3072);sun.shadow.normalBias=.023;sun.shadow.bias=-.00013;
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
const floorMat=grain('#7d8171',['#b3a18c','#8c875c','#657068','#9fa592'],[9,11]);
const mortar=mat('#6d6a58',.96), sandstone=['#b8a184','#a89776','#a29778','#a19072','#b4a78f','#c2aa8a'].map(a=>mat(a,.96));
const timber=mat('#625543',.92), green=mat('#607b69',.85,.29),tar=mat('#343f3a',.9), brass=mat('#9d8959',.64,.38);
const rail=mat('#535e54',.82,.26);
const paved=grain('#a09178',['#6f7062','#9c946e','#b0a48c','#b19d79'],[54,35]);
const stone=grain('#8a806d',['#a68b70','#a89e94','#726554','#c2ad91'],[2.4,3.9]);
const ivy=mat('#737d50',.98);
// Local +X follows the archived cyan cap's east edge normal.
const deckYaw=-.17849229276180267,C=Math.cos(deckYaw),S=Math.sin(deckYaw);
const origin=[-115+C*2.975+S*(-.49),12.015,-16.5-S*2.975+C*(-.49)];
const deckPoint=(x,z)=>[origin[0]+C*x+S*z,origin[2]-S*x+C*z];
const railX=(x,z)=>C*(x+115)-S*(z+16.5);

const place=(o,x,y,z,heading=0,scale=1,shadow=true)=>{
 o.position.set(x,y,z);o.rotation.y=heading;o.scale.setScalar(scale);
 o.traverse(m=>{if(m.isMesh){m.castShadow=shadow;m.receiveShadow=true}});
 scene.add(o);o.updateMatrixWorld(true);return o;
};
function roof(){
 const g=new T.Group();
 const facade=box(scene,stone,-115,5.85,-16.5,18,11.70,19);facade.castShadow=facade.receiveShadow=true;
 const terrace=box(scene,floorMat,-115,11.85,-16.5,18,.30,19);terrace.castShadow=terrace.receiveShadow=true;terrace.updateMatrixWorld(true);
 for(const y of [1.32,4.15,7.63,11.46]){
  for(const z of [-7.06,-25.92])box(g,sandstone[5],-115,y,z,18.22,.218,.22);
  for(const x of [-123.96,-106.07])box(g,sandstone[5],x,y,-16.5,.235,.216,19.18);
 }
 const window=mat('#655440',.8,.14),face=mat('#739a88',.44,.27);
 for(const x of [-121,-117,-113,-109])for(const y of [3,6.1,9.15]){
  box(g,window,x,y,-6.95,1.61,1.91,.175);
  box(g,face,x,y,-6.853,1.26,1.54,.044);
  for(const d of [-.51,.0,.51])box(g,timber,x+d,y,-6.811,.079,1.58,.068);
  box(g,timber,x,y+.04,-6.82,1.49,.066,.069);
  box(g,sandstone[5],x,y-.92,-6.84,1.75,.132,.29);
 }
 for(const z of [-10.2,-14.3,-19.1,-23.7])for(const y of [6.1,9.15]){
  box(g,window,-106.059,y,z,.177,1.89,1.64);
  box(g,face,-105.959,y,z,.045,1.54,1.26);
  for(const d of [-.52,0,.52])box(g,timber,-105.917,y,z+d,.071,1.59,.081);
  box(g,sandstone[5],-105.971,y-.942,z,.30,.132,1.74);
 }
 for(const z of [-8.18,-24.77]){
  for(let i=0;i<11;i++){
   const x=-123.28+i*1.53;
   box(g,sandstone[i%6],x,12.225,z,1.493,.467,.48);
   box(g,sandstone[(i+2)%6],x,12.512,z,1.51,.118,.57);
  }
 }
 for(const z of [-9.58,-12.10,-21.69,-24.16]){
  box(g,sandstone[1],-106.31,12.17,z,.48,.35,2.34);
  box(g,sandstone[5],-106.31,12.39,z,.58,.115,2.35);
 }
 for(const x of [-122.66,-120.53,-117.99,-115.20,-112.7,-110.1,-107.59]){
  for(const z of [-8.13,-24.77])rod(g,rail,[x,12.53,z],[x,13.12,z],.024,.026,8);
 }
 const p=batch(g);scene.add(p);return terrace;
}
function terraceDressing(){
 const g=new T.Group();
 for(let i=0;i<15;i++)for(const side of [-1,1]){
  const [x,z]=deckPoint(.09+i*.334,side*1.82);
  const n=box(g,sandstone[i%6],x,12.014,z,.317,.031,.29);n.rotation.y=deckYaw+seed(i*9)*.036;
 }
 // Cabinet, tar-stone planters, clumped sedges outside the new and retained paths.
 for(const [x,z] of [[-106.96,-20.26],[-109.7,-23.22],[-119.2,-23.40],[-108.77,-10.43],[-121.2,-9.86]]){
  box(g,mortar,x,12.34,z,.79,.68,.52);
  box(g,sandstone[3],x,12.659,z,.87,.11,.59);
  box(g,tar,x,12.748,z,.66,.10,.43);
  for(let i=0;i<23;i++){
   const dx=(seed(i*49+x)-.5)*.64,dz=(seed(i*33+z)-.5)*.41,h=.14+.51*seed(i*193+16);
   rod(g,i%3===0?green:ivy,[x+dx,12.79,z+dz],[x+dx*1.46,12.79+h,z+dz*1.51],.011,.001,5);
  }
 }
 for(const t of [.67,2.67,4.56])for(const v of [-1.32,1.32]){
  const [x,z]=deckPoint(t,v),h=origin[1]+deckHeight(t)-.085;
  if(h>12.01)box(g,stone,x,(12+h)*.5,z,.34,h-12,.23).rotation.y=deckYaw;
 }
 const p=batch(g);scene.add(p);return p;
}
function landscape(){
 const g=new T.PlaneGeometry(337,293,112,113).rotateX(-Math.PI/2).translate(-126,0,-22);
 const p=g.attributes.position,u=g.attributes.uv,c=[],a=new T.Color('#61704f'),b=new T.Color('#87906b'),d=new T.Color('#9d8c6d');
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),far=Math.min(1,Math.max(0,(-156-x)/42,(Math.abs(z+13)-36)/47));
  const pocket=1-Math.exp(-((x+216)**2+(z+34)**2)/1177);
  const h=(6.3+5.3*Math.sin(x*.095+z*.027)**2+4.33*Math.cos(z*.076-x*.043)**2)*far*pocket;
  p.setY(i,h-.014);u.setXY(i,x/145,z/145);
  const tint=a.clone().lerp(b,.55+.24*Math.sin(x*.2-z*.11)+.16*Math.sin(z*.23+x*.151)).lerp(d, .19+.18*far);c.push(tint.r,tint.g,tint.b);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
 const m=mesh(scene,g,new T.MeshStandardMaterial({vertexColors:true,roughness:1,map:grain('#e3d6b5',['#8b805d','#a39e6e','#cbbb97','#c6bb87'],[14,14]).map}));m.receiveShadow=true;
 const r=box(scene,paved,-99,.02,0,110,.045,12);r.receiveShadow=true;
}
function grainRamp(o){
 const done=new Set();
 o.traverse(q=>{
  const m=q.material;if(!m||done.has(m)||!m.name.startsWith('Cedar'))return;
  done.add(m);
  m.onBeforeCompile=s=>{
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 cedarP;').replace('#include <begin_vertex>','#include <begin_vertex>\ncedarP=position;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 cedarP;
   float cg(vec2 q){return fract(sin(dot(q,vec2(31.21,77.7)))*43314.92);}
   float cn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);
    return mix(mix(cg(i),cg(i+vec2(1,0)),f.x),mix(cg(i+vec2(0,1)),cg(i+1.),f.x),f.y);}
   `).replace('#include <color_fragment>',`#include <color_fragment>
   vec2 q=vec2(cedarP.x*87.+cedarP.y*9.,cedarP.z*2.8);
   float g=cn(q)+.35*cn(q*vec2(3.2,.41));
   diffuseColor.rgb*=.67+.36*g;
   `);
  };m.customProgramCacheKey=()=>'cedar-grain-1';
 });
}
function railingStudy(old){
 // Keep the entire source extraction. Only the browser comparison removes east-edge triangles.
 const group=old.children.find(o=>o.name.includes('gunmetal_double'));
 if(!group)throw Error('Original rail group missing '+old.children.map(o=>o.name).join('|'));
 const baseline=group.clone(true);
 baseline.parent=old; // Same source world matrix; do not register it as a rendered child.
 baseline.updateMatrixWorld(true);
 let removed=0,kept=0;
 group.traverse(o=>{
  if(!o.isMesh)return;
  const a=o.geometry.clone(),p=a.attributes.position,ix=a.index;
  const load=i=>V(0,0,0).fromBufferAttribute(p,ix?ix.getX(i):i).applyMatrix4(o.matrixWorld);
  const ids=[];
  for(let i=0;i<(ix?.count??p.count);i+=3){
   const vs=[load(i),load(i+1),load(i+2)];
   const mean=vs.reduce((n,v)=>n+railX(v.x,v.z),0)/3;
   // This group contains railing only, not the cap or pad. Retain most of the perimeter.
   if(mean<2.56){for(let j=0;j<3;j++)ids.push(ix?ix.getX(i+j):i+j);kept++;}
   else removed++;
  }
  a.setIndex(ids);o.geometry=a;
 });
 return {baseline,group,removed,kept};
}
async function main(){
 const [old,newRamp,fin,tower,house,tree,grapple,lap]=await Promise.all([
 f('./w08-landing-pinned.glb'),f('./wsc-module-084-cedar-landing-ramp.glb'),f('./wsc-prop-139-amber-cedar-windscreen.glb'),
 f(donor+'wsc-module-001-west-grapple-tower.glb'),f(donor+'town-gate-merchant-house.glb'),f(donor+'wsc-prop-046-conifer-tree-far.glb'),
 read('w7b-zipline-driver-fit.json'),read('w7b-zipline-handoff-proof.json')]);
 const landing=grapple.row.landing, a=grapple.row.top,b=grapple.row.bottom;
 if([landing.x,landing.y,landing.z].join()!=='-115,12.746,-16.5'||lap.centre.landedAt[1]!==12.7661)throw Error('Pinned W7b inputs changed');
 place(old,0,0,0);
 const pad=old.children.filter(m=>m.name.startsWith('PROP-035'));
 const original=[...old.children.filter(m=>m.name.startsWith('MODULE-008')||m.name.startsWith('Illustrative')),...pad];
 if(pad.length!==7||original.length!==12)throw Error('Expected retained W08 roof and pad meshes (found '+original.length+')');
 const sample=railingStudy(old);
 const deck=place(newRamp,...origin,deckYaw), screens=[place(fin.clone(true),-108.15,12.007,-21.18,Math.PI)];
 screens.push(place(fin.clone(true),-111.28,12.007,-21.18,Math.PI));
 grainRamp(deck);screens.forEach(grainRamp);
 const footprint=roof();terraceDressing();landscape();
 const direction=V(b.x-a.x,0,b.z-a.z).normalize();
 place(tower,a.x-direction.x*6.05,0,a.z-direction.z*6.05,Math.atan2(-direction.z,direction.x)+Math.PI/2);
 const lots=[[-130,0,8.6],[-130,0,-11.2],[-101,0,11.1],[-98.5,0,-13.8],[-90,0,-19.2],[-94,0,12.9],[-118,0,13.1],[-142,0,13.7],[-112.5,0,22.0],[-81,0,10.2],[-75,0,-12.8]];
 for(const [i,p] of lots.entries())place(house.clone(true),...p,(i%2?1:-1)*Math.PI/2,i%4===2?.96:1.07,true);
 for(let i=0;i<125;i++){
  const x=-235+i*1.41,z=i%2?-37-seed(i*8+4)*14:18+seed(i*7+61)*20;
  if(x>-130&&x<-80&&z<27&&z>0)continue;
  place(tree.clone(true),x,0,z,i*2.4,.47+seed(i*61+11)*.52,false);
 }
 for(const x of [-107.34,-109.03,-110.47,-112.28]){
  const o=new T.PointLight('#ffbb60',.65,2.20,2);o.position.set(x,13.42,-20.98);scene.add(o);
 }
 const ray=new T.Raycaster(),down=V(0,-1,0);
 const pheight=(x,z,objs)=>{
  ray.set(V(x,18,z),down);ray.far=11;
  return ray.intersectObjects(objs,true)[0]?.point.y??null;
 };
 let padSamples=0,padChanged=0;
 for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
  const x=landing.x+i*.085,z=landing.z+j*.085,h=pheight(x,z,pad);
  if(h===null)continue;
  padSamples++;
  const changed=pheight(x,z,[...pad,deck,...screens]);
  if(changed===null||Math.abs(h-changed)>1e-6)padChanged++;
 }
 let padPathIntersections=0;
 for(let i=0;i<=16;i++)for(const y of [.18,.78,1.48]){
  const start=V(...lap.start).lerp(V(...lap.goal),i/16);start.y+=y;
  ray.set(start,V(1,0,0));ray.far=.44;
  if(ray.intersectObjects([deck,...screens],true).length)padPathIntersections++;
 }
 let rampSamples=0,rampMisses=0,error=0;
 for(let i=0;i<32;i++)for(let j=-4;j<=4;j++){
  const local=(i+.5)*rampLength/32;
  const yy=pheight(...deckPoint(local,j*.213),[deck]);
  rampSamples++;
  if(yy===null)rampMisses++;else error=Math.max(error,Math.abs(yy-origin[1]-deckHeight(local)));
 }
 const roofAtExit=[];
 for(const v of [-.93,-.45,0,.45,.93])roofAtExit.push(pheight(...deckPoint(rampLength+.047,v),[footprint]));
 let closedRays=0,clearRays=0,apertureSamples=0;
 for(const v of [-.53,-.35,-.18,0,.18,.35,.53])for(const h of [.19,.37,.54,.71,.84]){
  const u=deckPoint(-.52,v),start=V(u[0],12.43+h,u[1]);ray.set(start,V(C,0,-S));ray.far=1.2;
  if(ray.intersectObject(sample.baseline,true).length)closedRays++;
  if(!ray.intersectObjects([sample.group,deck,...screens],true).length)clearRays++;
  apertureSamples++;
 }
 const junction=[];
 for(const v of [-.51,-.29,0,.29,.51]){
  const u=deckPoint(-.08,v), jointRise=origin[1]+deckHeight(0)-pheight(...u,original);
  junction.push(Number.isFinite(jointRise)?+jointRise.toFixed(5):null);
 }
 window.cedarProof=()=>({view,archiveRail,padOrigin:[landing.x,12.4200000763,landing.z],terminal:grapple.row.bottom,rampAt:origin,rise:.43,run:rampLength,padSamples,padChanged,padPathRays:51,padPathIntersections,rampSamples,rampMisses,maxDeckError:+error.toFixed(5),roofAtExit,closedRays,clearRays,apertureSamples,junction,railTrianglesRetained:sample.kept,railTrianglesOmittedInStudy:sample.removed});
 if(archiveRail){sample.group.visible=false;sample.baseline.parent=null;old.add(sample.baseline);}
 renderer.render(scene,camera);document.documentElement.dataset.ready='true';
}
main().catch(e=>{document.querySelector('#error').textContent=e.stack;throw e});
