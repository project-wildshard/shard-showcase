import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
import {origin,length,station,rock,grass} from './kit.mjs';
const V=(...p)=>new T.Vector3(...p),W=(p)=>p.clone().add(V(...origin));
const loader=new GLTFLoader(),load=url=>loader.loadAsync(url).then(r=>r.scene);
const scene=new T.Scene();
scene.background=new T.Color('#b4bfaf');scene.fog=new T.FogExp2('#aebeb0',.0080);
const view=new URLSearchParams(location.search).get('view')||'gateway',portrait=innerWidth/innerHeight<.7;
const poses={
 gateway:portrait?[[-108.5,2.18,1.0],[-142,3.57,1.03],62]:[[-115.5,2.48,2.55],[-152,3.38,-.8],56],
 bend:portrait?[[-156.25,4.68,-1.1],[-169,1.87,15.9],67]:[[-157,5.65,-3.1],[-171,1.69,17],53],
 rest:portrait?[[-169.4,2.75,25.25],[-165.0,1.92,21.94],66]:[[-170.16,2.63,27.34],[-165.38,1.90,21.93],48]
};
const [eye,target,fov]=poses[view];const camera=new T.PerspectiveCamera(fov,innerWidth/innerHeight,.095,368);
camera.position.set(...eye);camera.lookAt(...target);
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(innerWidth,innerHeight);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.13;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
document.body.append(renderer.domElement);
const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(room,.06).texture;scene.environmentIntensity=.27;room.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight('#d7e5de','#80705a',1.05));
const sun=new T.DirectionalLight('#ffe0a6',2.62);
sun.position.set(-193,43,-26);sun.target.position.set(-162,0,16);sun.castShadow=true;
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
sky.position.set(eye[0],0,eye[2]);sky.renderOrder=-100;scene.add(sky);

