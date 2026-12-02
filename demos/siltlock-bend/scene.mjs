import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,mesh,seed} from '../bracken-deck/kit.mjs';

const Q=new URLSearchParams(location.search),view=Q.get('view')||'approach',mobile=innerWidth/innerHeight<.72;
const shots={
 approach:[[[194.6,2.75,135.6],[206.4,1.56,155.3]],[[198.55,3.25,134.5],[203.96,1.38,151.75]]],
 split:[[[227.9,17.8,123.8],[201.6,0.9,152.5]],[[222.4,19.4,124.6],[207.8,0.8,151.2]]],
 enamel:[[[196.1,3.5,146.4],[202.2,1.08,153.7]],[[201.8,4.2,144.9],[202.1,1.42,152.5]]]
};
const night=view==='enamel';
const [from,to]=shots[view][+mobile];
const camera=new T.PerspectiveCamera(mobile?(view==='enamel'?58:65):view==='enamel'?51:view==='split'?62:55,innerWidth/innerHeight,.057,310);
camera.position.set(...from);camera.lookAt(...to);
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=night?1.02:1.11;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
document.body.append(renderer.domElement);
const scene=new T.Scene();
scene.background=new T.Color('#849fa4');scene.fog=new T.FogExp2(night?'#41566a':'#889590',night?.0122:.0061);
const sky=new T.Mesh(new T.SphereGeometry(291,34,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{dusk:{value:night?1:0}},
 vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir; uniform float dusk;
 float h(vec2 x){return fract(sin(dot(x,vec2(117.7,311.7)))*43758.5453);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(dir);float e=max(0.,d.y);vec3 sky=mix(mix(vec3(.77,.63,.48),vec3(.20,.29,.36),dusk),mix(vec3(.10,.25,.32),vec3(.037,.089,.17),dusk),smoothstep(0.,.88,sqrt(e)));
 vec2 uv=d.xz/(e+.21)*2.7;float q=n(uv)*.44+n(2.*uv)*.29+n(uv*4.)*.19+n(uv*7.)*.08;
 sky=mix(sky,mix(vec3(.82,.71,.61),vec3(.29,.34,.40),dusk),smoothstep(.575,.725,q)*smoothstep(.022,.18,e)*.92);
 gl_FragColor=vec4(sky,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;sky.position.x=from[0];sky.position.z=from[2];scene.add(sky);
const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(room,.105).texture;scene.environmentIntensity=night?.26:.36;room.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight(night?'#8fb6e9':'#bfcfd4',night?'#3b353e':'#78634a',night?.89:1.18));
const sun=new T.DirectionalLight(night?'#8dafd3':'#ffe0b0',night?1.04:2.55);sun.position.set(177,26,132);sun.target.position.set(207,0,152);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-34,right:34,bottom:-37,top:37,near:.3,far:90});sun.shadow.mapSize.set(3072,3072);sun.shadow.normalBias=.023;sun.shadow.bias=-.00013;
scene.add(sun,sun.target);
const rim=new T.DirectionalLight('#a1c6da',.48);rim.position.set(224,15,170);scene.add(rim);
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
const asph=grain('#625e51',['#817b62','#494840','#716759','#736d61'],[31,43]);asph.roughness=night?.63:.89;
const road=grain('#4b514b',['#545e5c','#6c695d','#393e41','#7e765f'],[6,8]);road.roughness=night?.52:.81;
const platform=grain('#87816a',['#aca389','#6a6351','#9a917d','#777563'],[6,8]);
const pebbled=grain('#6a6654',['#625d4f','#756f59','#62674c','#81775e'],[12,12]);
const ochre=mat('#a19365',.88),dark=mat('#343c39',.71,.39),pale=mat('#a19781',.9);
const wallMat=['#605e56','#635f52','#595752','#68645a','#515650'].map(c=>mat(c,.88));
const yEast=x=>.005+.018*Math.min(1,(x-152)/56);
const ySouth=z=>.023+.022*(z-136)/33;
function slab(name,x0,x1,z0,z1,fn,m){
 const a=new T.PlaneGeometry(1,1,28,12);a.rotateX(-Math.PI/2);
 const p=a.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=x0+(p.getX(i)+.5)*(x1-x0),z=z0+(p.getZ(i)+.5)*(z1-z0);p.setXYZ(i,x,fn(x,z),z);
 }
 a.computeVertexNormals();const o=new T.Mesh(a,m);o.name=name;o.receiveShadow=true;scene.add(o);return o;
}
function place(o,x,y,z,rotation=0,scale=1){
 o.position.set(x,y,z);o.rotation.y=rotation;o.scale.setScalar(scale);
 o.traverse(n=>{if(n.isMesh){n.castShadow=true;n.receiveShadow=true;}});
 scene.add(o);return o;
}
function setting(){
 const d=new T.Group(),veg=new T.Group(),rocks=new T.Group();
 const lo=(x,z)=>-.09+.11*Math.sin(x*1.28+z*.195)+.09*Math.cos(z*.26-x*.19);
 const land=(x,z)=>{
  const hill=Math.max(0,x-224.2);
  const head=Math.max(0,122.8-z);
  return Math.min(4.1,hill*.15)*(.66+.34*Math.sin(z*.065))+
         Math.min(3,head*.18)*(.65+.34*Math.sin(x*.057))+lo(x,z)*.62;
 };
 // Terrain outside the three route rectangles. Nothing is layered beneath the measured join.
 slab('Distant continuity ground',18,342,56,358,()=>-.234,pebbled);
 slab('Low ground outside lane',124,264,105,215,()=>-.183,pebbled);
 slab('Outer engineered embankment',222.14,261,111,204,land,pebbled);
 slab('North bank',133,222.14,103,123.83,land,pebbled);
 slab('Inside bend field',140,207.61,136.03,168.9,(x,z)=>Math.min(-.029,lo(x,z)*.53),pebbled);
 slab('South plaza context western side',196,208,203.01,234.96,()=>.045,road);
 slab('South plaza context center and east',208,235,203.01,234.96,()=>.045,road);
 slab('East plaza shoulder at cropped export',224.01,235,197,203.01,()=>.045,road);
 const geo=new T.IcosahedronGeometry(1,1),gn=new T.IcosahedronGeometry(1,0);
 for(let i=0;i<430;i++){
  const x=136+seed(i*37+2)*103,z=108+seed(i*31+579)*78;
  if(x>=151.6&&x<=222.16&&z>123.1&&z<137.2||x>=207.1&&x<=223.85&&z>=135.8||
   x>=197.8&&x<206.9&&z>146.45&&z<160.1||z>168.8&&x<224)continue;
  const y=(x>222.14||z<123.83)?land(x,z):Math.min(-.029,lo(x,z)*.53);
  const s=.08+seed(i*43+55)**3*(x>224||z<122?.91:.46);
  const r=mesh(rocks,geo,wallMat[i%5],x,y-.10,z);
  r.scale.set(s*(.6+seed(i*19)*1.7),s*.67,s*(.62+seed(i*110)*1.2));
  r.rotation.set(seed(i*65)*.3,seed(i*13)*6.28,seed(i*29)*.41);
 }
 const bush=['#535a42','#646b46','#727754','#414b42','#66664e'].map(c=>mat(c,.97));
 const leaf=new T.BufferGeometry();
 leaf.setAttribute('position',new T.Float32BufferAttribute([-.016,0,0,.018,0,0,.069,.315,.057,.087,.45,.096,.031,.25,.03],3));
 leaf.setIndex([0,1,4,1,2,4,4,2,3]);leaf.computeVertexNormals();
 const blade=['#70774a','#8d8256','#596144','#74795c'].map(c=>new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:1}));
 for(let i=0;i<2490;i++){
  const x=128+seed(i*43+717)*139,z=106+seed(i*419+51)*103;
  if(x<222.66&&z>122.7&&z<137.46||x>207.15&&x<224&&z>135||x>193.5&&x<207&&z>145.5&&z<160||z>167.9&&x<225)continue;
  if(Math.sin(x*.22-z*.14)+Math.cos(x*.412+z*.50)<-.08)continue;
  const y=(x>222.14||z<123.83)?land(x,z):Math.min(-.029,lo(x,z)*.53);
  for(let j=0;j<4;j++){
   const q=mesh(veg,leaf,blade[(i+j)%4],x+seed(i*23+j)*.31,y-.038,z+seed(i*163+j)*.35);
   q.rotation.y=seed(i*79+j)*6.28;q.scale.setScalar(.41+seed(i*49+j)*.9);
  }
  if(i%11===0)for(let j=0;j<4;j++){
   const q=mesh(veg,gn,bush[(i+j)%5],x+(seed(i*13+j)-.5)*.81,y+.05+j*.051,z+(seed(i*67+j)-.5)*.66);
   q.scale.set(.23+seed(i*53+j)*.38,.27+j*.035,.33+seed(i*17+j)*.20);q.rotation.y=seed(i*47+j)*6.28;
  }
 }
 // Broad connected ridges rather than isolated primitive boulders on the skyline.
 const horizon=['#63695e','#606963','#586664'].map(c=>mat(c,1));
 for(let b=0;b<3;b++)slab('Long weathered ridgeline '+b,45,355,207+31*b,265+43*b,(x,z)=>{
  const ctr=231+36*b+5*Math.sin(x*.073+b);
  const band=Math.max(0,1-Math.abs(z-ctr)/(22+4*b));
  const ridge=12+6*b+8*Math.sin(x*.036+b)**2+3.3*Math.sin(x*.139-b)+1.1*Math.sin(x*.981+b);
  const edge=Math.min(1,Math.max(0,Math.max(192-x,x-238,(z-237)*2))/20);
  return -2.8+band**1.27*ridge*edge;
 },horizon[b]);
 const scree=new T.Group();
 for(let i=0;i<510;i++){
  const x=190+seed(29*i+9)*37,z=137+seed(67*i+31)*31;
  if(x>207.5&&x<222.5||x>198.9&&x<205.6&&z>148.0&&z<158.65)continue;
  const y=(x>222.14)?land(x,z):Math.min(-.029,lo(x,z)*.53);
  const q=mesh(scree,gn,wallMat[i%5],x,y+.004,z);
  const k=.019+.13*seed(i*73+71)**2;q.scale.set(k*1.6,k*.7,k);q.rotation.y=seed(i*79+7)*6.28;
 }
 // Loose shale fans and reed clumps make damp ground at each outlet read differently.
 const damp=mat('#535849',.76);
 for(const [cx,cz] of [[199.24,147.83],[200.32,159.05],[198.12,157.74],[204.6,160.45]]){
  for(let i=0;i<33;i++){
   const a=seed(47*i+cz)*Math.PI*2, r=seed(i*57+cx)**.51;
   const x=cx+Math.cos(a)*r*1.39,z=cz+Math.sin(a)*r*.73;
   const y=Math.min(-.029,lo(x,z)*.53);
   const q=mesh(scree,geo,i%4===0?damp:wallMat[i%5],x,y,z);
   const l=.04+.15*seed(i*43+5)**2;q.scale.set(l*1.6,l*.38,l);q.rotation.y=a;
   if(i%3)for(let j=0;j<4;j++){
    const o=mesh(veg,leaf,blade[(i+j)%4],x+seed(i*31+j)*.19,y-.013,z+seed(i*19+j)*.11);
    o.scale.setScalar(.53+seed(i*61+j)*1.11);o.rotation.y=a+j*1.5;
   }
  }
 }
 scene.add(batch(rocks),batch(veg),batch(scree));
 for(const s of [-1,1])for(let i=0;i<17;i++){
  const x=154.2+i*3.90,z=130+s*6.24;
  box(d,wallMat[(i+2)%5],x,yEast(x)+.018,z,3.84,.18,.29);
  if(i%2===1)box(d,ochre,x-.35,yEast(x)+.005,130+s*5.53,1.15,.008,.099);
 }
 for(const s of [-1,1])for(let i=0;i<9;i++){
  const z=137.65+i*3.49,x=215+s*7.19;
  box(d,wallMat[(i+1)%5],x,ySouth(z)+.075,z,.36,.28,3.46);
  if(i%2===0)box(d,ochre,215+s*6.31,ySouth(z)+.006,z,.107,.008,1.36);
 }
 // Worn diagonals describe the driveable turn without raising a curb in the junction.
 for(let i=0;i<9;i++){
  const a=i*Math.PI/16,x=207.84+7.02*Math.sin(a),z=137.14-7.02*Math.cos(a);
  const y=z<136?yEast(x):ySouth(z);
  const q=box(d,pale,x,y+.008,z,.74,.005,.074);q.rotation.y=-a;
 }
 for(let i=0;i<7;i++){
  const z=145.75+i*2.53;
  box(d,dark,206.86,-.026,z,.41,.03,1.72);
  for(let j=0;j<11;j++)box(d,wallMat[2],206.86,.002,z-.70+j*.141,.423,.029,.030);
 }
 scene.add(batch(d));
}
async function main(){
 const [fit,atlas,join,gate]=await Promise.all(['wsc-scene-007-forecourt.json','wsc-scene-009-round5-atlas.json','g3-titan-junction-proof.json','titan-crown-gold.json'].map(read));
 if(fit.titan_road_x0_x1_z0_z1.join()!=='120,222,124,136'||atlas.surface.zones.TG.geometry[0].join()!=='208,222,136,197'||join.map_origin_xyz.join()!=='198,0,186')throw Error('Road anchors changed');
 const files=['wsc-scene-007-forecourt.glb','g3-titan-lane-junction.glb','wsc-arch-008-titan-surface-gate.glb'].map(p=>donor+p);
 const [fore,g3,arch,cell,placard]=await Promise.all([...files,'./wsc-module-088-siltlock-interceptor.glb','./wsc-prop-143-porcelain-chainage.glb'].map(f));
 setting();
 const texture=grain('#444745',['#515b55','#757466','#343938','#5b544e'],[32,7]);
 const added=[
  slab('70 m asphalt connection',152,222,124,136,(x)=>yEast(x),texture),
  slab('33 m south approach',208,222,136,169,(_,z)=>ySouth(z),road)
 ];
 place(fore,...fit.origin_world_xyz);place(g3,...join.map_origin_xyz);place(arch,216,0,229,0,gate.uniform_art_stage_scale);
 place(cell,201.68,-.035,153.34);place(placard,206.64,-.04,140.98,-2.55);
 if(night){
  const p=new T.PointLight('#ffbf7c',16,10,2);p.position.set(206.3,3.4,143.1);scene.add(p);
  const t=new T.PointLight('#7ae2ca',23,12,2);t.position.set(201.0,2.5,151.8);scene.add(t);
 }
 scene.updateMatrixWorld(true);
 const a=fore.children.filter(o=>/^Titan_shortcut_start/.test(o.name));
 const b=g3.children.filter(o=>/^Titan_lane_slab/.test(o.name));
 if(!a.length||!b.length)throw Error('Support groups not found: '+fore.children.filter(o=>/Titan/.test(o.name)).map(x=>x.name).slice(0,18)+' | '+g3.children.filter(o=>/slab/.test(o.name)).map(x=>x.name));
 const ray=new T.Raycaster(),down=V(0,-1,0);ray.far=8;
 const sample=(models,x,z)=>{
  ray.set(V(x,4,z),down);
  const h=ray.intersectObjects(models,true)[0];if(!h)throw Error('Missing support '+x+','+z);return h.point.y;
 };
 const seam=(u,v,mapEnds)=>{
  let n=0,max=0;
  for(let i=0;i<11;i++){
   const [p,q]=mapEnds(i);
   max=Math.max(max,Math.abs(sample(u,...p)-sample(v,...q)));n++;
  }
  return {pairs:n,max_mm:+(max*1000).toFixed(4)};
 };
 const seams=[
  seam(a,[added[0]],i=>[[151.995,124.9+i*1.02],[152.005,124.9+i*1.02]]),
  seam([added[0]],[added[1]],i=>[[208.9+i*1.20,135.995],[208.9+i*1.20,136.005]]),
  seam([added[1]],b,i=>[[209.1+i*1.15,168.995],[209.1+i*1.15,169.005]])
 ];
 if(seams.some(x=>x.max_mm>4))throw Error('Floor seam mismatch '+JSON.stringify(seams));
 let support=0;
 for(let i=0;i<141;i++)for(let j=0;j<11;j++){sample([added[0]],152.02+i*.498,124.4+j*1.12);support++;}
 for(let i=0;i<67;i++)for(let j=0;j<11;j++){sample([added[1]],208.45+j*1.305,136.01+i*.499);support++;}
 const objs=scene.children.filter(o=>o!==sky);
 let cleared=0;
 for(const [x,z,dx,dz,len] of [
  ...Array.from({length:49},(_,j)=>[152.02,124.25+j*.2395,1,0,69.5]),
  ...Array.from({length:49},(_,j)=>[208.45+j*.273,136.16,0,1,32.80]),
  ...Array.from({length:19},(_,j)=>[200,182.63+j*.35,1,0,14.8])
 ])for(const y of [.22,.72,1.36,2.06]){
  ray.far=len;ray.set(V(x,y,z),V(dx,0,dz));const hit=ray.intersectObjects(objs,true)[0];
  if(hit)throw Error('Route ray blocked '+JSON.stringify([x,y,z,hit.object.name,hit.point.toArray()]));cleared++;
 }
 const bounds=new T.Box3().setFromObject(cell,true);
 const p={view,newEastRoad_m:70,newSouthRoad_m:33,roadWidths_m:[12,14],archiveOrigins:{forecourt:fit.origin_world_xyz,g3:join.map_origin_xyz,gate:[216,0,229]},support,seams,cleared,interceptorSetbackFromSouthRoad_m:+(208-bounds.max.x).toFixed(3)};
 if(p.interceptorSetbackFromSouthRoad_m<2)throw Error(JSON.stringify(p));
 renderer.render(scene,camera);window.siltProof=()=>p;document.documentElement.dataset.ready='true';
}
main().catch(e=>{document.querySelector('#error').textContent=e.stack;console.error(e);});