const rows=Array.from({length:175},(_,i)=>station(i/174));
function nearest(x,z){
 let q=Infinity,s=rows[0];
 for(const w of rows){const e=(w.p.x-x)**2+(w.p.z-z)**2;if(e<q){q=e;s=w;}}
 return [Math.sqrt(q),s];
}
function land(x,z){
 const [d,s]=nearest(x,z),edge=d-s.w-fuzz(x,z)*.27;
 const l=Math.max(0,edge),off=Math.min(1,l/9),mix=Math.min(1,l/2.9);
 const r=.22*Math.sin(x*.17+z*.13)+.30*Math.sin(z*.12-x*.23)+.19*Math.cos(z*.39+x*.34);
 const rockside=Math.max(0,Math.min(1,(-x-33)/24))*Math.max(0,Math.min(1,(z-13)/17));
 const high=rockside*(6+5.5*Math.sin(z*.05-.7)**2+2.6*Math.sin(x*.085+z*.09)**2);
 const y=s.p.y-.084-mix*.05+off*(r+.44)+high*off;
 return {y:x>-.01&&Math.abs(z)<6.2?-.045:y,edge,high};
}
function fuzz(x,z){return .51*Math.sin(x*.39+z*.71)+.44*Math.sin(x*.34-z*.14);}
function gritImage(base,colors,repeat){
 const c=document.createElement('canvas');c.width=c.height=512;const a=c.getContext('2d');
 a.fillStyle=base;a.fillRect(0,0,512,512);
 for(let k=0;k<11500;k++){
  const x=seed(k*77+95)*512,y=seed(k*91+43)*512,r=seed(k*17);
  a.globalAlpha=.09+r*.38;a.fillStyle=colors[k%colors.length];a.fillRect(x,y,.65+r*4.1,.43+r*1.86);
 }
 for(let k=0;k<130;k++){
  const x=seed(k*49+571)*512,y=seed(k*778+40)*512,r=seed(k*28+17);
  a.globalAlpha=.08+r*.13;a.fillStyle=colors[(k+2)%colors.length];a.beginPath();a.ellipse(x,y,r*26+3,r*13+3,k*2.399,0,Math.PI*2);a.fill();
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.repeat.set(repeat,repeat);return t;
}
const detail=gritImage('#ddd0ac',['#f5e9c7','#8d8b69','#c1ba98','#a9a177'],1);
const roadDetail=gritImage('#ccc4aa',['#84796b','#efdfb7','#ada591','#b89f75'],.92);
function landscape(){
 const g=new T.PlaneGeometry(145,140,192,187).rotateX(-Math.PI/2).translate(-33,0,29),p=g.attributes.position,c=[],uv=g.attributes.uv;
 const tan=new T.Color('#766b50'),cliff=new T.Color('#655f52');
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),{y,edge,high}=land(x,z);
  p.setY(i,y);uv.setXY(i,x*.65,z*.65);
  const mix=Math.max(0,Math.min(.42,(8-edge)*.071));
  const tint=grass[Math.floor(seed(i*23+484)*grass.length)].clone();
  tint.lerp(tan,mix).lerp(cliff,Math.min(.60,high*.07));
  c.push(tint.r,tint.g,tint.b);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
 const q=mesh(scene,g,new T.MeshStandardMaterial({roughness:1,vertexColors:true,map:detail}),...origin);q.receiveShadow=true;
}
function cluster(){
 const bed=new T.Group(), boulders=new T.Group(), reed=new T.Group(), fern=new T.Group();
 const basalt=['#696b5c','#85806b','#655f56','#908373'].map(x=>mat(x,.96));
 const plant=['#57694b','#617348','#7e8452','#a4a16d','#4d694f'].map(x=>new T.MeshStandardMaterial({color:x,roughness:1,side:T.DoubleSide}));
 const stalk=new T.BufferGeometry();stalk.setAttribute('position',new T.Float32BufferAttribute([-.026,0,0,.026,0,0,.013,.24,.026,-.009,.24,.025,.004,.48,.13],3));
 stalk.setIndex([0,1,2,0,2,3,3,2,4]);stalk.computeVertexNormals();
 for(let i=0;i<2100;i++){
  const x=-49+seed(i*51+773)*99,z=-34+seed(i*66+926)*108,{y,edge}=land(x,z);
  if(edge<.26||x>0&&Math.abs(z)<7)continue;
  const patch=Math.sin(x*.43-z*.16)*Math.sin(z*.25+x*.37);
  if(patch<-.24&&edge>2)continue;
  if(x>19&&Math.abs(z)>5&&Math.abs(z)<8)continue;
  for(let k=0;k<4;k++){
   const n=i*19+k,sz=.17+seed(n*29)*.73,o=mesh(reed,stalk,plant[(i+k)%plant.length],x+seed(n*155)*.28-.14,y,z+seed(n*79)*.24-.12);
   o.scale.set(sz,sz,sz);o.rotation.y=seed(n*61)*Math.PI*2;
  }
 }
 for(let i=0;i<169;i++){
  const x=-49+seed(i*54+9)*88,z=-27+seed(i*36+70)*104,{y,edge,high}=land(x,z);
  if(edge<.65||x>0&&Math.abs(z)<8)continue;
  const r=.13+seed(i*64)*.44+(high>4?.91:0);
  rock(boulders,basalt[i%4],x,y-.046,z,r,.75*r,.8*r,i*79+142);
 }
 for(let i=0;i<11;i++){
  const x=-39-seed(i*761)*12,z=14+i*3.67,{y}=land(x,z),s=2.2+seed(i*9)*3.2;
  rock(boulders,basalt[i%4],x,y+.3,z,s,s*.83,s*.74,i+7176);
 }
 // Ferns are curved blade meshes, not billboard cards. Offsets use the trail frame.
 const herb=['#506540','#485c39','#748346','#5c7449'].map(v=>new T.MeshStandardMaterial({color:v,roughness:.95,side:T.DoubleSide}));
 for(let i=0;i<105;i++){
  const s=station(.03+seed(i*113)*.95),z=i%2?1:-1;
  const root=s.p.clone().addScaledVector(s.n,z*(s.w+.81+seed(i*31+7)*2.55));
  root.y=land(root.x,root.z).y;
  if(root.distanceToSquared(V(-15.45,.84,21.4))<6.2)continue;
  const fr=.47+seed(i*96+71)*.60,pp=[],ix=[];
  for(let leaf=0;leaf<6;leaf++){
   const angle=leaf*Math.PI/3+seed(i*24+7)*6.28+(seed(i*22+leaf)*.4-.2);
   const sin=Math.sin(angle),cos=Math.cos(angle),scale=fr*(.7+seed(i*638+leaf)*.34);
   for(let n=0;n<11;n++){
    const t=n/10,h=scale*Math.sin(t*2.17)*.52,spread=t*scale*.66;
    const w=scale*Math.sin(Math.PI*t)**.75*.084;
    const x=root.x+sin*spread,z=root.z+cos*spread;
    const tooth=n%2?.77:1.28;
    const k=pp.length/3;
    pp.push(x+cos*w*tooth,root.y+h-.017,z-sin*w*tooth,x,root.y+h+.018,z,x-cos*w*tooth,root.y+h-.017,z+sin*w*tooth);
    if(n>0)ix.push(k-3,k-2,k,k-2,k+1,k,k-2,k-1,k+1,k-1,k+2,k+1);
   }
  }
  const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(pp,3));geom.setIndex(ix);geom.computeVertexNormals();
  mesh(fern,geom,herb[i%4]);
 }
 bed.add(batch(boulders));const leaves=batch(fern);leaves.traverse(o=>{if(o.isMesh)o.castShadow=false;});bed.add(leaves);
 const tuft=batch(reed);tuft.traverse(o=>{if(o.isMesh)o.castShadow=false;});bed.add(tuft);
 bed.position.set(...origin);scene.add(bed);
}
function wallFinish(archive){
 const stone=gritImage('#d3cbb0',['#f0e8cc','#8e7d63','#ac9b79','#777864'],1.28);
 for(const o of archive.children){
  if(!o.isMesh)continue;
  const paving=/(exterior_approach|measured_section)/.test(o.name);
  if(!paving&&!/(pier|curtain_wall|full_measured_mass)/.test(o.name))continue;
  const old=o.material;o.material=old.clone();o.material.roughness=.87;
  o.material.onBeforeCompile=s=>{
   s.uniforms.stone={value:stone};
   if(paving)s.defines={...s.defines,PAVING:1};
   s.vertexShader='varying vec3 vW;varying vec3 vn;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;vn=normal;');
   s.fragmentShader='varying vec3 vW;varying vec3 vn;uniform sampler2D stone;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float q=vW.y/.45;float row=floor(q);
    vec2 ax=abs(vn.x)>abs(vn.z)?vW.zy:vW.xy;
    #ifdef PAVING
    ax=vW.xz;q=vW.z/.46;row=floor(q);
    #endif
    vec2 uv=vec2(ax.x/.99+mod(row,2.)*.52,q),cell=floor(uv),u=fract(uv);
    float grout=smoothstep(.014,.052,min(min(u.x,1.-u.x),min(u.y,1.-u.y)));
    float key=fract(sin(dot(cell,vec2(52.3,173.4)))*43195.63);
    vec3 tex=texture2D(stone,ax*.85).rgb;
    diffuseColor.rgb*=mix(vec3(.50,.51,.44),vec3(.74+.34*key,.77+.24*key,.68+.27*key)*mix(vec3(.65),tex,.54),grout);
    #ifdef PAVING
    float shoulder=smoothstep(4.7,6.,abs(vW.z));
    diffuseColor.rgb*=mix(1.0,.65,shoulder)+.095*sin(vW.x*.41+vW.z*.58);
    #endif`);
  };
  o.material.customProgramCacheKey=()=>paving?'aged-apron':'aged-masonry';
 }
}
const decoRoot='../../public/assets/wildshard-art/';
function add(o,x,y,z,a=0,s=1,shadow=true){
 o.position.set(x,y,z);o.rotation.y=a;o.scale.setScalar(s);
 o.traverse(n=>{if(n.isMesh){n.castShadow=shadow;n.receiveShadow=true;}});
 scene.add(o);o.updateMatrixWorld(true);return o;
}
async function main(){
 const [archive,trail,rest,oak,fir,sign]=await Promise.all([
  load('./zip-west-gate.glb'),load('./wsc-module-085-aldersill-trail.glb'),load('./wsc-prop-140-aldersill-rest.glb'),
  load(decoRoot+'wsc-prop-012-deciduous-tree-far.glb'),load(decoRoot+'wsc-prop-046-conifer-tree-far.glb'),
  load(decoRoot+'w0b-town-gate-nameplates.glb')
 ]);
 wallFinish(archive);add(archive,0,0,0);add(trail,...origin);
 const road=trail.getObjectByName('Continuous_foot_surface');if(!road)throw Error('Missing baked path');
 road.material.map=roadDetail;road.material.needsUpdate=true;
 const west=sign.getObjectByName('West_Gate');if(!west)throw Error('Missing exact West sign');
 add(west.clone(),-127.17,5.83,0,Math.PI/2); // Archived interior-facing board.
 const outside=west.clone();add(outside,-128.83,5.83,0,-Math.PI/2); // New mirrored exterior wayfinding, not in archive.
 landscape();cluster();
 const berm=new T.Group();
 for(let i=0;i<52;i++){
  const x=-22+seed(i*71+5)*65,z=52+seed(i*43+93)*37;
  if(Math.abs(x+20)<8||land(x,z).edge<5)continue;
  add((i%3===0?oak:fir).clone(true),x+origin[0],land(x,z).y-.16,z,seed(i*111+48)*6.28,.45+seed(i*11)*.74,false);
 }
 const mounts=new T.Group();
 // Brass hardware and amber lanterns clear the original pier gap.
 const iron=mat('#313a39',.8,.58),bronze=mat('#9b7b47',.57,.47),glass=mat('#efb878',.34,.09);
 glass.emissive.set('#ffd37a');glass.emissiveIntensity=.45;
 for(const x of [-129.28,-126.72])for(const z of [-6.80,6.80]){
  box(mounts,iron,x,3.62,z,.24,.24,.28);
  const out=Math.sign(x+128),gx=x+out*.37;
  rod(mounts,bronze,[x,3.62,z],[gx,3.67,z],.038,.03,8);
  rod(mounts,iron,[gx,3.67,z],[gx,3.49,z],.12,.13,6);
  rod(mounts,glass,[gx,3.49,z],[gx,3.20,z],.122,.09,6);
  for(let k=0;k<6;k++){
   const a=k*Math.PI/3;
   rod(mounts,iron,[gx+Math.cos(a)*.131,3.505,z+Math.sin(a)*.131],[gx+Math.cos(a)*.095,3.19,z+Math.sin(a)*.095],.012,.014,5);
  }
  rod(mounts,iron,[gx,3.203,z],[gx,3.13,z],.125,.07,6);
 }
 scene.add(batch(mounts));
 for(let i=0;i<34;i++){
  const x=-26-seed(i*69+9)*56,z=20+seed(i*55+471)*51;
  const landAt=land(x,z);
  if(landAt.edge<2.1)continue;
  add((i%4===0?oak:fir).clone(true),x+origin[0],landAt.y-.15,z,seed(i*77)*6.28,.74+seed(i*56+23)*.78,i<12);
 }
 for(const [x,z,scale,i] of [[-9,7,.93,0],[-13,-6,1.08,1],[-21,6,1.04,2],[-12,16,.84,3],[-13,36,.99,4],[-23,44,1.1,5],[-27,-5,.93,6],[-5,11,.91,7],[-10,30,.71,8]]){
  const ground=land(x,z);if(ground.edge<1.9)continue;
  add(oak.clone(true),x+origin[0],ground.y-.05,z,i*2.399,scale);
 }
 // Low yellow ochre patches break the base of the brow, kept clear of the path.
 const blooms=mat('#a88a4e',.9),stems=mat('#68774d',1);
 for(let i=0;i<155;i++){
  const x=-37+seed(i*39+178)*36,z=-9+seed(i*147+213)*59;
  const h=land(x,z);
  if(h.edge<.62||h.edge>3.15)continue;
  const v=.18+seed(i*57)*.38;
  rod(berm,stems,[x,h.y-.025,z],[x+.02,h.y+v,z+.04],.007,.004,5);
  mesh(berm,new T.IcosahedronGeometry(.02+seed(i*97)*.025,0),blooms,x+.02,h.y+v,z+.04);
 }
 const flowers=batch(berm);flowers.position.set(...origin);scene.add(flowers);
 const base=station(.49), place=base.p.clone().addScaledVector(base.n,base.w+1.18);
 const seat=add(rest,...W(V(place.x,land(place.x,place.z).y-.02,place.z)).toArray(),Math.atan2(-base.t.z,base.t.x));
 const warm=new T.PointLight('#ffd08a',2.8,7,1.9);warm.position.copy(seat.localToWorld(V(1.81,2.17,-.28)));scene.add(warm);

 const ray=new T.Raycaster();const gate=[],samples=[],clear=[],seam=[],center=[];
 const apron=archive.children.find(o=>o.name.includes('exterior_approach'));

 const all=archive.children.filter(o=>/pier|beam|curtain/.test(o.name));
 const floor=(q,targets)=>{ray.set(q.clone().add(V(0,3,0)),V(0,-1,0));ray.far=6;return ray.intersectObjects(targets,true)[0]?.point.y;};
 for(let i=1;i<129;i++){
  const {p,t,n,w}=station(i/129),pw=W(p);center.push(floor(pw,[road]));
  for(const s of [-.9,-.65,-.34,0,.34,.65,.9])samples.push(floor(pw.clone().addScaledVector(n,w*s),[road]));
  const b=seat.children.filter(x=>x.isMesh);
  const start=pw.clone().add(V(0,1.10,0));
  for(const s of [-.81,0,.81]){
   ray.set(start.clone().addScaledVector(n,w*s),t);ray.far=.42;clear.push(ray.intersectObjects(b,false).length===0);
  }
 }
 for(let k=0;k<21;k++){
  const z=(k-10)*.55;
  const aa=floor(V(-149.99,0,z),[apron]),bb=floor(V(-150.01,0,z),[road]);
  if(aa===undefined||bb===undefined)throw Error('Apron seam unsupported');
  seam.push(Math.abs(aa-bb));
  for(const h of [.30,1.05,1.80]){
   ray.set(V(-142,h,z),V(1,0,0));ray.far=27;gate.push(ray.intersectObjects(all,true).length===0);
  }
 }
 let maxGrade=0;
 for(let i=1;i<center.length;i++)maxGrade=Math.max(maxGrade,Math.abs(center[i]-center[i-1])/(length/129));
 const landHits=samples.filter(Number.isFinite).length,opening=gate.filter(Boolean).length,walkClear=clear.filter(Boolean).length;
 const proof={view,trail_m:+length.toFixed(4),gate_opening_m:12,trail_min_width_m:4.6,original_anchor_world:[-128,0,0],last_point_world:W(station(1).p).toArray(),landHits,opening,walkClear,seam_checks:seam.length,maxSeamLip_mm:+(Math.max(...seam)*1000).toFixed(4),maxSampledGrade_pct:+(maxGrade*100).toFixed(3),rest_anchor:seat.position.toArray()};
 if(landHits!==896||opening!==63||walkClear!==384||proof.maxSeamLip_mm>2||maxGrade>.075)throw Error(JSON.stringify(proof));
 renderer.render(scene,camera);window.alderProof=()=>proof;document.documentElement.dataset.ready='true';
}
main().catch(e=>{document.querySelector('#error').textContent=e.stack;console.error(e);});
